import { Injectable, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Observable } from 'rxjs';
import { Request, Response } from 'express';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
    return super.canActivate(context);
  }

  handleRequest(err: any, user: any, info: any, context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse<Response>();

    if (err || !user || info) {
      // Check if it's an API request (JSON) or web request (HTML)
      const isApiRequest =
        request.headers.accept?.includes('application/json') ||
        request.headers['content-type']?.includes('application/json') ||
        request.path.startsWith('/api/');

      if (isApiRequest && !request.headers.accept?.includes('text/html')) {
        // Return JSON error for API requests (but allow HTML redirect if Accept header includes HTML)
        throw new UnauthorizedException({
          message: 'Authentication required. Please login to continue.',
          redirectUrl: process.env.LOGIN_URL || '/api/auth/login',
        });
      } else {
        // Redirect to login page for web requests
        const loginUrl = process.env.LOGIN_URL || '/api/auth/login';
        response.redirect(loginUrl);
        return null;
      }
    }

    return user;
  }
}
