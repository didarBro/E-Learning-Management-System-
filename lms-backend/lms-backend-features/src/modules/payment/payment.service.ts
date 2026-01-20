import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PaymentRepository } from './payment.repository';
import { GatewayFactory } from './gateways';
import { PaymentConfigService } from './config/payment.config';
import { CreatePaymentDto, VerifyPaymentDto, RefundPaymentDto } from './dto';
import { PaymentGateway, PaymentStatus } from '@prisma/client';
import { successResponse } from '../../lib/utils';
import {
  PaymentResponseDto,
  PaymentStatus as ResponsePaymentStatus,
} from '../../common/dto/payment-response.dto';
import { EnrollmentRepository } from '../enrollment/enrollment.repository';
import { PrismaService } from '../../common/services/prisma.service';

@Injectable()
export class PaymentService {
  constructor(
    private readonly paymentRepository: PaymentRepository,
    private readonly gatewayFactory: GatewayFactory,
    private readonly configService: PaymentConfigService,
    private readonly enrollmentRepository: EnrollmentRepository,
    private readonly prisma: PrismaService,
  ) {}

  async createPayment(createPaymentDto: CreatePaymentDto, userId?: string) {
    try {
      // Use userId from parameter (from authenticated user) or from DTO
      const finalUserId = userId || createPaymentDto.userId;

      if (!finalUserId) {
        throw new BadRequestException('User ID is required');
      }

      const gatewayType =
        createPaymentDto.gateway || (this.configService.getDefaultGateway() as PaymentGateway);

      const gateway = this.gatewayFactory.getGateway(gatewayType);

      const amount = createPaymentDto.amount;
      const currency = createPaymentDto.currency || 'USD';

      // Create payment with gateway
      const paymentResponse = await gateway.createPayment(amount, currency, {
        userId: finalUserId,
        courseId: createPaymentDto.courseId,
        ...createPaymentDto.metadata,
      });

      if (!paymentResponse.success) {
        throw new BadRequestException(paymentResponse.message || 'Failed to create payment');
      }

      // Store payment in database with gateway response data
      const payment = await this.paymentRepository.create({
        userId: finalUserId,
        courseId: createPaymentDto.courseId,
        amount,
        currency,
        gateway: gatewayType,
        transactionId: paymentResponse.transactionId,
        status: this.mapPaymentStatus(paymentResponse.status),
        metadata: {
          ...(createPaymentDto.metadata || {}),
          gatewayResponse: paymentResponse, // Store gateway response for redirect
        },
      });

      // For SSLCommerce, include redirect URL in response
      let redirectUrl = null;
      if (gatewayType === PaymentGateway.SSLECOMMERCE) {
        const baseUrl = process.env.BASE_URL || 'http://localhost:3000';
        redirectUrl = `${baseUrl}/api/payments/redirect/${payment.id}`;
      }

      return successResponse('Payment created successfully', {
        ...payment,
        gatewayResponse: paymentResponse,
        redirectUrl: redirectUrl || paymentResponse.paymentUrl, // Use redirect URL for SSLCommerce, paymentUrl for others
      });
    } catch (error: any) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(error.message || 'Failed to create payment');
    }
  }

  async verifyPayment(verifyPaymentDto: VerifyPaymentDto) {
    try {
      // Find payment in database
      const payment = await this.paymentRepository.findByTransactionId(
        verifyPaymentDto.gateway,
        verifyPaymentDto.transactionId,
      );

      if (!payment) {
        throw new NotFoundException('Payment not found');
      }

      // Get the appropriate gateway
      const gateway = this.gatewayFactory.getGateway(payment.gateway);

      // Verify payment with gateway
      const verificationResponse = await gateway.verifyPayment(verifyPaymentDto.transactionId);

      // Update payment status in database
      const updatedStatus = this.mapPaymentStatus(verificationResponse.status);
      const previousStatus = payment.status;
      await this.paymentRepository.updateStatus(
        verifyPaymentDto.gateway,
        verifyPaymentDto.transactionId,
        updatedStatus,
      );

      // If payment is successful and has a courseId, enroll the user
      if (
        updatedStatus === PaymentStatus.SUCCESS &&
        payment.courseId &&
        previousStatus !== PaymentStatus.SUCCESS
      ) {
        try {
          // Get course to get instructorId
          const course = await this.prisma.course.findUnique({
            where: { id: payment.courseId },
            select: { id: true, instructorId: true },
          });

          if (course) {
            // Check if user is already enrolled
            const existingEnrollment = await this.enrollmentRepository.findByUserIdAndCourseId(
              payment.userId,
              payment.courseId,
            );

            // Only enroll if not already enrolled
            if (!existingEnrollment) {
              await this.enrollmentRepository.create({
                userId: payment.userId,
                courseId: payment.courseId,
              });
            }
          }
        } catch (error: any) {
          // Log error but don't fail the payment verification
          console.error('Failed to enroll user after payment:', error.message);
        }
      }

      return successResponse('Payment verified successfully', {
        payment: {
          ...payment,
          status: updatedStatus,
        },
        verification: verificationResponse,
      });
    } catch (error: any) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(error.message || 'Failed to verify payment');
    }
  }

  async refundPayment(refundPaymentDto: RefundPaymentDto) {
    try {
      // Find payment in database
      const payment = await this.paymentRepository.findByTransactionId(
        refundPaymentDto.gateway,
        refundPaymentDto.transactionId,
      );

      if (!payment) {
        throw new NotFoundException('Payment not found');
      }

      if (payment.status === PaymentStatus.REFUNDED) {
        throw new BadRequestException('Payment has already been refunded');
      }

      if (payment.status !== PaymentStatus.SUCCESS) {
        throw new BadRequestException('Only successful payments can be refunded');
      }

      // Get the appropriate gateway
      const gateway = this.gatewayFactory.getGateway(payment.gateway);

      // Process refund with gateway
      const refundResponse = await gateway.refundPayment(
        refundPaymentDto.transactionId,
        refundPaymentDto.amount,
      );

      if (!refundResponse.success) {
        throw new BadRequestException(refundResponse.message || 'Failed to process refund');
      }

      // Update payment in database
      const refundAmount = refundPaymentDto.amount || payment.amount;
      await this.paymentRepository.updateRefund(
        refundPaymentDto.gateway,
        refundPaymentDto.transactionId,
        refundAmount,
        PaymentStatus.REFUNDED,
      );

      const updatedPayment = await this.paymentRepository.findByTransactionId(
        refundPaymentDto.gateway,
        refundPaymentDto.transactionId,
      );

      return successResponse('Refund processed successfully', {
        payment: updatedPayment,
        refund: refundResponse,
      });
    } catch (error: any) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(error.message || 'Failed to process refund');
    }
  }

  async getPaymentById(id: string) {
    const payment = await this.paymentRepository.findById(id);
    if (!payment) {
      throw new NotFoundException(`Payment with ID ${id} not found`);
    }
    return successResponse('Payment retrieved successfully', payment);
  }

  async getPaymentByTransactionId(gateway: PaymentGateway, transactionId: string) {
    const payment = await this.paymentRepository.findByTransactionId(gateway, transactionId);
    if (!payment) {
      throw new NotFoundException(`Payment with transaction ID ${transactionId} not found`);
    }
    return successResponse('Payment retrieved successfully', payment);
  }

  async getUserPayments(userId: string) {
    const payments = await this.paymentRepository.findByUserId(userId);
    return successResponse('User payments retrieved successfully', payments);
  }

  async getPaymentRedirectForm(paymentId: string) {
    const payment = await this.paymentRepository.findById(paymentId);
    if (!payment) {
      throw new NotFoundException(`Payment with ID ${paymentId} not found`);
    }

    // Only SSLCommerce needs form submission
    if (payment.gateway !== PaymentGateway.SSLECOMMERCE) {
      throw new BadRequestException('This endpoint is only for SSLCommerce payments');
    }

    const metadata = payment.metadata as any;
    const gatewayResponse = metadata?.gatewayResponse;
    const paymentData = gatewayResponse?.gatewayData?.paymentData;
    const redirectUrl = gatewayResponse?.gatewayData?.redirectUrl;

    if (!paymentData) {
      // If payment data not in metadata, try to regenerate it
      // This can happen if payment was created before we started storing gateway response
      const gateway = this.gatewayFactory.getGateway(PaymentGateway.SSLECOMMERCE);
      const amount = payment.amount;
      const currency = payment.currency;

      // Recreate payment data from stored metadata, but use existing transaction ID
      const paymentResponse = await gateway.createPayment(amount, currency, {
        ...metadata,
        customerName: metadata?.customerName,
        customerEmail: metadata?.customerEmail,
        customerPhone: metadata?.customerPhone,
        customerAddress: metadata?.customerAddress,
        customerCity: metadata?.customerCity,
        customerCountry: metadata?.customerCountry,
        productName: metadata?.productName,
        productDescription: metadata?.productDescription,
      });

      if (!paymentResponse.success || !paymentResponse.gatewayData?.paymentData) {
        throw new BadRequestException(
          'Payment data not found. This payment was created before the redirect feature was added. Please create a new payment.',
        );
      }

      const regeneratedPaymentData = paymentResponse.gatewayData.paymentData;
      // Use the existing transaction ID instead of the new one
      regeneratedPaymentData.tran_id = payment.transactionId;

      // Update payment metadata with regenerated gateway response
      await this.prisma.payment.update({
        where: { id: payment.id },
        data: {
          metadata: {
            ...metadata,
            gatewayResponse: paymentResponse,
          },
        },
      });

      // Use regenerated payment data
      return await this.generateRedirectForm(
        regeneratedPaymentData,
        paymentResponse.gatewayData?.redirectUrl,
      );
    }

    return await this.generateRedirectForm(paymentData, redirectUrl);
  }

  private async generateRedirectForm(paymentData: Record<string, string>, redirectUrl?: string) {
    const sslCommerceUrl = redirectUrl || 'https://sandbox.sslcommerz.com/gwprocess/v4/api.php';

    try {
      // Make server-side POST request to SSLCommerce to get GatewayPageURL
      const formData = new URLSearchParams();
      Object.keys(paymentData).forEach((key) => {
        formData.append(key, paymentData[key]);
      });

      const response = await fetch(sslCommerceUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData.toString(),
      });

      const responseData = await response.json();

      // Extract GatewayPageURL from response
      const gatewayPageUrl = responseData.GatewayPageURL || responseData.redirectGatewayURL;

      if (gatewayPageUrl && responseData.status === 'SUCCESS') {
        // Redirect directly to the payment page
        return `
<!DOCTYPE html>
<html>
<head>
    <title>Redirecting to Payment Gateway...</title>
    <meta http-equiv="refresh" content="0;url=${gatewayPageUrl}">
    <script>window.location.href = "${gatewayPageUrl}";</script>
</head>
<body>
    <div style="text-align: center; padding: 50px; font-family: Arial, sans-serif;">
        <h2>Redirecting to Payment Gateway...</h2>
        <p>If you are not redirected automatically, <a href="${gatewayPageUrl}">click here</a>.</p>
    </div>
</body>
</html>`;
      } else {
        // Fallback to form submission if GatewayPageURL not available
        return this.generateFormFallback(paymentData, sslCommerceUrl, responseData);
      }
    } catch (error: any) {
      // Fallback to form submission if HTTP request fails
      return this.generateFormFallback(paymentData, sslCommerceUrl);
    }
  }

  private generateFormFallback(
    paymentData: Record<string, string>,
    sslCommerceUrl: string,
    errorData?: any,
  ) {
    // Generate HTML form that auto-submits to SSLCommerce
    const formFields = Object.keys(paymentData)
      .map((key) => {
        const value = paymentData[key];
        // Escape HTML to prevent XSS
        const escapedValue = String(value).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
        return `<input type="hidden" name="${key}" value="${escapedValue}" />`;
      })
      .join('\n');

    const errorMessage = errorData?.failedreason
      ? `<p style="color: red;">Error: ${errorData.failedreason}</p>`
      : '';

    return `
<!DOCTYPE html>
<html>
<head>
    <title>Redirecting to Payment Gateway...</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            background: #f5f5f5;
        }
        .container {
            text-align: center;
            background: white;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .spinner {
            border: 4px solid #f3f3f3;
            border-top: 4px solid #3498db;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            animation: spin 1s linear infinite;
            margin: 20px auto;
        }
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    </style>
</head>
<body>
    <div class="container">
        <h2>Redirecting to Payment Gateway...</h2>
        <div class="spinner"></div>
        <p>Please wait while we redirect you to SSLCommerce</p>
        ${errorMessage}
        <form id="sslForm" method="POST" action="${sslCommerceUrl}">
            ${formFields}
        </form>
        <script>
            document.getElementById('sslForm').submit();
        </script>
    </div>
</body>
</html>`;
  }

  async handleSslCommerceCallback(
    callbackData: any,
    defaultStatus: PaymentStatus = PaymentStatus.SUCCESS,
  ) {
    try {
      const tranId = callbackData.tran_id;

      if (!tranId) {
        throw new BadRequestException('Transaction ID not found in callback data');
      }

      // Find payment by transaction ID
      const payment = await this.paymentRepository.findByTransactionId(
        PaymentGateway.SSLECOMMERCE,
        tranId,
      );

      if (!payment) {
        throw new NotFoundException('Payment not found');
      }

      // Validate callback hash if provided
      const gateway = this.gatewayFactory.getGateway(PaymentGateway.SSLECOMMERCE);
      if (gateway && typeof (gateway as any).validateCallback === 'function') {
        const isValid = (gateway as any).validateCallback(callbackData);
        if (!isValid && callbackData.hash) {
          console.warn('SSLCommerce callback hash validation failed');
        }
      }

      // Determine payment status from callback
      let paymentStatus = defaultStatus;
      if (callbackData.status === 'VALID' || callbackData.status === 'VALIDATED') {
        paymentStatus = PaymentStatus.SUCCESS;
      } else if (callbackData.status === 'FAILED' || callbackData.status === 'CANCELLED') {
        paymentStatus =
          callbackData.status === 'CANCELLED' ? PaymentStatus.CANCELLED : PaymentStatus.FAILED;
      }

      // Update payment status
      await this.paymentRepository.updateStatus(PaymentGateway.SSLECOMMERCE, tranId, paymentStatus);

      // If payment is successful, enroll user
      if (paymentStatus === PaymentStatus.SUCCESS && payment.courseId) {
        try {
          const existingEnrollment = await this.enrollmentRepository.findByUserIdAndCourseId(
            payment.userId,
            payment.courseId,
          );

          if (!existingEnrollment) {
            await this.enrollmentRepository.create({
              userId: payment.userId,
              courseId: payment.courseId,
            });
          }
        } catch (error: any) {
          console.error('Failed to enroll user after payment:', error.message);
        }
      }

      return successResponse('Payment callback processed successfully', {
        payment: {
          ...payment,
          status: paymentStatus,
        },
        callbackData,
      });
    } catch (error: any) {
      if (error instanceof NotFoundException || error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException(error.message || 'Failed to process payment callback');
    }
  }

  private mapPaymentStatus(status: ResponsePaymentStatus): PaymentStatus {
    switch (status) {
      case ResponsePaymentStatus.SUCCESS:
        return PaymentStatus.SUCCESS;
      case ResponsePaymentStatus.FAILED:
        return PaymentStatus.FAILED;
      case ResponsePaymentStatus.REFUNDED:
        return PaymentStatus.REFUNDED;
      case ResponsePaymentStatus.CANCELLED:
        return PaymentStatus.CANCELLED;
      default:
        return PaymentStatus.PENDING;
    }
  }
}
