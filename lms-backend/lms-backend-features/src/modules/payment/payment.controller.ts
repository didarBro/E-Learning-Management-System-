import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  UseGuards,
  Request,
  Res,
} from '@nestjs/common';
import { Response } from 'express';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { JwtService } from '@nestjs/jwt';
import { PaymentService } from './payment.service';
import { CreatePaymentDto, VerifyPaymentDto, RefundPaymentDto } from './dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PaymentGateway } from '@prisma/client';

@ApiTags('Payments')
@Controller('payments')
export class PaymentController {
  constructor(
    private readonly paymentService: PaymentService,
    private readonly jwtService: JwtService,
  ) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @HttpCode(HttpStatus.CREATED)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new payment' })
  @ApiResponse({
    status: 201,
    description: 'Payment created successfully',
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 401, description: 'Unauthorized - User must be logged in' })
  async createPayment(@Body() createPaymentDto: CreatePaymentDto, @Request() req: any) {
    // Pass userId from authenticated user to service
    const userId = req.user?.id;
    return this.paymentService.createPayment(createPaymentDto, userId);
  }

  @Post('verify')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verify a payment transaction' })
  @ApiResponse({
    status: 200,
    description: 'Payment verified successfully',
  })
  @ApiResponse({ status: 404, description: 'Payment not found' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async verifyPayment(@Body() verifyPaymentDto: VerifyPaymentDto) {
    return this.paymentService.verifyPayment(verifyPaymentDto);
  }

  @Post('refund')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Process a refund for a payment' })
  @ApiResponse({
    status: 200,
    description: 'Refund processed successfully',
  })
  @ApiResponse({ status: 404, description: 'Payment not found' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async refundPayment(@Body() refundPaymentDto: RefundPaymentDto) {
    return this.paymentService.refundPayment(refundPaymentDto);
  }

  @Get('success')
  @ApiOperation({ summary: 'Payment success callback (Stripe redirect)' })
  @ApiQuery({ name: 'session_id', description: 'Stripe checkout session ID' })
  @ApiResponse({
    status: 200,
    description: 'Payment verified successfully',
  })
  async paymentSuccess(@Query('session_id') sessionId: string) {
    // Automatically verify the payment when user is redirected from Stripe
    return this.paymentService.verifyPayment({
      gateway: PaymentGateway.STRIPE,
      transactionId: sessionId,
    });
  }

  @Get('cancel')
  @ApiOperation({ summary: 'Payment cancellation callback (Stripe redirect)' })
  @ApiQuery({ name: 'session_id', required: false, description: 'Stripe checkout session ID' })
  @ApiResponse({
    status: 200,
    description: 'Payment cancellation handled',
  })
  async paymentCancel(@Query('session_id') sessionId?: string) {
    return {
      success: false,
      message: 'Payment was cancelled',
      data: {
        sessionId: sessionId || null,
        note: 'You can retry the payment anytime',
      },
    };
  }

  @Get('redirect/:paymentId')
  @ApiOperation({ summary: 'Redirect to payment gateway (SSLCommerce form submission)' })
  @ApiParam({ name: 'paymentId', description: 'Payment ID' })
  @ApiResponse({
    status: 200,
    description: 'Payment redirect form',
    content: {
      'text/html': {
        schema: {
          type: 'string',
        },
      },
    },
  })
  async redirectToPayment(@Param('paymentId') paymentId: string, @Res() res: Response) {
    const html = await this.paymentService.getPaymentRedirectForm(paymentId);
    res.setHeader('Content-Type', 'text/html');
    return res.send(html);
  }

  @Post('success')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Payment success callback (SSLCommerce redirect)' })
  @ApiResponse({
    status: 200,
    description: 'Payment verified successfully',
  })
  async paymentSuccessCallback(@Body() callbackData: any) {
    // SSLCommerce sends POST data with payment information
    return this.paymentService.handleSslCommerceCallback(callbackData);
  }

  @Post('fail')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Payment failure callback (SSLCommerce redirect)' })
  @ApiResponse({
    status: 200,
    description: 'Payment failure handled',
  })
  async paymentFailCallback(@Body() callbackData: any) {
    return this.paymentService.handleSslCommerceCallback(callbackData, 'FAILED');
  }

  @Get('transaction/:transactionId')
  @ApiOperation({ summary: 'Get payment by transaction ID' })
  @ApiParam({ name: 'transactionId', description: 'Transaction ID from gateway' })
  @ApiQuery({ name: 'gateway', enum: PaymentGateway, description: 'Payment gateway' })
  @ApiResponse({
    status: 200,
    description: 'Payment retrieved successfully',
  })
  @ApiResponse({ status: 404, description: 'Payment not found' })
  async getPaymentByTransactionId(
    @Param('transactionId') transactionId: string,
    @Query('gateway') gateway: PaymentGateway,
  ) {
    return this.paymentService.getPaymentByTransactionId(gateway, transactionId);
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get all payments for a user' })
  @ApiParam({ name: 'userId', description: 'User ID' })
  @ApiResponse({
    status: 200,
    description: 'User payments retrieved successfully',
  })
  async getUserPayments(@Param('userId') userId: string) {
    return this.paymentService.getUserPayments(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get payment by ID' })
  @ApiParam({ name: 'id', description: 'Payment ID' })
  @ApiResponse({
    status: 200,
    description: 'Payment retrieved successfully',
  })
  @ApiResponse({ status: 404, description: 'Payment not found' })
  async getPaymentById(@Param('id') id: string) {
    return this.paymentService.getPaymentById(id);
  }
}
