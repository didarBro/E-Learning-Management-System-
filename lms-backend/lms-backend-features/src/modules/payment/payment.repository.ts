import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../common/services/prisma.service';
import { PaymentStatus, PaymentGateway } from '@prisma/client';
import { CreatePaymentDto } from './dto';

@Injectable()
export class PaymentRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: {
    userId: string;
    courseId?: string;
    amount: number;
    currency: string;
    gateway: PaymentGateway;
    transactionId: string;
    status?: PaymentStatus;
    metadata?: any;
  }) {
    // Normalize and validate courseId - handle all edge cases
    let finalCourseId: string | null = null;

    // Always check courseId, even if it's an empty string
    const rawCourseId = data.courseId;

    // Debug: Log what we received
    console.log('[PaymentRepository] Received courseId:', rawCourseId, 'Type:', typeof rawCourseId);

    // Check if courseId is provided (including empty string)
    if (rawCourseId !== undefined && rawCourseId !== null) {
      // Convert to string and trim whitespace
      const trimmed = String(rawCourseId).trim();
      console.log('[PaymentRepository] Trimmed courseId:', trimmed, 'Length:', trimmed.length);

      // Only process if it's a non-empty string after trimming
      if (trimmed.length > 0) {
        console.log('[PaymentRepository] Validating course exists:', trimmed);
        // CRITICAL: Validate that the course exists in the database BEFORE inserting
        // This query MUST run to prevent foreign key constraint violations
        const course = await this.prisma.course.findUnique({
          where: { id: trimmed },
          select: { id: true },
        });

        console.log(
          '[PaymentRepository] Course validation result:',
          course ? 'EXISTS' : 'NOT FOUND',
        );

        if (!course) {
          throw new BadRequestException(
            `Course with ID "${trimmed}" does not exist. Please provide a valid course ID or omit the courseId field.`,
          );
        }

        // Only set finalCourseId if course exists
        finalCourseId = trimmed;
        console.log('[PaymentRepository] Setting finalCourseId to:', finalCourseId);
      } else {
        console.log('[PaymentRepository] Trimmed courseId is empty, setting to null');
      }
      // If trimmed is empty, finalCourseId remains null
    } else {
      console.log('[PaymentRepository] courseId is undefined/null, setting to null');
    }
    // If courseId is undefined or null, finalCourseId remains null

    // Build the data object - ALWAYS set courseId explicitly (null if no valid course)
    // This ensures Prisma knows to set it to NULL in the database
    const paymentData = {
      userId: data.userId,
      courseId: finalCourseId, // Explicitly null if no valid courseId
      amount: data.amount,
      currency: data.currency,
      gateway: data.gateway,
      transactionId: data.transactionId,
      status: data.status || PaymentStatus.PENDING,
      metadata: data.metadata,
    };

    console.log('[PaymentRepository] Final paymentData.courseId:', paymentData.courseId);

    // Final safety check: if courseId is not null, it MUST exist
    if (paymentData.courseId !== null && paymentData.courseId !== undefined) {
      console.log('[PaymentRepository] Final validation check for courseId:', paymentData.courseId);
      const finalCheck = await this.prisma.course.findUnique({
        where: { id: paymentData.courseId },
        select: { id: true },
      });

      console.log('[PaymentRepository] Final check result:', finalCheck ? 'EXISTS' : 'NOT FOUND');

      if (!finalCheck) {
        throw new BadRequestException(
          `Course validation failed: Course with ID "${paymentData.courseId}" does not exist.`,
        );
      }
    } else {
      console.log('[PaymentRepository] courseId is null/undefined, skipping final check');
    }

    console.log('[PaymentRepository] Creating payment with courseId:', paymentData.courseId);
    
    // ABSOLUTE FINAL CHECK: Never allow a non-null courseId that doesn't exist
    if (paymentData.courseId !== null && paymentData.courseId !== undefined && paymentData.courseId !== '') {
      // One more verification before database insert
      const lastCheck = await this.prisma.course.findUnique({
        where: { id: String(paymentData.courseId).trim() },
        select: { id: true },
      });
      
      if (!lastCheck) {
        console.error('[PaymentRepository] CRITICAL: Invalid courseId detected before insert:', paymentData.courseId);
        throw new BadRequestException(
          `Cannot create payment: Course with ID "${paymentData.courseId}" does not exist in the database.`,
        );
      }
      
      // Ensure we use the validated ID
      paymentData.courseId = lastCheck.id;
    } else {
      // Explicitly set to null if empty/invalid
      paymentData.courseId = null;
    }

    console.log('[PaymentRepository] Final validated courseId before insert:', paymentData.courseId);
    
    try {
      return await this.prisma.payment.create({
        data: paymentData,
      });
    } catch (error: any) {
      // Catch any Prisma errors and provide better error messages
      if (error.code === 'P2003' || error.message?.includes('Foreign key constraint')) {
        console.error('[PaymentRepository] Foreign key error detected:', error.message);
        console.error('[PaymentRepository] Attempted courseId:', paymentData.courseId);
        throw new BadRequestException(
          `Database error: The course ID "${paymentData.courseId}" does not exist. Please verify the course exists or omit the courseId field.`,
        );
      }
      throw error;
    }
  }

  async findByTransactionId(gateway: PaymentGateway, transactionId: string) {
    return this.prisma.payment.findUnique({
      where: {
        gateway_transactionId: {
          gateway,
          transactionId,
        },
      },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        course: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    });
  }

  async findById(id: string) {
    return this.prisma.payment.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        course: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    });
  }

  async updateStatus(gateway: PaymentGateway, transactionId: string, status: PaymentStatus) {
    return this.prisma.payment.update({
      where: {
        gateway_transactionId: {
          gateway,
          transactionId,
        },
      },
      data: { status },
    });
  }

  async updateRefund(
    gateway: PaymentGateway,
    transactionId: string,
    refundAmount: number,
    status: PaymentStatus = PaymentStatus.REFUNDED,
  ) {
    return this.prisma.payment.update({
      where: {
        gateway_transactionId: {
          gateway,
          transactionId,
        },
      },
      data: {
        status,
        refundAmount,
        refundedAt: new Date(),
      },
    });
  }

  async findByUserId(userId: string) {
    return this.prisma.payment.findMany({
      where: { userId },
      include: {
        course: {
          select: {
            id: true,
            title: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
