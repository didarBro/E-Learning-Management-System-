import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { errorResponse } from '../../lib/utils';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let error: any = null;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'object') {
        const res = exceptionResponse as any;
        message = res.message || exception.message;
        error = res.error || null;
      } else {
        message = exceptionResponse as string;
      }
    } else {
      this.logger.error(`Unexpected error: ${exception.message}`, exception.stack);
      message = exception.message || message;
      error = process.env.NODE_ENV === 'development' ? exception.stack : null;
    }

    const errorResponseData = errorResponse(message, error);

    response.status(status).json({
      ...errorResponseData,
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}
