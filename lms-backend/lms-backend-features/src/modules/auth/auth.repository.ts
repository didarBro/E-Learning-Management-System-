import { Injectable } from '@nestjs/common';
import { Prisma, User } from '@prisma/client';
import { PrismaService } from '../../common/services/prisma.service';

@Injectable()
export class AuthRepository {
  constructor(private readonly prisma: PrismaService) {}

  findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  findById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  create(data: Prisma.UserCreateInput) {
    return this.prisma.user.create({
      data,
    });
  }

  updateRefreshToken(userId: string, refreshToken: string | null, refreshTokenExpiry: Date | null) {
    return this.prisma.user.update({
      where: { id: userId },
      data: {
        refreshToken,
        refreshTokenExpiry,
      },
    });
  }

  updateLastLogin(userId: string) {
    return this.prisma.user.update({
      where: { id: userId },
      data: {
        lastLoginAt: new Date(),
      },
    });
  }

  async invalidateRefreshToken(userId: string): Promise<User> {
    return this.updateRefreshToken(userId, null, null);
  }
}


