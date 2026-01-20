import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/services/prisma.service';
import { CreateTopicDto, UpdateTopicDto } from './dto';

@Injectable()
export class TopicRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateTopicDto) {
    const { sectionId, duration, ...rest } = data as any;
    return this.prisma.topic.create({
      data: {
        ...rest,
        durationSeconds: duration,
        isFree: false,
        section: { connect: { id: sectionId } },
      },
    });
  }

  async findById(id: string) {
    return this.prisma.topic.findUnique({
      where: { id },
      include: {
        section: {
          include: {
            course: true,
          },
        },
      },
    });
  }

  async update(id: string, data: UpdateTopicDto) {
    const { duration, ...rest } = data as any;
    return this.prisma.topic.update({
      where: { id },
      data: {
        ...rest,
        ...(duration !== undefined ? { durationSeconds: duration } : {}),
      },
    });
  }

  async delete(id: string) {
    return this.prisma.topic.delete({
      where: { id },
    });
  }

  async findBySectionId(sectionId: string) {
    return this.prisma.topic.findMany({
      where: { sectionId },
      orderBy: { orderIndex: 'asc' },
    });
  }
}




















