import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import type { IProfileRepository } from '../../../domain/repositories/profile.repository.interface';
import { UpdateProfileDto } from '../../dto/profile';
import { Profile } from '../../../domain/entities/profile.entity';

@Injectable()
export class UpdateProfileUseCase {
  constructor(
    @Inject('IProfileRepository')
    private readonly profileRepository: IProfileRepository,
  ) {}

  async execute(id: string, updateProfileDto: UpdateProfileDto): Promise<Profile> {
    const exists = await this.profileRepository.exists(id);
    if (!exists) {
      throw new NotFoundException(`Profile with ID ${id} not found`);
    }
    return this.profileRepository.update(id, updateProfileDto);
  }
}

