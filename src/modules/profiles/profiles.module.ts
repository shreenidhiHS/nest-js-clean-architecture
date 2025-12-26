import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Profile } from '../../domain/entities/profile.entity';
import { ProfileRepository } from '../../infrastructure/repositories/profile.repository';
import { ProfileService } from '../../application/services/profile.service';
import { ProfileController } from '../../presentation/controllers/profile.controller';
import { CreateProfileUseCase } from '../../application/use-cases/profile/create-profile.use-case';
import { GetProfileUseCase } from '../../application/use-cases/profile/get-profile.use-case';
import { GetAllProfilesUseCase } from '../../application/use-cases/profile/get-all-profiles.use-case';
import { UpdateProfileUseCase } from '../../application/use-cases/profile/update-profile.use-case';
import { DeleteProfileUseCase } from '../../application/use-cases/profile/delete-profile.use-case';
import type { IProfileRepository } from '../../domain/repositories/profile.repository.interface';

@Module({
  imports: [TypeOrmModule.forFeature([Profile])],
  controllers: [ProfileController],
  providers: [
    ProfileRepository,
    {
      provide: 'IProfileRepository',
      useClass: ProfileRepository,
    },
    CreateProfileUseCase,
    GetProfileUseCase,
    GetAllProfilesUseCase,
    UpdateProfileUseCase,
    DeleteProfileUseCase,
    ProfileService,
  ],
  exports: [ProfileService, ProfileRepository, 'IProfileRepository'],
})
export class ProfilesModule {}
