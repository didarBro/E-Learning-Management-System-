import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User, UserRole } from '@prisma/client';
import {
  successResponse,
  hashPassword,
  comparePassword,
  generateTokenPair,
  verifyRefreshToken,
} from '../../lib/utils';
import { AuthRepository } from './auth.repository';
import { LoginDto, RefreshTokenDto, RegisterDto } from './dto';
import { UserEntity } from './entities/user.entity';

@Injectable()
export class AuthService {
  private readonly jwtSecret = process.env.JWT_SECRET ?? 'change-me';
  private readonly accessTokenExpiresIn = process.env.JWT_ACCESS_TOKEN_EXPIRY ?? '15m';
  private readonly refreshTokenExpiresIn = process.env.JWT_REFRESH_TOKEN_EXPIRY ?? '7d';

  constructor(
    private readonly authRepository: AuthRepository,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const existingUser = await this.authRepository.findByEmail(registerDto.email);
    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await hashPassword(registerDto.password);
    const user = await this.authRepository.create({
      email: registerDto.email,
      password: hashedPassword,
      firstName: registerDto.firstName,
      lastName: registerDto.lastName,
      role: registerDto.role ?? UserRole.STUDENT,
    });

    return successResponse('User registered successfully', this.mapUser(user));
  }

  async login(loginDto: LoginDto) {
    const user = await this.authRepository.findByEmail(loginDto.email);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await comparePassword(loginDto.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const tokens = await generateTokenPair(
      this.jwtService,
      user,
      this.jwtSecret,
      this.accessTokenExpiresIn,
      this.refreshTokenExpiresIn,
    );

    const hashedRefreshToken = await hashPassword(tokens.refreshToken);
    await this.authRepository.updateRefreshToken(
      user.id,
      hashedRefreshToken,
      tokens.refreshTokenExpiry,
    );
    const updatedUser = await this.authRepository.updateLastLogin(user.id);

    return successResponse('Login successful', {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: this.mapUser(updatedUser),
    });
  }

  async refreshToken(refreshTokenDto: RefreshTokenDto) {
    const { refreshToken } = refreshTokenDto;
    const payload = await verifyRefreshToken(this.jwtService, refreshToken, this.jwtSecret);

    const user = await this.authRepository.findById(payload.sub);
    if (!user || !user.refreshToken || !user.refreshTokenExpiry) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    if (user.refreshTokenExpiry.getTime() < Date.now()) {
      throw new UnauthorizedException('Refresh token expired');
    }

    const isRefreshTokenMatch = await comparePassword(refreshToken, user.refreshToken);
    if (!isRefreshTokenMatch) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const tokens = await generateTokenPair(
      this.jwtService,
      user,
      this.jwtSecret,
      this.accessTokenExpiresIn,
      this.refreshTokenExpiresIn,
    );
    const hashedRefreshToken = await hashPassword(tokens.refreshToken);

    await this.authRepository.updateRefreshToken(
      user.id,
      hashedRefreshToken,
      tokens.refreshTokenExpiry,
    );

    return successResponse('Token refreshed successfully', {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    });
  }

  async logout(refreshTokenDto: RefreshTokenDto) {
    const { refreshToken } = refreshTokenDto;
    const payload = await verifyRefreshToken(this.jwtService, refreshToken, this.jwtSecret);
    const user = await this.authRepository.findById(payload.sub);

    if (!user || !user.refreshToken) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const isRefreshTokenMatch = await comparePassword(refreshToken, user.refreshToken);
    if (!isRefreshTokenMatch) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    await this.authRepository.invalidateRefreshToken(user.id);

    return successResponse('Logout successful', null);
  }

  private mapUser(user: User): Partial<UserEntity> {
    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      createdAt: user.createdAt,
      lastLoginAt: user.lastLoginAt ?? null,
    };
  }
}
