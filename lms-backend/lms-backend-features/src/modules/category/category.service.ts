import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { CategoryRepository } from './category.repository';
import { CreateCategoryDto, UpdateCategoryDto } from './dto';

@Injectable()
export class CategoryService {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async create(createCategoryDto: CreateCategoryDto) {
    // Check if category with same name exists
    const existingByName = await this.categoryRepository.findByName(createCategoryDto.name);
    if (existingByName) {
      throw new ConflictException(`Category with name "${createCategoryDto.name}" already exists`);
    }

    // Check if category with same slug exists
    const existingBySlug = await this.categoryRepository.findBySlug(createCategoryDto.slug);
    if (existingBySlug) {
      throw new ConflictException(`Category with slug "${createCategoryDto.slug}" already exists`);
    }

    const category = await this.categoryRepository.create(createCategoryDto);

    return {
      success: true,
      message: 'Category created successfully',
      data: category,
    };
  }

  async findAll() {
    const categories = await this.categoryRepository.findAllWithCourseCount();

    const formattedCategories = categories.map((category) => ({
      id: category.id,
      name: category.name,
      slug: category.slug,
      description: category.description,
      courseCount: category._count.courses,
      createdAt: category.createdAt,
      updatedAt: category.updatedAt,
    }));

    return {
      success: true,
      message: 'Categories retrieved successfully',
      data: formattedCategories,
    };
  }

  async findById(id: string) {
    const category = await this.categoryRepository.findByIdWithCourses(id);

    if (!category) {
      throw new NotFoundException(`Category with ID "${id}" not found`);
    }

    return {
      success: true,
      message: 'Category retrieved successfully',
      data: category,
    };
  }

  async findBySlug(slug: string) {
    const category = await this.categoryRepository.findBySlugWithCourses(slug);

    if (!category) {
      throw new NotFoundException(`Category with slug "${slug}" not found`);
    }

    return {
      success: true,
      message: 'Category retrieved successfully',
      data: category,
    };
  }

  async update(id: string, updateCategoryDto: UpdateCategoryDto) {
    // Check if category exists
    const existing = await this.categoryRepository.findById(id);
    if (!existing) {
      throw new NotFoundException(`Category with ID "${id}" not found`);
    }

    // Check if updating name to one that already exists
    if (updateCategoryDto.name && updateCategoryDto.name !== existing.name) {
      const existingByName = await this.categoryRepository.findByName(updateCategoryDto.name);
      if (existingByName) {
        throw new ConflictException(
          `Category with name "${updateCategoryDto.name}" already exists`,
        );
      }
    }

    // Check if updating slug to one that already exists
    if (updateCategoryDto.slug && updateCategoryDto.slug !== existing.slug) {
      const existingBySlug = await this.categoryRepository.findBySlug(updateCategoryDto.slug);
      if (existingBySlug) {
        throw new ConflictException(
          `Category with slug "${updateCategoryDto.slug}" already exists`,
        );
      }
    }

    const category = await this.categoryRepository.update(id, updateCategoryDto);

    return {
      success: true,
      message: 'Category updated successfully',
      data: category,
    };
  }

  async delete(id: string) {
    // Check if category exists
    const existing = await this.categoryRepository.findByIdWithCourses(id);
    if (!existing) {
      throw new NotFoundException(`Category with ID "${id}" not found`);
    }

    // Check if category has courses
    const categoryWithCourses = existing as typeof existing & { courses?: any[] };
    if (categoryWithCourses.courses && categoryWithCourses.courses.length > 0) {
      throw new BadRequestException(
        `Cannot delete category "${existing.name}" because it has ${categoryWithCourses.courses.length} associated courses. Please reassign or delete the courses first.`,
      );
    }

    await this.categoryRepository.delete(id);

    return {
      success: true,
      message: 'Category deleted successfully',
      data: null,
    };
  }

  // Helper method to check if a category exists (used by other services)
  async exists(id: string): Promise<boolean> {
    return this.categoryRepository.existsById(id);
  }

  // Helper method to get category by ID without formatting (used by other services)
  async getCategoryById(id: string) {
    return this.categoryRepository.findById(id);
  }

  // Validate that a category exists and return it (used by CourseService)
  async validateCategoryExists(categoryId: string) {
    const category = await this.categoryRepository.findById(categoryId);
    if (!category) {
      throw new NotFoundException(`Category with ID "${categoryId}" not found`);
    }
    return category;
  }
}

