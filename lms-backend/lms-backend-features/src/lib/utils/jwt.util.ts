import { JwtService } from '@nestjs/jwt';
import { UnauthorizedException } from '@nestjs/common';
import { calculateExpiryDate } from './date.util';

/**
 * JWT utility functions for token generation and verification
 */

export interface TokenPayload {
  sub: string;
  email: string;
  role: string;
  type: 'access' | 'refresh';
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  refreshTokenExpiry: Date;
}

/**
 * Generates a JWT token pair (access and refresh tokens)
 * @param jwtService - NestJS JWT service instance
 * @param user - User object with id, email, and role
 * @param secret - JWT secret key
 * @param accessTokenExpiresIn - Access token expiry duration (e.g., '15m')
 * @param refreshTokenExpiresIn - Refresh token expiry duration (e.g., '7d')
 * @returns Token pair with access token, refresh token, and expiry date
 */
export async function generateTokenPair(
  jwtService: JwtService,
  user: { id: string; email: string; role: string },
  secret: string,
  accessTokenExpiresIn: string = '15m',
  refreshTokenExpiresIn: string = '7d',
): Promise<TokenPair> {
  const accessPayload: TokenPayload = {
    sub: user.id,
    email: user.email,
    role: user.role,
    type: 'access',
  };

  const accessToken = await jwtService.signAsync(accessPayload, {
    secret,
    expiresIn: accessTokenExpiresIn,
  });

  const refreshPayload: TokenPayload = {
    sub: user.id,
    email: user.email,
    role: user.role,
    type: 'refresh',
  };

  const refreshToken = await jwtService.signAsync(refreshPayload, {
    secret,
    expiresIn: refreshTokenExpiresIn,
  });

  const refreshTokenExpiry = calculateExpiryDate(refreshTokenExpiresIn);

  return {
    accessToken,
    refreshToken,
    refreshTokenExpiry,
  };
}

/**
 * Verifies a refresh token
 * @param jwtService - NestJS JWT service instance
 * @param refreshToken - Refresh token to verify
 * @param secret - JWT secret key
 * @returns Decoded token payload
 * @throws UnauthorizedException if token is invalid or not a refresh token
 */
export async function verifyRefreshToken(
  jwtService: JwtService,
  refreshToken: string,
  secret: string,
): Promise<TokenPayload> {
  try {
    const payload = await jwtService.verifyAsync<TokenPayload>(refreshToken, {
      secret,
    });

    if (payload.type !== 'refresh') {
      throw new UnauthorizedException('Invalid token type');
    }

    return payload;
  } catch (error) {
    if (error instanceof UnauthorizedException) {
      throw error;
    }
    throw new UnauthorizedException('Invalid refresh token');
  }
}
