import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, Min, IsOptional } from 'class-validator';

export class UpdateSectionDto {
  @ApiProperty({ example: 'Introduction to Web Development', required: false })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsNumber()
  @Min(1, { message: 'Order index must be at least 1' })
  orderIndex?: number;
}




















