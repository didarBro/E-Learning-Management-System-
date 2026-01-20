import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Health')
@Controller()
export class AppController {
  @Get()
  @ApiOperation({ summary: 'Health check' })
  getHello() {
    return {
      success: true,
      message: 'Course Management API is running',
      version: '1.0.0',
    };
  }
}




















