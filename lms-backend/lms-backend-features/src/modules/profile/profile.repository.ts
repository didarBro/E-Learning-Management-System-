import { Injectable } from '@nestjs/common';
import { Prisma, User, UserProfile } from '@prisma/client';
import { PrismaService } from '../../common/services/prisma.service';

@Injectable()
export class ProfileRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findUserWithProfile(userId: string): Promise<User & { profile: UserProfile | null }> {
    return this.prisma.user.findUnique({
      where: { id: userId },
      include: { profile: true },
    });
  }

  async createProfile(userId: string, data: Prisma.UserProfileCreateInput) {
    return this.prisma.userProfile.create({
      data: {
        ...data,
        user: {
          connect: { id: userId },
        },
      },
    });
  }

  async updateProfile(userId: string, data: Prisma.UserProfileUpdateInput) {
    return this.prisma.userProfile.upsert({
      where: { userId },
      update: data,
      create: {
        ...data,
        user: {
          connect: { id: userId },
        },
      } as Prisma.UserProfileCreateInput,
    });
  }

  async updateUser(userId: string, data: Prisma.UserUpdateInput) {
    return this.prisma.user.update({
      where: { id: userId },
      data,
    });
  }
}






