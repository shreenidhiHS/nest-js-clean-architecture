import { Profile } from '../entities/profile.entity';

export interface IProfileRepository {
  findAll(): Promise<Profile[]>;
  findById(id: string): Promise<Profile | null>;
  findByLocation(location: string): Promise<Profile[]>;
  create(profile: Partial<Profile>): Promise<Profile>;
  update(id: string, profile: Partial<Profile>): Promise<Profile>;
  delete(id: string): Promise<void>;
  exists(id: string): Promise<boolean>;
}

