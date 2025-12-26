import { Profile } from '../../domain/entities/profile.entity';
import { ProfileResponseDto, CreateProfileDto } from '../dto/profile';

export class ProfileMapper {
  static toResponseDto(profile: Profile): ProfileResponseDto {
    return new ProfileResponseDto(profile);
  }

  static toEntity(dto: CreateProfileDto): Partial<Profile> {
    return {
      name: dto.name,
      description: dto.description,
      location: dto.location,
      email: dto.email,
      phone: dto.phone,
    };
  }

  static toResponseDtos(profiles: Profile[]): ProfileResponseDto[] {
    return profiles.map((profile) => this.toResponseDto(profile));
  }
}

