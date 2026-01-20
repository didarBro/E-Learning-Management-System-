import { Module } from '@nestjs/common';
import { PrismaService } from '../../common/services/prisma.service';
import { ProfileController } from './profile.controller';
import { ProfileRepository } from './profile.repository';
import { ProfileService } from './profile.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Module({
  controllers: [ProfileController],
  providers: [ProfileService, ProfileRepository, PrismaService, JwtAuthGuard],
  exports: [ProfileService],
})
export class ProfileModule {}






