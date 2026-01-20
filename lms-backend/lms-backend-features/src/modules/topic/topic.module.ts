import { Module } from '@nestjs/common';
import { TopicController } from './topic.controller';
import { TopicService } from './topic.service';
import { TopicRepository } from './topic.repository';
import { PrismaService } from '../../common/services/prisma.service';

@Module({
  controllers: [TopicController],
  providers: [TopicService, TopicRepository, PrismaService],
  exports: [TopicService],
})
export class TopicModule {}




















