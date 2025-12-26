import { Injectable, Inject } from '@nestjs/common';
import type { IProfileRepository } from '../../../domain/repositories/profile.repository.interface';
import { CreateProfileDto } from '../../dto/profile';
import { Profile } from '../../../domain/entities/profile.entity';

@Injectable()
export class CreateProfileUseCase {
  constructor(
    @Inject('IProfileRepository')
    private readonly profileRepository: IProfileRepository,
  ) {}

  async execute(createProfileDto: CreateProfileDto): Promise<Profile> {
    // Add business logic here if needed (e.g., check for duplicates)
    return this.profileRepository.create(createProfileDto);
  }
}

