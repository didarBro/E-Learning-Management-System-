import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { SectionRepository } from './section.repository';
import { PrismaService } from '../../common/services/prisma.service';
import { CreateSectionDto, UpdateSectionDto } from './dto';
import { successResponse, validateCourseExists } from '../../lib/utils';

@Injectable()
export class SectionService {
  constructor(
    private readonly sectionRepository: SectionRepository,
    private readonly prisma: PrismaService,
  ) {}

  async findByCourseId(courseId: string) {
    // Verify course exists
    await validateCourseExists(this.prisma, courseId);

    const sections = await this.sectionRepository.findByCourseId(courseId);
    return successResponse('Sections retrieved successfully', sections);
  }

  async create(createSectionDto: CreateSectionDto) {
    // Verify course exists
    await validateCourseExists(this.prisma, createSectionDto.courseId);

    try {
      // Auto-generate orderIndex if not provided
      if (createSectionDto.orderIndex === undefined) {
        const lastSection = await this.prisma.section.findFirst({
          where: { courseId: createSectionDto.courseId },
          orderBy: { orderIndex: 'desc' },
        });
        createSectionDto.orderIndex = lastSection ? lastSection.orderIndex + 1 : 0;
      }

      const section = await this.sectionRepository.create(createSectionDto);
      return successResponse('Section created successfully', section);
    } catch (error) {
      throw new BadRequestException(error.message || 'Failed to create section');
    }
  }

  async update(id: string, updateSectionDto: UpdateSectionDto) {
    const section = await this.sectionRepository.findById(id);
    if (!section) {
      throw new NotFoundException(`Section with ID ${id} not found`);
    }

    const updated = await this.sectionRepository.update(id, updateSectionDto);
    return successResponse('Section updated successfully', updated);
  }

  async delete(id: string) {
    const section = await this.sectionRepository.findById(id);
    if (!section) {
      throw new NotFoundException(`Section with ID ${id} not found`);
    }

    await this.sectionRepository.delete(id);
    return successResponse('Section deleted successfully', null);
  }
}
