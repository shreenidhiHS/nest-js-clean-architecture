import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import type { IProfileRepository } from '../../../domain/repositories/profile.repository.interface';

@Injectable()
export class DeleteProfileUseCase {
  constructor(
    @Inject('IProfileRepository')
    private readonly profileRepository: IProfileRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const exists = await this.profileRepository.exists(id);
    if (!exists) {
      throw new NotFoundException(`Profile with ID ${id} not found`);
    }
    await this.profileRepository.delete(id);
  }
}

