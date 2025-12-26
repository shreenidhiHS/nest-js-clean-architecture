# Quick Start Guide

## Prerequisites

- Node.js 18+ installed
- PostgreSQL 12+ installed and running
- npm or yarn package manager

## Setup Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` with your database credentials:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=nest_db
```

### 3. Create Database

Connect to PostgreSQL and create the database:

```sql
CREATE DATABASE nest_db;
```

### 4. Run the Application

```bash
# Development mode (with hot reload)
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The application will:
- Automatically create database tables (in development)
- Start on `http://localhost:3000/api`
- Use connection pooling for PostgreSQL

## API Endpoints

### Profiles

- `GET /api/profiles` - Get all profiles
- `GET /api/profiles?location=city` - Get profiles by location
- `GET /api/profiles/:id` - Get profile by ID
- `POST /api/profiles` - Create new profile
- `PATCH /api/profiles/:id` - Update profile
- `DELETE /api/profiles/:id` - Delete profile

### Example Request

```bash
# Create a profile
curl -X POST http://localhost:3000/api/profiles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "description": "Software Developer",
    "location": "New York",
    "email": "john@example.com"
  }'

# Get all profiles
curl http://localhost:3000/api/profiles

# Get profile by ID
curl http://localhost:3000/api/profiles/{id}
```

## Project Structure Overview

- **Domain**: Business entities and repository interfaces
- **Application**: Use cases, DTOs, and services
- **Infrastructure**: Database implementations
- **Presentation**: Controllers and HTTP handling
- **Shared**: Common utilities and helpers

For detailed architecture, see [ARCHITECTURE.md](./ARCHITECTURE.md).

## Development

### Running Tests

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

### Code Formatting

```bash
npm run format
npm run lint
```

## Database Migrations

TypeORM will automatically synchronize schema in development mode. For production, use migrations:

```bash
# Generate migration
npm run typeorm migration:generate -- -n MigrationName

# Run migrations
npm run typeorm migration:run

# Revert migration
npm run typeorm migration:revert
```

## Troubleshooting

### Database Connection Issues

1. Verify PostgreSQL is running:
   ```bash
   psql -U postgres
   ```

2. Check database credentials in `.env`

3. Ensure database exists:
   ```sql
   \l  -- List databases
   ```

### Port Already in Use

Change the port in `.env`:
```env
PORT=3001
```

### TypeORM Synchronize Warning

In production, set `NODE_ENV=production` to disable auto-sync. Use migrations instead.

