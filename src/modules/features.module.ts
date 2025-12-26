import { Module } from '@nestjs/common';
import { ProfilesModule } from './profiles/profiles.module';
// Import other feature modules here as they are added
// import { UsersModule } from './users/users.module';
// import { ProductsModule } from './products/products.module';

@Module({
  imports: [
    ProfilesModule,
    // Add other feature modules here
  ],
  exports: [
    ProfilesModule,
    // Export other feature modules here if needed
  ],
})
export class FeaturesModule {}

