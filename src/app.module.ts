import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from './config/config.module';
import { DatabaseModule } from './infrastructure/database/database.module';
import { FeaturesModule } from './modules/features.module';
import { LoggerMiddleware } from './shared/middleware/logger.middleware';

@Module({
  imports: [ConfigModule, DatabaseModule, FeaturesModule],
  controllers: [],
  providers: [],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes('*'); // Apply to all routes
    // Or specific routes: .forRoutes('profiles', 'users')
    // Or specific controllers: .forRoutes(ProfileController)
  }
}
