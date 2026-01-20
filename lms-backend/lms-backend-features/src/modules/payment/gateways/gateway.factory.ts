import { Injectable, BadRequestException } from '@nestjs/common';
import { IPaymentGateway } from '../../../common/interfaces/payment-gateway.interface';
import { StripeGateway } from './stripe.gateway';
import { SslGateway } from './ssl.gateway';
import { PaymentGateway } from '@prisma/client';

@Injectable()
export class GatewayFactory {
  constructor(
    private readonly stripeGateway: StripeGateway,
    private readonly sslGateway: SslGateway,
  ) {}

  getGateway(gateway: PaymentGateway | string): IPaymentGateway {
    const gatewayUpper = gateway.toUpperCase();

    switch (gatewayUpper) {
      case 'STRIPE':
        return this.stripeGateway;
      case 'SSLECOMMERCE':
        return this.sslGateway;
      default:
        throw new BadRequestException(`Unsupported payment gateway: ${gateway}`);
    }
  }
}
