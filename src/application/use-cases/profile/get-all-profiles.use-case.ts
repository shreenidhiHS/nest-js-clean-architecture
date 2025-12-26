import { Injectable, Inject } from '@nestjs/common';
import type { IProfileRepository } from '../../../domain/repositories/profile.repository.interface';
import { Profile } from '../../../domain/entities/profile.entity';

@Injectable()
export class GetAllProfilesUseCase {
  constructor(
    @Inject('IProfileRepository')
    private readonly profileRepository: IProfileRepository,
  ) {}

  async execute(location?: string): Promise<Profile[]> {
    if (location) {
      return this.profileRepository.findByLocation(location);
    }
    return this.profileRepository.findAll();
  }
}

