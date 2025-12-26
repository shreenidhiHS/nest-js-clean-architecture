import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { Profile } from '../../domain/entities/profile.entity';
import { IProfileRepository } from '../../domain/repositories/profile.repository.interface';

@Injectable()
export class ProfileRepository implements IProfileRepository {
  constructor(
    @InjectRepository(Profile)
    private readonly repository: Repository<Profile>,
  ) {}

  async findAll(): Promise<Profile[]> {
    return this.repository.find({
      where: { deletedAt: IsNull() },
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string): Promise<Profile | null> {
    return this.repository.findOne({
      where: { id, deletedAt: IsNull() },
    });
  }

  async findByLocation(location: string): Promise<Profile[]> {
    return this.repository.find({
      where: { location, deletedAt: IsNull() },
      order: { createdAt: 'DESC' },
    });
  }

  async create(profile: Partial<Profile>): Promise<Profile> {
    const newProfile = this.repository.create(profile);
    return this.repository.save(newProfile);
  }

  async update(id: string, profile: Partial<Profile>): Promise<Profile> {
    await this.repository.update(id, profile);
    const updated = await this.findById(id);
    if (!updated) {
      throw new Error(`Profile with id ${id} not found`);
    }
    return updated;
  }

  async delete(id: string): Promise<void> {
    await this.repository.softDelete(id);
  }

  async exists(id: string): Promise<boolean> {
    const count = await this.repository.count({
      where: { id, deletedAt: IsNull() },
    });
    return count > 0;
  }
}

