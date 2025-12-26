# Clean Architecture - NestJS Project

This project follows Clean Architecture principles with a clear separation of concerns across multiple layers.

## Project Structure

```
src/
├── domain/                    # Domain Layer (Business Logic)
│   ├── entities/             # Domain entities/models
│   │   ├── base.entity.ts
│   │   ├── profile.entity.ts
│   │   └── user.entity.ts
│   ├── repositories/         # Repository interfaces (contracts)
│   │   └── profile.repository.interface.ts
│   └── value-objects/        # Value objects
│       └── email.vo.ts
│
├── application/              # Application Layer (Use Cases)
│   ├── dto/                  # Data Transfer Objects
│   │   ├── create-profile.dto.ts
│   │   ├── update-profile.dto.ts
│   │   ├── profile-response.dto.ts
│   │   └── pagination.dto.ts
│   ├── use-cases/            # Business use cases
│   │   └── profile/
│   │       ├── create-profile.use-case.ts
│   │       ├── get-profile.use-case.ts
│   │       ├── get-all-profiles.use-case.ts
│   │       ├── update-profile.use-case.ts
│   │       └── delete-profile.use-case.ts
│   ├── services/             # Application services
│   │   └── profile.service.ts
│   └── mappers/              # Entity-DTO mappers
│       └── profile.mapper.ts
│
├── infrastructure/           # Infrastructure Layer (External Concerns)
│   ├── database/             # Database configuration
│   │   ├── database.module.ts
│   │   └── migrations/
│   ├── repositories/         # Repository implementations
│   │   └── profile.repository.ts
│   ├── migrations/           # Database migrations
│   └── seeds/                # Database seeds
│
├── presentation/             # Presentation Layer (API/Controllers)
│   └── controllers/
│       └── profile.controller.ts
│
├── shared/                   # Shared utilities
│   ├── constants/            # Application constants
│   ├── decorators/           # Custom decorators
│   ├── exceptions/           # Exception filters
│   ├── filters/              # Additional filters
│   ├── guards/               # Authentication/Authorization guards
│   ├── interceptors/         # Response interceptors
│   ├── middleware/           # HTTP middleware
│   ├── pipes/                # Validation pipes
│   ├── types/                # TypeScript types
│   └── utils/                # Utility functions
│
├── config/                   # Configuration
│   ├── config.module.ts
│   ├── app.config.ts
│   └── database.config.ts
│
└── modules/                  # NestJS modules (Feature modules)
    └── profiles/
        └── profiles.module.ts
```

## Architecture Layers

### 1. Domain Layer
- **Purpose**: Contains business logic and core domain models
- **Contains**:
  - Entities (domain models)
  - Repository interfaces (contracts)
  - Value objects
- **Rules**: No dependencies on other layers

### 2. Application Layer
- **Purpose**: Contains use cases and application-specific logic
- **Contains**:
  - Use cases (business operations)
  - DTOs (data transfer objects)
  - Application services
  - Mappers
- **Rules**: Depends only on Domain layer

### 3. Infrastructure Layer
- **Purpose**: Implements external concerns (database, APIs, etc.)
- **Contains**:
  - Repository implementations
  - Database configuration
  - External service integrations
- **Rules**: Implements interfaces from Domain layer

### 4. Presentation Layer
- **Purpose**: Handles HTTP requests/responses
- **Contains**:
  - Controllers
  - Request/Response handling
- **Rules**: Depends on Application layer

## Database Configuration

The project uses TypeORM with PostgreSQL. Connection pooling is configured in `src/config/database.config.ts`.

### Environment Variables

Create a `.env` file based on `.env.example`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=nest_db
DB_POOL_SIZE=10
DB_POOL_MAX=20
DB_POOL_MIN=5
```

## Key Features

1. **Dependency Injection**: Uses NestJS DI container
2. **Repository Pattern**: Abstracts data access
3. **Use Case Pattern**: Encapsulates business logic
4. **DTOs**: Validates and transforms data
5. **Exception Handling**: Global exception filters
6. **Validation**: Class-validator for DTOs
7. **Connection Pooling**: Configured PostgreSQL pool

## Adding New Features

1. **Create Entity** in `domain/entities/`
2. **Create Repository Interface** in `domain/repositories/`
3. **Implement Repository** in `infrastructure/repositories/`
4. **Create DTOs** in `application/dto/`
5. **Create Use Cases** in `application/use-cases/`
6. **Create Service** in `application/services/`
7. **Create Controller** in `presentation/controllers/`
8. **Create Module** in `modules/`

## Best Practices

- Keep domain entities pure (no framework dependencies)
- Use interfaces for repositories (dependency inversion)
- Validate all inputs using DTOs
- Handle errors with proper exception filters
- Use use cases for business logic
- Keep controllers thin (delegate to services)

