import { PrismaService } from '../../common/services/prisma.service';
import { NotFoundException } from '@nestjs/common';

/**
 * Validation utility functions for checking entity existence
 */

/**
 * Checks if a course exists
 * @param prisma - Prisma service instance
 * @param courseId - Course ID to check
 * @param throwError - Whether to throw error if not found (default: true)
 * @returns Course object if found, null if not found and throwError is false
 * @throws NotFoundException if course not found and throwError is true
 */
export async function validateCourseExists(
  prisma: PrismaService,
  courseId: string,
  throwError: boolean = true,
) {
  const course = await prisma.course.findUnique({
    where: { id: courseId },
  });

  if (!course && throwError) {
    throw new NotFoundException(`Course with ID ${courseId} not found`);
  }

  return course;
}

/**
 * Checks if a section exists
 * @param prisma - Prisma service instance
 * @param sectionId - Section ID to check
 * @param throwError - Whether to throw error if not found (default: true)
 * @returns Section object if found, null if not found and throwError is false
 * @throws NotFoundException if section not found and throwError is true
 */
export async function validateSectionExists(
  prisma: PrismaService,
  sectionId: string,
  throwError: boolean = true,
) {
  const section = await prisma.section.findUnique({
    where: { id: sectionId },
  });

  if (!section && throwError) {
    throw new NotFoundException(`Section with ID ${sectionId} not found`);
  }

  return section;
}

/**
 * Checks if a topic exists
 * @param prisma - Prisma service instance
 * @param topicId - Topic ID to check
 * @param throwError - Whether to throw error if not found (default: true)
 * @returns Topic object if found, null if not found and throwError is false
 * @throws NotFoundException if topic not found and throwError is true
 */
export async function validateTopicExists(
  prisma: PrismaService,
  topicId: string,
  throwError: boolean = true,
) {
  const topic = await prisma.topic.findUnique({
    where: { id: topicId },
  });

  if (!topic && throwError) {
    throw new NotFoundException(`Topic with ID ${topicId} not found`);
  }

  return topic;
}

/**
 * Checks if a user exists
 * @param prisma - Prisma service instance
 * @param userId - User ID to check
 * @param throwError - Whether to throw error if not found (default: true)
 * @returns User object if found, null if not found and throwError is false
 * @throws NotFoundException if user not found and throwError is true
 */
export async function validateUserExists(
  prisma: PrismaService,
  userId: string,
  throwError: boolean = true,
) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user && throwError) {
    throw new NotFoundException(`User with ID ${userId} not found`);
  }

  return user;
}

/**
 * Generic function to check if any entity exists
 * @param prisma - Prisma service instance
 * @param model - Prisma model name (e.g., 'course', 'section', 'topic', 'user')
 * @param id - Entity ID to check
 * @param throwError - Whether to throw error if not found (default: true)
 * @param entityName - Name of the entity for error message (optional)
 * @returns Entity object if found, null if not found and throwError is false
 * @throws NotFoundException if entity not found and throwError is true
 */
export async function validateEntityExists(
  prisma: PrismaService,
  model: string,
  id: string,
  throwError: boolean = true,
  entityName?: string,
) {
  const entity = await (prisma as any)[model].findUnique({
    where: { id },
  });

  if (!entity && throwError) {
    const name = entityName || model;
    throw new NotFoundException(`${name} with ID ${id} not found`);
  }

  return entity;
}
