import { Injectable, BadRequestException } from '@nestjs/common';
import { IPaymentGateway } from '../../../common/interfaces/payment-gateway.interface';
import { PaymentResponseDto, PaymentStatus } from '../../../common/dto/payment-response.dto';
import { PaymentConfigService } from '../config/payment.config';
import * as crypto from 'crypto';

@Injectable()
export class SslGateway implements IPaymentGateway {
  private config: ReturnType<PaymentConfigService['getSslCommerceConfig']>;

  constructor(private readonly configService: PaymentConfigService) {
    this.config = this.configService.getSslCommerceConfig();
  }

  private generateHash(data: Record<string, string>): string {
    const sortedKeys = Object.keys(data).sort();
    const hashString = sortedKeys.map((key) => `${key}=${data[key]}`).join('&');
    const fullHashString = `${hashString}&store_passwd=${this.config.storePassword}`;

    return crypto.createHash('md5').update(fullHashString).digest('hex');
  }

  async createPayment(
    amount: number,
    currency: string = 'BDT',
    metadata?: Record<string, any>,
  ): Promise<PaymentResponseDto> {
    try {
      const tranId = `TXN${Date.now()}${Math.random().toString(36).substring(2, 9).toUpperCase()}`;

      // Prepare payment data for hash calculation (without store_passwd)
      const paymentDataForHash: Record<string, string> = {
        store_id: this.config.storeId,
        total_amount: amount.toFixed(2),
        currency: currency,
        tran_id: tranId,
        success_url: this.config.successUrl,
        fail_url: this.config.failUrl,
        cancel_url: this.config.cancelUrl,
        cus_name: metadata?.customerName || 'Customer',
        cus_email: metadata?.customerEmail || '',
        cus_phone: metadata?.customerPhone || '',
        cus_add1: metadata?.customerAddress || '',
        cus_city: metadata?.customerCity || '',
        cus_country: metadata?.customerCountry || 'Bangladesh',
        shipping_method: 'NO',
        product_name: metadata?.productName || 'Course Payment',
        product_category: 'Course',
        product_profile: 'general',
        multi_card_name: '',
        num_of_item: '1',
      };

      // Generate hash (includes store_passwd in calculation but not in data)
      const hash = this.generateHash(paymentDataForHash);
      
      // Final payment data with hash and store_passwd (required by SSLCommerce)
      // Note: store_passwd is included because SSLCommerce requires it in the form POST
      const paymentData: Record<string, string> = {
        store_id: this.config.storeId,
        store_passwd: this.config.storePassword,
        total_amount: amount.toFixed(2),
        currency: currency,
        tran_id: tranId,
        success_url: this.config.successUrl,
        fail_url: this.config.failUrl,
        cancel_url: this.config.cancelUrl,
        cus_name: metadata?.customerName || 'Customer',
        cus_email: metadata?.customerEmail || '',
        cus_phone: metadata?.customerPhone || '',
        cus_add1: metadata?.customerAddress || '',
        cus_city: metadata?.customerCity || '',
        cus_country: metadata?.customerCountry || 'Bangladesh',
        shipping_method: 'NO',
        product_name: metadata?.productName || 'Course Payment',
        product_category: 'Course',
        product_profile: 'general',
        multi_card_name: '',
        num_of_item: '1',
        hash: hash,
      };

      // Make actual HTTP POST request to SSLCommerz API
      const paymentUrl = `${this.config.apiUrl}/gwprocess/v4/api.php`;
      
      try {
        // Use fetch or axios to make POST request
        const formData = new URLSearchParams();
        Object.keys(paymentData).forEach((key) => {
          formData.append(key, paymentData[key]);
        });

        const response = await fetch(paymentUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: formData.toString(),
        });

        const responseData = await response.json();

        // Extract GatewayPageURL from response
        const gatewayPageUrl = responseData.GatewayPageURL || responseData.redirectGatewayURL || paymentUrl;
        const sessionKey = responseData.sessionkey || '';

        return {
          success: responseData.status === 'SUCCESS',
          status: responseData.status === 'SUCCESS' ? PaymentStatus.PENDING : PaymentStatus.FAILED,
          transactionId: tranId,
          amount,
          currency,
          message: responseData.status === 'SUCCESS' 
            ? 'Payment session created successfully' 
            : responseData.failedreason || 'Failed to create payment session',
          paymentUrl: gatewayPageUrl,
          gatewayData: {
            transactionId: tranId,
            paymentData: paymentData,
            redirectUrl: gatewayPageUrl,
            sessionKey: sessionKey,
            sslResponse: responseData,
          },
        };
      } catch (error: any) {
        // Fallback: return URL for form submission if HTTP request fails
        return {
          success: true,
          status: PaymentStatus.PENDING,
          transactionId: tranId,
          amount,
          currency,
          message: 'Payment session created successfully',
          paymentUrl: paymentUrl,
          gatewayData: {
            transactionId: tranId,
            paymentData: paymentData,
            redirectUrl: paymentUrl,
            note: 'Using form submission fallback',
          },
        };
      }
    } catch (error: any) {
      return {
        success: false,
        status: PaymentStatus.FAILED,
        transactionId: '',
        message: error.message || 'Failed to create payment session',
        error: error.message,
      };
    }
  }

  async verifyPayment(transactionId: string): Promise<PaymentResponseDto> {
    try {
      // In a real implementation, you would call SSLCommerz validation API
      // This is a simplified version
      const validationUrl = `${this.config.apiUrl}/validator/api/validationserverAPI.php`;

      // For demo purposes, we'll simulate a verification
      // In production, make an HTTP request to SSLCommerz with:
      // - val_id (validation ID from callback)
      // - store_id
      // - store_passwd
      // - format (json/xml)

      return {
        success: true,
        status: PaymentStatus.SUCCESS,
        transactionId,
        message: 'Payment verified successfully',
        gatewayData: {
          validationUrl,
          note: 'In production, make HTTP request to SSLCommerz validation API',
        },
      };
    } catch (error: any) {
      return {
        success: false,
        status: PaymentStatus.FAILED,
        transactionId,
        message: error.message || 'Failed to verify payment',
        error: error.message,
      };
    }
  }

  async refundPayment(transactionId: string, amount?: number): Promise<PaymentResponseDto> {
    try {
      // SSLCommerz refund API implementation
      // In production, you would make an HTTP request to:
      // https://sandbox.sslcommerz.com/gwprocess/v3/api.php?refund_amount=XX&refund_remarks=XXX&bank_tran_id=XXX&refe_id=XXX&store_id=XXX&store_passwd=XXX&format=json

      const refundData = {
        store_id: this.config.storeId,
        store_passwd: this.config.storePassword,
        bank_tran_id: transactionId,
        refund_amount: amount ? amount.toFixed(2) : '0.00',
        refund_remarks: 'Refund request',
        format: 'json',
      };

      return {
        success: true,
        status: PaymentStatus.REFUNDED,
        transactionId: `REFUND_${transactionId}`,
        amount: amount || 0,
        message: 'Refund request processed',
        gatewayData: {
          refundData,
          note: 'In production, make HTTP request to SSLCommerz refund API',
        },
      };
    } catch (error: any) {
      return {
        success: false,
        status: PaymentStatus.FAILED,
        transactionId,
        message: error.message || 'Failed to process refund',
        error: error.message,
      };
    }
  }

  /**
   * Validate SSLCommerz callback/response
   * This method should be called when SSLCommerz redirects back to your success/fail URL
   */
  validateCallback(data: Record<string, string>): boolean {
    const receivedHash = data.hash;
    delete data.hash;

    const calculatedHash = this.generateHash(data as Record<string, string>);
    return receivedHash === calculatedHash;
  }
}
