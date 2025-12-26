export class ProfileResponseDto {
  id: string;
  name: string;
  description?: string;
  location?: string;
  email?: string;
  phone?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;

  constructor(profile: any) {
    this.id = profile.id;
    this.name = profile.name;
    this.description = profile.description;
    this.location = profile.location;
    this.email = profile.email;
    this.phone = profile.phone;
    this.isActive = profile.isActive;
    this.createdAt = profile.createdAt;
    this.updatedAt = profile.updatedAt;
  }
}

