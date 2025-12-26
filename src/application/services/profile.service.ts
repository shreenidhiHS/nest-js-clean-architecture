import { Injectable } from '@nestjs/common';
import { CreateProfileUseCase } from '../use-cases/profile/create-profile.use-case';
import { GetProfileUseCase } from '../use-cases/profile/get-profile.use-case';
import { GetAllProfilesUseCase } from '../use-cases/profile/get-all-profiles.use-case';
import { UpdateProfileUseCase } from '../use-cases/profile/update-profile.use-case';
import { DeleteProfileUseCase } from '../use-cases/profile/delete-profile.use-case';
import { CreateProfileDto, UpdateProfileDto, ProfileResponseDto } from '../dto/profile';
import { Profile } from '../../domain/entities/profile.entity';

@Injectable()
export class ProfileService {
  constructor(
    private readonly createProfileUseCase: CreateProfileUseCase,
    private readonly getProfileUseCase: GetProfileUseCase,
    private readonly getAllProfilesUseCase: GetAllProfilesUseCase,
    private readonly updateProfileUseCase: UpdateProfileUseCase,
    private readonly deleteProfileUseCase: DeleteProfileUseCase,
  ) {}

  async create(createProfileDto: CreateProfileDto): Promise<ProfileResponseDto> {
    const profile = await this.createProfileUseCase.execute(createProfileDto);
    return new ProfileResponseDto(profile);
  }

  async findAll(location?: string): Promise<ProfileResponseDto[]> {
    const profiles = await this.getAllProfilesUseCase.execute(location);
    return profiles.map((profile) => new ProfileResponseDto(profile));
  }

  async findOne(id: string): Promise<ProfileResponseDto> {
    const profile = await this.getProfileUseCase.execute(id);
    return new ProfileResponseDto(profile);
  }

  async update(id: string, updateProfileDto: UpdateProfileDto): Promise<ProfileResponseDto> {
    const profile = await this.updateProfileUseCase.execute(id, updateProfileDto);
    return new ProfileResponseDto(profile);
  }

  async remove(id: string): Promise<void> {
    await this.deleteProfileUseCase.execute(id);
  }
}

