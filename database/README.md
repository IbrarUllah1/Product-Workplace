# Database Setup

PostgreSQL database for AI Audit Workspace.

## Schema Overview

The database schema is defined using Prisma ORM and includes:

### Core Tables

1. **Users** - User accounts and authentication
2. **Projects** - Audit projects
3. **ProjectMembers** - Project team assignments
4. **Documents** - Uploaded audit documents
5. **Tasks** - Project tasks and assignments
6. **Comments** - Comments on documents and tasks
7. **AuditTrails** - Activity tracking and audit logs

## Local Development

### Using Docker (Recommended)

```bash
# Start PostgreSQL container
docker-compose up -d postgres

# Container will be available at:
# Host: localhost
# Port: 5432
# Database: ai_audit_db
# User: audit_user
# Password: audit_password
```

### Manual Setup

If you prefer to install PostgreSQL locally:

1. Install PostgreSQL 15+
2. Create database:
```sql
CREATE DATABASE ai_audit_db;
CREATE USER audit_user WITH PASSWORD 'audit_password';
GRANT ALL PRIVILEGES ON DATABASE ai_audit_db TO audit_user;
```

## Running Migrations

```bash
# From backend directory
cd backend
npm run migrate

# Or from root
npm run db:migrate
```

## Database Management

### Prisma Studio

Visual database browser:
```bash
cd backend
npm run studio
```

Access at: http://localhost:5555

### Connection String

```
DATABASE_URL="postgresql://audit_user:audit_password@localhost:5432/ai_audit_db"
```

## Backup and Restore

### Backup
```bash
docker exec ai-audit-postgres pg_dump -U audit_user ai_audit_db > backup.sql
```

### Restore
```bash
docker exec -i ai-audit-postgres psql -U audit_user ai_audit_db < backup.sql
```
