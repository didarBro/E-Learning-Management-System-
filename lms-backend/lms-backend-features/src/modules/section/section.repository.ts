import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/services/prisma.service';
import { CreateSectionDto, UpdateSectionDto } from './dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class SectionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateSectionDto) {
    // orderIndex is guaranteed to be set by the service layer before calling this method
    if (data.orderIndex === undefined) {
      throw new Error('orderIndex must be set before calling repository.create()');
    }

    // Create properly typed data object for Prisma
    const prismaData: Prisma.SectionUncheckedCreateInput = {
      title: data.title,
      orderIndex: data.orderIndex,
      courseId: data.courseId,
      ...(data.description !== undefined && { description: data.description }),
    };

    return this.prisma.section.create({
      data: prismaData,
    });
  }

  async findById(id: string) {
    return this.prisma.section.findUnique({
      where: { id },
    });
  }

  async update(id: string, data: UpdateSectionDto) {
    return this.prisma.section.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    // Prisma will automatically handle cascade deletion of topics
    return this.prisma.section.delete({
      where: { id },
    });
  }

  async findByCourseId(courseId: string) {
    return this.prisma.section.findMany({
      where: { courseId },
      orderBy: { orderIndex: 'asc' },
    });
  }
}




















