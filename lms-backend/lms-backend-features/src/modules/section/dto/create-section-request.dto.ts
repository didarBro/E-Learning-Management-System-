import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber, Min, IsOptional, ValidateIf } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateSectionRequestDto {
  @ApiProperty({ example: 'Introduction to Web Development' })
  @IsNotEmpty({ message: 'Title is required' })
  @IsString()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  title: string;

  @ApiPropertyOptional({ 
    example: 'This section covers the basics of web development',
    description: 'Optional description for the section',
    required: false
  })
  @IsOptional()
  @IsString()
  @Transform(({ value }) => {
    if (value === undefined || value === null || value === '') {
      return undefined;
    }
    return typeof value === 'string' ? value.trim() : value;
  })
  description?: string;

  @ApiPropertyOptional({ 
    example: 1,
    description: 'Order index for the section. If not provided, it will be auto-generated based on the last section in the course.',
    required: false
  })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === undefined || value === null || value === '') {
      return undefined;
    }
    const num = typeof value === 'string' ? parseInt(value, 10) : Number(value);
    return isNaN(num) ? undefined : num;
  })
  @ValidateIf((o) => o.orderIndex !== undefined && o.orderIndex !== null)
  @IsNumber({}, { message: 'Order index must be a number' })
  @Min(0, { message: 'Order index must be at least 0' })
  orderIndex?: number;
}




















