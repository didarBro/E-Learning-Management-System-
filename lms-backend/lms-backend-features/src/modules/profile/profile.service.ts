import { Injectable, NotFoundException } from '@nestjs/common';
import { successResponse } from '../../common/utils/response.util';
import { ProfileRepository } from './profile.repository';
import { UpdateProfileDto } from './dto';

@Injectable()
export class ProfileService {
  constructor(private readonly profileRepository: ProfileRepository) {}

  async getProfile(userId: string) {
    const user = await this.profileRepository.findUserWithProfile(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const profileData = {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      phone: user.profile?.phone || null,
      bio: user.profile?.bio || null,
      avatarUrl: user.profile?.avatarUrl || null,
      dateOfBirth: user.profile?.dateOfBirth
        ? user.profile.dateOfBirth.toISOString().split('T')[0]
        : null,
      address: user.profile?.address
        ? (user.profile.address as {
            street?: string;
            city?: string;
            state?: string;
            zipCode?: string;
            country?: string;
          })
        : null,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    };

    return successResponse('Profile retrieved successfully', profileData);
  }

  async updateProfile(userId: string, updateProfileDto: UpdateProfileDto) {
    const user = await this.profileRepository.findUserWithProfile(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Update user fields (firstName, lastName)
    const userUpdateData: any = {};
    if (updateProfileDto.firstName !== undefined) {
      userUpdateData.firstName = updateProfileDto.firstName;
    }
    if (updateProfileDto.lastName !== undefined) {
      userUpdateData.lastName = updateProfileDto.lastName;
    }

    if (Object.keys(userUpdateData).length > 0) {
      await this.profileRepository.updateUser(userId, userUpdateData);
    }

    // Update profile fields
    const profileUpdateData: any = {};
    if (updateProfileDto.phone !== undefined) {
      profileUpdateData.phone = updateProfileDto.phone;
    }
    if (updateProfileDto.bio !== undefined) {
      profileUpdateData.bio = updateProfileDto.bio;
    }
    if (updateProfileDto.avatarUrl !== undefined) {
      profileUpdateData.avatarUrl = updateProfileDto.avatarUrl;
    }
    if (updateProfileDto.dateOfBirth !== undefined) {
      profileUpdateData.dateOfBirth = new Date(updateProfileDto.dateOfBirth);
    }
    if (updateProfileDto.address !== undefined) {
      profileUpdateData.address = updateProfileDto.address;
    }

    if (Object.keys(profileUpdateData).length > 0) {
      await this.profileRepository.updateProfile(userId, profileUpdateData);
    }

    // Fetch updated user with profile
    const updatedUser = await this.profileRepository.findUserWithProfile(userId);

    const profileData = {
      id: updatedUser.id,
      email: updatedUser.email,
      firstName: updatedUser.firstName,
      lastName: updatedUser.lastName,
      role: updatedUser.role,
      phone: updatedUser.profile?.phone || null,
      bio: updatedUser.profile?.bio || null,
      avatarUrl: updatedUser.profile?.avatarUrl || null,
      dateOfBirth: updatedUser.profile?.dateOfBirth
        ? updatedUser.profile.dateOfBirth.toISOString().split('T')[0]
        : null,
      address: updatedUser.profile?.address
        ? (updatedUser.profile.address as {
            street?: string;
            city?: string;
            state?: string;
            zipCode?: string;
            country?: string;
          })
        : null,
      updatedAt: updatedUser.updatedAt.toISOString(),
    };

    return successResponse('Profile updated successfully', profileData);
  }
}

