import { Injectable } from '@nestjs/common';

export interface PaymentConfig {
  stripe: {
    secretKey: string;
    publishableKey: string;
    webhookSecret?: string;
  };
  sslCommerce: {
    storeId: string;
    storePassword: string;
    apiUrl: string;
    successUrl: string;
    failUrl: string;
    cancelUrl: string;
  };
}

@Injectable()
export class PaymentConfigService {
  getStripeConfig() {
    return {
      secretKey: process.env.STRIPE_SECRET_KEY || '',
      publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || '',
      webhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
    };
  }

  getSslCommerceConfig() {
    return {
      storeId: process.env.SSL_STORE_ID || '',
      storePassword: process.env.SSL_STORE_PASSWORD || '',
      apiUrl: process.env.SSL_API_URL || 'https://sandbox.sslcommerz.com',
      successUrl: process.env.SSL_SUCCESS_URL || 'http://localhost:3000/api/payments/success',
      failUrl: process.env.SSL_FAIL_URL || 'http://localhost:3000/api/payments/fail',
      cancelUrl: process.env.SSL_CANCEL_URL || 'http://localhost:3000/api/payments/cancel',
    };
  }

  getDefaultGateway(): 'STRIPE' | 'SSLECOMMERCE' {
    const gateway = process.env.PAYMENT_GATEWAY || 'STRIPE';
    return gateway.toUpperCase() as 'STRIPE' | 'SSLECOMMERCE';
  }
}
