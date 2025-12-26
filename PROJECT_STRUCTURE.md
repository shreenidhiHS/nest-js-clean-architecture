# Project Structure

This document provides a comprehensive overview of the project structure following Clean Architecture principles.

## Directory Tree

```
src/
├── application/                    # Application Layer
│   ├── dto/                       # Data Transfer Objects
│   │   ├── create-profile.dto.ts
│   │   ├── update-profile.dto.ts
│   │   ├── profile-response.dto.ts
│   │   ├── pagination.dto.ts
│   │   └── index.ts
│   ├── mappers/                   # Entity-DTO Mappers
│   │   └── profile.mapper.ts
│   ├── services/                  # Application Services
│   │   └── profile.service.ts
│   └── use-cases/                 # Business Use Cases
│       └── profile/
│           ├── create-profile.use-case.ts
│           ├── get-profile.use-case.ts
│           ├── get-all-profiles.use-case.ts
│           ├── update-profile.use-case.ts
│           └── delete-profile.use-case.ts
│
├── config/                        # Configuration
│   ├── app.config.ts
│   ├── database.config.ts
│   └── config.module.ts
│
├── domain/                        # Domain Layer
│   ├── entities/                  # Domain Entities
│   │   ├── base.entity.ts
│   │   ├── profile.entity.ts
│   │   ├── user.entity.ts
│   │   └── index.ts
│   ├── repositories/              # Repository Interfaces
│   │   ├── profile.repository.interface.ts
│   │   └── index.ts
│   └── value-objects/             # Value Objects
│       ├── email.vo.ts
│       └── index.ts
│
├── infrastructure/                # Infrastructure Layer
│   ├── database/
│   │   ├── database.module.ts
│   │   ├── database.providers.ts
│   │   └── migrations/
│   ├── migrations/
│   ├── repositories/              # Repository Implementations
│   │   ├── profile.repository.ts
│   │   └── index.ts
│   └── seeds/
│
├── modules/                       # NestJS Feature Modules
│   └── profiles/
│       └── profiles.module.ts
│
├── presentation/                  # Presentation Layer
│   └── controllers/
│       └── profile.controller.ts
│
├── shared/                        # Shared Utilities
│   ├── constants/
│   │   └── constants.ts
│   ├── decorators/
│   │   ├── api-pagination-query.decorator.ts
│   │   ├── current-user.decorator.ts
│   │   ├── public.decorator.ts
│   │   ├── roles.decorator.ts
│   │   └── index.ts
│   ├── exceptions/
│   │   ├── http-exception.filter.ts
│   │   └── index.ts
│   ├── filters/
│   │   ├── validation-exception.filter.ts
│   │   └── index.ts
│   ├── guards/
│   │   └── auth.guard.ts
│   ├── interceptors/
│   │   ├── transform.interceptor.ts
│   │   └── index.ts
│   ├── interfaces/
│   │   ├── repository.interface.ts
│   │   └── index.ts
│   ├── middleware/
│   │   └── logger.middleware.ts
│   ├── pipes/
│   │   └── validation.pipe.ts
│   ├── types/
│   │   └── pagination.types.ts
│   └── utils/
│       ├── logger.util.ts
│       ├── pagination.util.ts
│       └── index.ts
│
├── app.module.ts                  # Root Module
└── main.ts                        # Application Entry Point
```

## Layer Responsibilities

### Domain Layer
- **Entities**: Core business models with no framework dependencies
- **Repository Interfaces**: Contracts for data access (dependency inversion)
- **Value Objects**: Immutable domain concepts

### Application Layer
- **Use Cases**: Single-purpose business operations
- **DTOs**: Data validation and transformation
- **Services**: Orchestrate use cases
- **Mappers**: Convert between entities and DTOs

### Infrastructure Layer
- **Repositories**: Implement domain repository interfaces
- **Database**: TypeORM configuration and connection pooling
- **Migrations**: Database schema versioning

### Presentation Layer
- **Controllers**: Handle HTTP requests/responses
- **Route definitions**: API endpoints

### Shared
- **Utilities**: Reusable code across layers
- **Decorators**: Custom NestJS decorators
- **Filters/Guards/Interceptors**: Cross-cutting concerns

## Database Connection Pool

PostgreSQL connection pooling is configured in `src/config/database.config.ts`:

- **poolSize**: Default 10 connections
- **max**: Maximum 20 connections
- **min**: Minimum 5 connections
- **idleTimeoutMillis**: 30 seconds
- **connectionTimeoutMillis**: 2 seconds

## Adding a New Feature

1. **Domain**:
   - Create entity in `domain/entities/`
   - Create repository interface in `domain/repositories/`

2. **Infrastructure**:
   - Implement repository in `infrastructure/repositories/`

3. **Application**:
   - Create DTOs in `application/dto/`
   - Create use cases in `application/use-cases/[feature]/`
   - Create service in `application/services/`

4. **Presentation**:
   - Create controller in `presentation/controllers/`

5. **Module**:
   - Create/update module in `modules/[feature]/`

## File Naming Conventions

- **Entities**: `*.entity.ts`
- **DTOs**: `*.dto.ts`
- **Use Cases**: `*.use-case.ts`
- **Repositories**: `*.repository.ts`
- **Interfaces**: `*.interface.ts`
- **Controllers**: `*.controller.ts`
- **Services**: `*.service.ts`
- **Modules**: `*.module.ts`

