import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../common/services/prisma.service';
import { CreateCurriculumDto, UpdateSectionDto, UpdateTopicDto } from './dto';
import { FileUploadService } from '../../common/services/file-upload.service';

@Injectable()
export class CurriculumService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly fileUploadService: FileUploadService,
  ) {}

  /**
   * Helper method to ensure course has slug field and guarantee order (id then slug)
   */
  private ensureCourseHasSlug(course: any): any {
    if (!course) return course;
    
    // Determine the slug, using existing slug or falling back to id
    const slug = course.slug || course.id;

    // Explicitly construct the object to control property order
    return {
      id: course.id,
      slug: slug,
      ...course, // Spread the rest of the properties (title, description, etc.)
    };
  }

  /**
   * Create or update complete course curriculum
   */
  async createOrUpdateCurriculum(
    slug: string,
    curriculumDto: CreateCurriculumDto,
    files?: {
      topicVideos?: Express.Multer.File[];
      topicAttachments?: Express.Multer.File[];
    } & { [key: string]: Express.Multer.File[] },
  ) {
    // Find course by slug first
    const course = await (this.prisma.course.findUnique as any)({
      where: { slug },
      include: { sections: { include: { topics: true } } },
    });

    if (!course) {
      throw new NotFoundException(`Course with slug "${slug}" not found`);
    }

    const courseId = course.id;

    return await this.prisma.$transaction(async (tx) => {
      // Delete existing curriculum if it exists
      if (course.sections.length > 0) {
        // Delete all topics first (due to foreign key constraints)
        for (const section of course.sections) {
          if (section.topics.length > 0) {
            await tx.topic.deleteMany({
              where: { sectionId: section.id },
            });
          }
        }
        // Then delete sections
        await tx.section.deleteMany({
          where: { courseId },
        });
      }

      // Create new sections and topics
      const createdSections = [];
      let topicVideoIndex = 0;
      let topicAttachmentIndex = 0;

      for (const sectionData of curriculumDto.sections) {
        const section = await tx.section.create({
          data: {
            title: sectionData.title,
            description: sectionData.description,
            orderIndex: sectionData.orderIndex || 0,
            courseId,
          } as any, // Type assertion until Prisma client is regenerated
        });

        // Create topics for this section
        if (sectionData.topics && sectionData.topics.length > 0) {
          const topics = [];
          for (const topicData of sectionData.topics) {
            let videoUrl = topicData.videoUrl;
            
            // Handle video file upload if provided
            if (files?.topicVideos && files.topicVideos[topicVideoIndex]) {
              const videoFile = files.topicVideos[topicVideoIndex];
              videoUrl = await this.fileUploadService.uploadVideo(
                videoFile,
                `courses/${courseId}/topics`,
              );
              topicVideoIndex++;
            }

            // Handle topic attachments
            let attachmentUrls: string[] = [];
            if (files?.topicAttachments) {
              for (let i = 0; i < 5; i++) { // Max 5 attachments per topic
                if (files.topicAttachments[topicAttachmentIndex]) {
                  const attachmentFile = files.topicAttachments[topicAttachmentIndex];
                  const attachmentUrl = await this.fileUploadService.uploadFile(
                    attachmentFile,
                    `courses/${courseId}/attachments`,
                  );
                  attachmentUrls.push(attachmentUrl);
                  topicAttachmentIndex++;
                } else {
                  break;
                }
              }
            }

            const topic = await tx.topic.create({
              data: {
                title: topicData.title,
                description: topicData.description,
                videoUrl: videoUrl,
                durationSeconds: topicData.durationSeconds || 0,
                orderIndex: topicData.orderIndex || 0,
                isFree: topicData.isFree || false,
                attachments: attachmentUrls,
                sectionId: section.id,
              } as any, // Type assertion until Prisma client is regenerated
            });
            topics.push(topic);
          }
        }

        createdSections.push({
          ...section,
          topics: sectionData.topics || [],
        });
      }

      // Update course metrics
      await this.updateCourseMetrics(courseId, tx);

      // Ensure the output includes the course slug
      const courseWithSlug = this.ensureCourseHasSlug(course);

      return {
        message: 'Curriculum created successfully',
        courseId: courseWithSlug.id, // Include ID and Slug
        courseSlug: courseWithSlug.slug,
        sections: createdSections,
      };
    });
  }

  /**
   * Get all sections for a course by slug
   */
  async getSectionsByCourseSlug(slug: string) {
    // Verify course exists and fetch its ID and slug
    const course = await (this.prisma.course.findUnique as any)({
      where: { slug },
      select: { id: true, slug: true },
    });

    if (!course) {
      throw new NotFoundException(`Course with slug "${slug}" not found`);
    }

    const courseId = course.id;

    // Get all sections with their topics
    const sections = await this.prisma.section.findMany({
      where: { courseId },
      include: {
        topics: {
          orderBy: { orderIndex: 'asc' },
        },
      },
      orderBy: { orderIndex: 'asc' },
    });

    return {
      message: 'Sections retrieved successfully',
      courseId: courseId,
      courseSlug: slug,
      sections,
    };
  }

  /**
   * Create a new section in a course by slug
   */
  async createSectionBySlug(
    slug: string,
    sectionData: { title: string; description?: string; orderIndex?: number },
  ) {
    // Verify course exists and fetch its ID and slug
    const course = await (this.prisma.course.findUnique as any)({
      where: { slug },
      select: { id: true, slug: true },
    });

    if (!course) {
      throw new NotFoundException(`Course with slug "${slug}" not found`);
    }

    const courseId = course.id;

    // Get the highest order index to place new section at the end
    const lastSection = await this.prisma.section.findFirst({
      where: { courseId },
      orderBy: { orderIndex: 'desc' },
    });

    const orderIndex = sectionData.orderIndex !== undefined 
      ? sectionData.orderIndex 
      : (lastSection ? lastSection.orderIndex + 1 : 0);

    const section = await this.prisma.section.create({
      data: {
        title: sectionData.title,
        description: sectionData.description,
        orderIndex,
        courseId,
      } as any, // Type assertion until Prisma client is regenerated
    });

    return {
      message: 'Section created successfully',
      courseId: courseId,
      courseSlug: slug,
      section,
    };
  }

  /**
   * Create a new topic in a section
   */
  async createTopic(
    sectionId: string,
    topicData: {
      title: string;
      description?: string;
      orderIndex?: number;
      isFree?: boolean;
      durationSeconds?: number;
    },
    files?: {
      video?: Express.Multer.File[];
      attachments?: Express.Multer.File[];
    } & { [key: string]: Express.Multer.File[] },
  ) {
    // Verify section exists
    const section = await this.prisma.section.findUnique({
      where: { id: sectionId },
      include: { course: { select: { id: true, slug: true } } }, // Select course slug
    });

    if (!section) {
      throw new NotFoundException('Section not found');
    }

    const courseId = section.course.id;
    const courseSlug = section.course.slug;

    // Get the highest order index to place new topic at the end
    const lastTopic = await this.prisma.topic.findFirst({
      where: { sectionId },
      orderBy: { orderIndex: 'desc' },
    });

    const orderIndex = topicData.orderIndex !== undefined 
      ? topicData.orderIndex 
      : (lastTopic ? lastTopic.orderIndex + 1 : 0);

    // Handle file uploads
    let videoUrl: string | undefined;
    if (files?.video && files.video[0]) {
      videoUrl = await this.fileUploadService.uploadVideo(
        files.video[0],
        `courses/${courseId}/topics`,
      );
    }

    let attachmentUrls: string[] = [];
    if (files?.attachments) {
      for (const attachmentFile of files.attachments) {
        const attachmentUrl = await this.fileUploadService.uploadFile(
          attachmentFile,
          `courses/${courseId}/attachments`,
        );
        attachmentUrls.push(attachmentUrl);
      }
    }

    const topic = await this.prisma.topic.create({
      data: {
        title: topicData.title,
        description: topicData.description,
        videoUrl,
        durationSeconds: topicData.durationSeconds || 0,
        orderIndex,
        isFree: topicData.isFree || false,
        attachments: attachmentUrls,
        sectionId,
      } as any, // Type assertion until Prisma client is regenerated
    });

    // Update course metrics
    await this.updateCourseMetrics(courseId);

    return {
      message: 'Topic created successfully',
      courseId: courseId,
      courseSlug: courseSlug,
      topic,
    };
  }

  /**
   * Update an existing section
   */
  async updateSection(sectionId: string, updateSectionDto: UpdateSectionDto) {
    // Verify section exists and fetch course slug
    const existingSection = await this.prisma.section.findUnique({
      where: { id: sectionId },
      include: { course: { select: { id: true, slug: true } } },
    });

    if (!existingSection) {
      throw new NotFoundException('Section not found');
    }

    const section = await this.prisma.section.update({
      where: { id: sectionId },
      data: {
        title: updateSectionDto.title,
        description: updateSectionDto.description,
        orderIndex: updateSectionDto.orderIndex,
      } as any, // Type assertion until Prisma client is regenerated
    });

    return {
      message: 'Section updated successfully',
      courseId: existingSection.course.id,
      courseSlug: existingSection.course.slug,
      section,
    };
  }

  /**
   * Update an existing topic
   */
  async updateTopic(
    topicId: string,
    updateTopicDto: UpdateTopicDto,
    files?: {
      video?: Express.Multer.File[];
      attachments?: Express.Multer.File[];
    } & { [key: string]: Express.Multer.File[] },
  ) {
    // Verify topic exists and include course slug
    const existingTopic = await this.prisma.topic.findUnique({
      where: { id: topicId },
      include: { section: { include: { course: { select: { id: true, slug: true } } } } },
    });

    if (!existingTopic) {
      throw new NotFoundException('Topic not found');
    }

    const courseId = existingTopic.section.course.id;
    const courseSlug = existingTopic.section.course.slug;

    // Handle file uploads
    let videoUrl = updateTopicDto.videoUrl;
    if (files?.video && files.video[0]) {
      videoUrl = await this.fileUploadService.uploadVideo(
        files.video[0],
        `courses/${courseId}/topics`,
      );
      // Delete old video if new one is uploaded
      if (existingTopic.videoUrl) {
        await this.fileUploadService.deleteFile(existingTopic.videoUrl);
      }
    }

    let attachmentUrls = updateTopicDto.attachments || ((existingTopic as any).attachments || []);
    if (files?.attachments && files.attachments.length > 0) {
      // Upload new attachments
      for (const attachmentFile of files.attachments) {
        const attachmentUrl = await this.fileUploadService.uploadFile(
          attachmentFile,
          `courses/${courseId}/attachments`,
        );
        attachmentUrls.push(attachmentUrl);
      }
    }

    const topic = await this.prisma.topic.update({
      where: { id: topicId },
      data: {
        title: updateTopicDto.title,
        description: updateTopicDto.description,
        videoUrl,
        durationSeconds: updateTopicDto.durationSeconds,
        orderIndex: updateTopicDto.orderIndex,
        isFree: updateTopicDto.isFree,
        attachments: attachmentUrls,
      } as any, // Type assertion until Prisma client is regenerated
    });

    // Update course metrics if duration changed
    if (updateTopicDto.durationSeconds !== undefined) {
      await this.updateCourseMetrics(courseId);
    }

    return {
      message: 'Topic updated successfully',
      courseId: courseId,
      courseSlug: courseSlug,
      topic,
    };
  }

  /**
   * Reorder sections in a course by slug
   */
  async reorderSections(slug: string, sectionIds: string[]) {
    // Find course by slug first and include slug
    const course = await (this.prisma.course.findUnique as any)({
      where: { slug },
      include: { sections: true },
    });

    if (!course) {
      throw new NotFoundException(`Course with slug "${slug}" not found`);
    }

    const courseId = course.id;

    // Verify all section IDs belong to this course
    const courseSectionIds = course.sections.map(section => section.id);
    const invalidSectionIds = sectionIds.filter(id => !courseSectionIds.includes(id));
    
    if (invalidSectionIds.length > 0) {
      throw new BadRequestException(`Invalid section IDs: ${invalidSectionIds.join(', ')}`);
    }

    // Update order indexes in transaction
    await this.prisma.$transaction(async (tx) => {
      for (let i = 0; i < sectionIds.length; i++) {
        await tx.section.update({
          where: { id: sectionIds[i] },
          data: { orderIndex: i },
        });
      }
    });

    return {
      message: 'Sections reordered successfully',
      courseId: courseId,
      courseSlug: slug,
    };
  }

  /**
   * Reorder topics in a section
   */
  async reorderTopics(sectionId: string, topicIds: string[]) {
    // Verify section exists and get its course ID/slug
    const section = await this.prisma.section.findUnique({
      where: { id: sectionId },
      include: { topics: true, course: { select: { id: true, slug: true } } },
    });

    if (!section) {
      throw new NotFoundException('Section not found');
    }

    const courseId = section.course.id;
    const courseSlug = section.course.slug;

    // Verify all topic IDs belong to this section
    const sectionTopicIds = section.topics.map(topic => topic.id);
    const invalidTopicIds = topicIds.filter(id => !sectionTopicIds.includes(id));
    
    if (invalidTopicIds.length > 0) {
      throw new BadRequestException(`Invalid topic IDs: ${invalidTopicIds.join(', ')}`);
    }

    // Update order indexes in transaction
    await this.prisma.$transaction(async (tx) => {
      for (let i = 0; i < topicIds.length; i++) {
        await tx.topic.update({
          where: { id: topicIds[i] },
          data: { orderIndex: i },
        });
      }
    });

    return {
      message: 'Topics reordered successfully',
      courseId: courseId,
      courseSlug: courseSlug,
    };
  }

  /**
   * Delete a section and its topics
   */
  async deleteSection(sectionId: string) {
    // Verify section exists
    const section = await this.prisma.section.findUnique({
      where: { id: sectionId },
      include: { topics: true, course: { select: { id: true, slug: true } } },
    });

    if (!section) {
      throw new NotFoundException('Section not found');
    }

    const courseId = section.course.id;
    const courseSlug = section.course.slug;

    return await this.prisma.$transaction(async (tx) => {
      // Delete all topics in the section
      if (section.topics.length > 0) {
        // Delete associated files
        for (const topic of section.topics) {
          if (topic.videoUrl) {
            await this.fileUploadService.deleteFile(topic.videoUrl);
          }
          if ((topic as any).attachments && (topic as any).attachments.length > 0) {
            for (const attachmentUrl of (topic as any).attachments) {
              await this.fileUploadService.deleteFile(attachmentUrl);
            }
          }
        }

        await tx.topic.deleteMany({
          where: { sectionId },
        });
      }

      // Delete the section
      await tx.section.delete({
        where: { id: sectionId },
      });

      // Update course metrics
      await this.updateCourseMetrics(courseId, tx);

      return {
        message: 'Section and its topics deleted successfully',
        courseId: courseId,
        courseSlug: courseSlug,
      };
    });
  }

  /**
   * Delete a topic
   */
  async deleteTopic(topicId: string) {
    // Verify topic exists
    const topic = await this.prisma.topic.findUnique({
      where: { id: topicId },
      include: { section: { include: { course: { select: { id: true, slug: true } } } } },
    });

    if (!topic) {
      throw new NotFoundException('Topic not found');
    }

    const courseId = topic.section.course.id;
    const courseSlug = topic.section.course.slug;

    // Delete associated files
    if (topic.videoUrl) {
      await this.fileUploadService.deleteFile(topic.videoUrl);
    }
    if ((topic as any).attachments && (topic as any).attachments.length > 0) {
      for (const attachmentUrl of (topic as any).attachments) {
        await this.fileUploadService.deleteFile(attachmentUrl);
      }
    }

    await this.prisma.topic.delete({
      where: { id: topicId },
    });

    // Update course metrics
    await this.updateCourseMetrics(courseId);

    return {
      message: 'Topic deleted successfully',
      courseId: courseId,
      courseSlug: courseSlug,
    };
  }

  /**
   * Get course curriculum by slug
   */
  async getCurriculumBySlug(slug: string) {
    const course = await (this.prisma.course.findUnique as any)({
      where: { slug },
      include: {
        sections: {
          include: {
            topics: {
              orderBy: { orderIndex: 'asc' },
            },
          },
          orderBy: { orderIndex: 'asc' },
        },
      },
    });

    if (!course) {
      throw new NotFoundException(`Course with slug "${slug}" not found`);
    }
    
    // Ensure course has slug and order (id, slug)
    const courseWithSlug = this.ensureCourseHasSlug(course);

    return {
      message: 'Curriculum retrieved successfully',
      // Return the entire course object which includes id, slug, and sections
      curriculum: courseWithSlug,
    };
  }

  /**
   * Update course metrics (total duration, total lectures, etc.)
   */
  private async updateCourseMetrics(courseId: string, prismaTx?: any) {
    const tx = prismaTx || this.prisma;

    const sections = await tx.section.findMany({
      where: { courseId },
      include: { topics: true },
    });

    let totalDurationMinutes = 0;
    let totalLectures = 0;

    for (const section of sections) {
      for (const topic of section.topics) {
        totalDurationMinutes += Math.ceil(topic.durationSeconds / 60);
        totalLectures++;
      }
    }

    await tx.course.update({
      where: { id: courseId },
      data: {
        totalDurationMinutes,
        totalLectures,
        lastUpdated: new Date(),
      },
    });
  }
}