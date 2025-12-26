# Database Migrations

This directory contains database migration files.

## Running Migrations

```bash
# Generate a new migration
npm run typeorm migration:generate -- -n MigrationName

# Run migrations
npm run typeorm migration:run

# Revert last migration
npm run typeorm migration:revert
```

