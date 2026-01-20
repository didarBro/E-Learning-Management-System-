import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { TopicRepository } from './topic.repository';
import { PrismaService } from '../../common/services/prisma.service';
import { CreateTopicDto, UpdateTopicDto } from './dto';
import { successResponse, validateSectionExists } from '../../lib/utils';

@Injectable()
export class TopicService {
  constructor(
    private readonly topicRepository: TopicRepository,
    private readonly prisma: PrismaService,
  ) {}

  async create(createTopicDto: CreateTopicDto) {
    // Verify section exists
    await validateSectionExists(this.prisma, createTopicDto.sectionId);

    try {
      const topic = await this.topicRepository.create(createTopicDto);
      return successResponse('Topic created successfully', topic);
    } catch (error) {
      throw new BadRequestException(error.message || 'Failed to create topic');
    }
  }

  async getById(id: string) {
    const topic = await this.topicRepository.findById(id);
    if (!topic) {
      throw new NotFoundException(`Topic with ID ${id} not found`);
    }

    return successResponse('Topic retrieved successfully', topic);
  }

  async update(id: string, updateTopicDto: UpdateTopicDto) {
    const topic = await this.topicRepository.findById(id);
    if (!topic) {
      throw new NotFoundException(`Topic with ID ${id} not found`);
    }

    const updated = await this.topicRepository.update(id, updateTopicDto);
    return successResponse('Topic updated successfully', updated);
  }

  async delete(id: string) {
    const topic = await this.topicRepository.findById(id);
    if (!topic) {
      throw new NotFoundException(`Topic with ID ${id} not found`);
    }

    await this.topicRepository.delete(id);
    return successResponse('Topic deleted successfully', null);
  }
}
