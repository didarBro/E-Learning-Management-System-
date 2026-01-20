import { Module } from '@nestjs/common';
import { SectionController } from './section.controller';
import { SectionService } from './section.service';
import { SectionRepository } from './section.repository';
import { PrismaService } from '../../common/services/prisma.service';

@Module({
  controllers: [SectionController],
  providers: [SectionService, SectionRepository, PrismaService],
  exports: [SectionService],
})
export class SectionModule {}




















