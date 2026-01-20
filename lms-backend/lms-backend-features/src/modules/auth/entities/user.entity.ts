import { UserRole } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';

export class UserEntity {
  @ApiProperty()
  id: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  firstName: string;

  @ApiProperty()
  lastName: string;

  @ApiProperty({ enum: UserRole })
  role: UserRole;

  @Exclude()
  password: string;

  @Exclude()
  refreshToken: string | null;

  @Exclude()
  refreshTokenExpiry: Date | null;

  @ApiProperty({ default: false })
  emailVerified: boolean;

  @ApiProperty({ required: false, nullable: true })
  emailVerificationToken?: string | null;

  @ApiProperty({ required: false, nullable: true })
  emailVerificationTokenExpiry?: Date | null;

  @ApiProperty({ required: false, nullable: true })
  passwordResetToken?: string | null;

  @ApiProperty({ required: false, nullable: true })
  passwordResetTokenExpiry?: Date | null;

  @ApiProperty({ required: false, nullable: true })
  lastLoginAt?: Date | null;

  @ApiProperty({ required: false, nullable: true })
  phone?: string | null;

  @ApiProperty({ required: false, nullable: true })
  bio?: string | null;

  @ApiProperty({ required: false, nullable: true })
  avatarUrl?: string | null;

  @ApiProperty({ required: false, nullable: true })
  dateOfBirth?: Date | null;

  @ApiProperty({ required: false, nullable: true, type: 'object' })
  address?: Record<string, any> | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  constructor(partial: Partial<UserEntity>) {
    Object.assign(this, partial);
  }
}

