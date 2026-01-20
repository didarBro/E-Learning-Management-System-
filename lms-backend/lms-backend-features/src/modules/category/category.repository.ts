import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/services/prisma.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto';

@Injectable()
export class CategoryRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateCategoryDto) {
    return this.prisma.category.create({
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
      },
    });
  }

  async findAll() {
    return this.prisma.category.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async findAllWithCourseCount() {
    return this.prisma.category.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: { courses: true },
        },
      },
    });
  }

  async findById(id: string) {
    return this.prisma.category.findUnique({
      where: { id },
    });
  }

  async findByIdWithCourses(id: string) {
    return this.prisma.category.findUnique({
      where: { id },
      include: {
        courses: {
          where: { status: 'PUBLISHED' },
          select: {
            id: true,
            title: true,
            thumbnailUrl: true,
            price: true,
            discountedPrice: true,
          },
        },
      },
    });
  }

  async findBySlug(slug: string) {
    return this.prisma.category.findUnique({
      where: { slug },
    });
  }

  async findBySlugWithCourses(slug: string) {
    return this.prisma.category.findUnique({
      where: { slug },
      include: {
        courses: {
          where: { status: 'PUBLISHED' },
          select: {
            id: true,
            title: true,
            thumbnailUrl: true,
            price: true,
            discountedPrice: true,
          },
        },
      },
    });
  }

  async findByName(name: string) {
    return this.prisma.category.findUnique({
      where: { name },
    });
  }

  async update(id: string, data: UpdateCategoryDto) {
    return this.prisma.category.update({
      where: { id },
      data: {
        ...(data.name && { name: data.name }),
        ...(data.slug && { slug: data.slug }),
        ...(data.description !== undefined && { description: data.description }),
      },
    });
  }

  async delete(id: string) {
    return this.prisma.category.delete({
      where: { id },
    });
  }

  async existsById(id: string): Promise<boolean> {
    const count = await this.prisma.category.count({
      where: { id },
    });
    return count > 0;
  }

  async existsBySlug(slug: string): Promise<boolean> {
    const count = await this.prisma.category.count({
      where: { slug },
    });
    return count > 0;
  }

  async existsByName(name: string): Promise<boolean> {
    const count = await this.prisma.category.count({
      where: { name },
    });
    return count > 0;
  }
}

