import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
  UsePipes,
  ValidationPipe,
  UseGuards,
} from '@nestjs/common';
import { ProfileService } from '../../application/services/profile.service';
import { CreateProfileDto, UpdateProfileDto, ProfileResponseDto } from '../../application/dto/profile';
import { AuthGuard } from '../../shared/guards/auth.guard';

@Controller('profiles')
@UseGuards(AuthGuard)
@UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createProfileDto: CreateProfileDto): Promise<ProfileResponseDto> {
    return this.profileService.create(createProfileDto);
  }

  @Get()
  async findAll(@Query('location') location?: string): Promise<ProfileResponseDto[]> {
    return this.profileService.findAll(location);
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<ProfileResponseDto> {
    return this.profileService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateProfileDto: UpdateProfileDto,
  ): Promise<ProfileResponseDto> {
    return this.profileService.update(id, updateProfileDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    return this.profileService.remove(id);
  }
}

