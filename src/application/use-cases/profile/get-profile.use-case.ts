import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import type { IProfileRepository } from '../../../domain/repositories/profile.repository.interface';
import { Profile } from '../../../domain/entities/profile.entity';

@Injectable()
export class GetProfileUseCase {
  constructor(
    @Inject('IProfileRepository')
    private readonly profileRepository: IProfileRepository,
  ) {}

  async execute(id: string): Promise<Profile> {
    const profile = await this.profileRepository.findById(id);
    if (!profile) {
      throw new NotFoundException(`Profile with ID ${id} not found`);
    }
    return profile;
  }
}

