import { Injectable, BadRequestException } from '@nestjs/common';
import { IPaymentGateway } from '../../../common/interfaces/payment-gateway.interface';
import { PaymentResponseDto, PaymentStatus } from '../../../common/dto/payment-response.dto';
import { PaymentConfigService } from '../config/payment.config';

@Injectable()
export class StripeGateway implements IPaymentGateway {
  private stripe: any;
  private config: ReturnType<PaymentConfigService['getStripeConfig']>;

  constructor(private readonly configService: PaymentConfigService) {
    this.config = this.configService.getStripeConfig();

    // Check if secret key is configured
    if (!this.config.secretKey || this.config.secretKey.trim() === '') {
      console.warn('STRIPE_SECRET_KEY is not set in environment variables');
      this.stripe = null;
      return;
    }

    // Dynamically import Stripe to avoid requiring it if not installed
    try {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const Stripe = require('stripe');
      this.stripe = new Stripe(this.config.secretKey);
    } catch (error) {
      console.warn('Stripe package not found. Install it with: npm install stripe');
      this.stripe = null;
    }
  }

  async createPayment(
    amount: number,
    currency: string = 'USD',
    metadata?: Record<string, any>,
  ): Promise<PaymentResponseDto> {
    if (!this.stripe) {
      throw new BadRequestException(
        'Stripe is not configured. Please install stripe package and set STRIPE_SECRET_KEY.',
      );
    }

    try {
      // Convert amount to cents (smallest currency unit)
      const amountInCents = Math.round(amount * 100);

      // Check if metadata indicates using Checkout (redirect URL)
      const useCheckout = metadata?.useCheckout !== false; // Default to true for redirect
      
      // Get base URL from environment or default to localhost
      const baseUrl = process.env.BASE_URL || 'http://localhost:3000';
      
      // Ensure URLs always include /api/payments prefix
      let successUrl = metadata?.successUrl || process.env.STRIPE_SUCCESS_URL;
      let cancelUrl = metadata?.cancelUrl || process.env.STRIPE_CANCEL_URL;
      
      // If custom URLs are provided but don't include /api/payments, fix them
      if (successUrl && !successUrl.includes('/api/payments')) {
        // Replace /payment/ with /api/payments/ in the URL
        successUrl = successUrl.replace(/\/payment\//g, '/api/payments/');
        if (!successUrl.includes('/api/payments')) {
          successUrl = successUrl.replace(/\/payment/g, '/api/payments');
        }
      }
      
      if (cancelUrl && !cancelUrl.includes('/api/payments')) {
        cancelUrl = cancelUrl.replace(/\/payment\//g, '/api/payments/');
        if (!cancelUrl.includes('/api/payments')) {
          cancelUrl = cancelUrl.replace(/\/payment/g, '/api/payments');
        }
      }
      
      // Set defaults if not provided
      if (!successUrl) {
        successUrl = `${baseUrl}/api/payments/success?session_id={CHECKOUT_SESSION_ID}`;
      }
      if (!cancelUrl) {
        cancelUrl = `${baseUrl}/api/payments/cancel`;
      }

      if (useCheckout) {
        // Use Stripe Checkout Session (provides redirect URL)
        const session = await this.stripe.checkout.sessions.create({
          payment_method_types: ['card'],
          line_items: [
            {
              price_data: {
                currency: currency.toLowerCase(),
                product_data: {
                  name: metadata?.productName || 'Course Payment',
                  description: metadata?.productDescription || 'Course enrollment payment',
                },
                unit_amount: amountInCents,
              },
              quantity: 1,
            },
          ],
          mode: 'payment',
          success_url: successUrl,
          cancel_url: cancelUrl,
          metadata: {
            ...metadata,
            userId: metadata?.userId || '',
            courseId: metadata?.courseId || '',
          },
          customer_email: metadata?.customerEmail,
        });

        return {
          success: true,
          status: PaymentStatus.PENDING,
          transactionId: session.id,
          amount,
          currency,
          message: 'Checkout session created successfully',
          paymentUrl: session.url, // This is the redirect URL!
          gatewayData: {
            sessionId: session.id,
            checkoutUrl: session.url,
            paymentIntentId: session.payment_intent,
          },
        };
      } else {
        // Use Payment Intent (for embedded form)
        const paymentIntent = await this.stripe.paymentIntents.create({
          amount: amountInCents,
          currency: currency.toLowerCase(),
          metadata: metadata || {},
          automatic_payment_methods: {
            enabled: true,
          },
        });

        return {
          success: true,
          status: PaymentStatus.PENDING,
          transactionId: paymentIntent.id,
          amount,
          currency,
          message: 'Payment intent created successfully',
          gatewayData: {
            clientSecret: paymentIntent.client_secret,
            paymentIntentId: paymentIntent.id,
          },
        };
      }
    } catch (error: any) {
      return {
        success: false,
        status: PaymentStatus.FAILED,
        transactionId: '',
        message: error.message || 'Failed to create payment',
        error: error.message,
      };
    }
  }

  async verifyPayment(transactionId: string): Promise<PaymentResponseDto> {
    if (!this.stripe) {
      throw new BadRequestException('Stripe is not configured.');
    }

    try {
      // Check if it's a Checkout Session ID (starts with cs_) or Payment Intent ID (starts with pi_)
      if (transactionId.startsWith('cs_')) {
        // It's a Checkout Session
        const session = await this.stripe.checkout.sessions.retrieve(transactionId, {
          expand: ['payment_intent'],
        });

        let status: PaymentStatus;
        switch (session.payment_status) {
          case 'paid':
            status = PaymentStatus.SUCCESS;
            break;
          case 'unpaid':
            status = PaymentStatus.PENDING;
            break;
          default:
            status = PaymentStatus.FAILED;
        }

        const paymentIntent = session.payment_intent;
        const amount = session.amount_total ? session.amount_total / 100 : 0;

        return {
          success: session.payment_status === 'paid',
          status,
          transactionId: session.id,
          amount,
          currency: session.currency?.toUpperCase() || 'USD',
          message: `Payment status: ${session.payment_status}`,
          gatewayData: {
            status: session.payment_status,
            sessionId: session.id,
            paymentIntentId: typeof paymentIntent === 'object' ? paymentIntent?.id : paymentIntent,
          },
        };
      } else {
        // It's a Payment Intent
        const paymentIntent = await this.stripe.paymentIntents.retrieve(transactionId);

        let status: PaymentStatus;
        switch (paymentIntent.status) {
          case 'succeeded':
            status = PaymentStatus.SUCCESS;
            break;
          case 'canceled':
            status = PaymentStatus.CANCELLED;
            break;
          case 'requires_payment_method':
          case 'requires_confirmation':
          case 'requires_action':
          case 'processing':
            status = PaymentStatus.PENDING;
            break;
          default:
            status = PaymentStatus.FAILED;
        }

        return {
          success: paymentIntent.status === 'succeeded',
          status,
          transactionId: paymentIntent.id,
          amount: paymentIntent.amount / 100, // Convert from cents
          currency: paymentIntent.currency.toUpperCase(),
          message: `Payment status: ${paymentIntent.status}`,
          gatewayData: {
            status: paymentIntent.status,
            charges: paymentIntent.charges?.data || [],
          },
        };
      }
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
    if (!this.stripe) {
      throw new BadRequestException('Stripe is not configured.');
    }

    try {
      // First, retrieve the payment intent to get the charge ID
      const paymentIntent = await this.stripe.paymentIntents.retrieve(transactionId);

      if (paymentIntent.status !== 'succeeded') {
        throw new BadRequestException('Payment must be successful to process a refund');
      }

      // Get the charge ID from the payment intent
      const charges = await this.stripe.charges.list({
        payment_intent: transactionId,
        limit: 1,
      });

      if (charges.data.length === 0) {
        throw new BadRequestException('No charge found for this payment intent');
      }

      const chargeId = charges.data[0].id;
      const refundParams: any = {
        charge: chargeId,
      };

      if (amount) {
        refundParams.amount = Math.round(amount * 100); // Convert to cents
      }

      const refund = await this.stripe.refunds.create(refundParams);

      return {
        success: true,
        status: PaymentStatus.REFUNDED,
        transactionId: refund.id,
        amount: refund.amount / 100, // Convert from cents
        currency: refund.currency.toUpperCase(),
        message: 'Refund processed successfully',
        gatewayData: {
          refundId: refund.id,
          chargeId: chargeId,
          status: refund.status,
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
}
