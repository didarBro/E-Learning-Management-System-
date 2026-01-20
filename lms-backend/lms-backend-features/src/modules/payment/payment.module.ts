import { Module } from '@nestjs/common';
import { PaymentController } from './payment.controller';
import { PaymentService } from './payment.service';
import { PaymentRepository } from './payment.repository';
import { PrismaService } from '../../common/services/prisma.service';
import { StripeGateway } from './gateways/stripe.gateway';
import { SslGateway } from './gateways/ssl.gateway';
import { GatewayFactory } from './gateways/gateway.factory';
import { PaymentConfigService } from './config/payment.config';
import { AuthModule } from '../auth/auth.module';
import { EnrollmentModule } from '../enrollment/enrollment.module';

@Module({
  imports: [AuthModule, EnrollmentModule],
  controllers: [PaymentController],
  providers: [
    PaymentService,
    PaymentRepository,
    PrismaService,
    StripeGateway,
    SslGateway,
    GatewayFactory,
    PaymentConfigService,
  ],
  exports: [PaymentService],
})
export class PaymentModule {}
