import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  HttpCode,
  HttpStatus,
  UseInterceptors,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiConsumes,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { SectionService } from './section.service';
import { CreateSectionRequestDto } from './dto/create-section-request.dto';
import { CreateSectionDto, UpdateSectionDto } from './dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Sections')
@Controller()
export class SectionController {
  constructor(private readonly sectionService: SectionService) {}

  @Get('courses/:courseId/sections')
  @ApiOperation({ summary: 'Get all sections for a course' })
  @ApiParam({ name: 'courseId', description: 'Course ID' })
  @ApiResponse({ status: 200, description: 'Sections retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  async findByCourseId(@Param('courseId') courseId: string) {
    return this.sectionService.findByCourseId(courseId);
  }

  @Post('courses/:courseId/sections')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @HttpCode(HttpStatus.CREATED)
  @ApiConsumes('multipart/form-data', 'application/json')
  @UseInterceptors(FileFieldsInterceptor([])) // Empty array - no files, but enables form-data parsing
  @ApiOperation({ summary: 'Create a new section in a course (requires authentication)' })
  @ApiParam({ name: 'courseId', description: 'Course ID' })
  @ApiResponse({ status: 201, description: 'Section created successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized - Authentication required' })
  @ApiResponse({ status: 404, description: 'Course not found' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  async create(
    @Param('courseId') courseId: string,
    @Body() createSectionDto: CreateSectionRequestDto,
  ) {
    // Ensure courseId is added to the DTO
    // Form-data values are automatically transformed by class-transformer
    const dto: CreateSectionDto = {
      title: createSectionDto.title,
      courseId,
      ...(createSectionDto.description !== undefined && { description: createSectionDto.description }),
      ...(createSectionDto.orderIndex !== undefined && { orderIndex: createSectionDto.orderIndex }),
    };
    return this.sectionService.create(dto);
  }

  @Put('sections/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Update a section (requires authentication)' })
  @ApiParam({ name: 'id', description: 'Section ID' })
  @ApiResponse({ status: 200, description: 'Section updated successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized - Authentication required' })
  @ApiResponse({ status: 404, description: 'Section not found' })
  async update(
    @Param('id') id: string,
    @Body() updateSectionDto: UpdateSectionDto,
  ) {
    return this.sectionService.update(id, updateSectionDto);
  }

  @Delete('sections/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a section (requires authentication)' })
  @ApiParam({ name: 'id', description: 'Section ID' })
  @ApiResponse({ status: 200, description: 'Section deleted successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized - Authentication required' })
  @ApiResponse({ status: 404, description: 'Section not found' })
  async delete(@Param('id') id: string) {
    return this.sectionService.delete(id);
  }
}

