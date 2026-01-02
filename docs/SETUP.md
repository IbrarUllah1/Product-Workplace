# Setup Guide

Complete setup instructions for AI Audit Smart Workspace.

## Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.10+
- **Docker** and Docker Compose
- **Git**
- **OpenAI API Key** (for AI features)

## Initial Setup

### 1. Clone and Navigate

```bash
cd "c:\Users\TECH ZONE\OneDrive\Desktop\My Projects\AI  Audit Workspace\2nd V1.1"
```

### 2. Install Dependencies

```bash
# Install all dependencies for all services
npm run install:all
```

This will install:
- Root workspace dependencies
- Frontend dependencies (React, TypeScript, etc.)
- Backend dependencies (Express, Prisma, etc.)
- Python dependencies (FastAPI, OpenAI, etc.)

### 3. Environment Configuration

#### Backend (.env)
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
DATABASE_URL="postgresql://audit_user:audit_password@localhost:5432/ai_audit_db"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="7d"
PORT=3001
NODE_ENV=development
REDIS_URL="redis://localhost:6379"
```

#### Frontend (.env)
```bash
cd ../frontend
cp .env.example .env
```

Edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:3001
```

#### AI Service (.env)
```bash
cd ../ai-service
cp .env.example .env
```

Edit `ai-service/.env`:
```env
OPENAI_API_KEY=your-openai-api-key-here
BACKEND_URL=http://localhost:3001
PORT=8001
ENVIRONMENT=development
```

### 4. Start Database Services

```bash
# From root directory
npm run docker:up
```

This starts:
- PostgreSQL on port 5432
- Redis on port 6379

Verify containers are running:
```bash
docker ps
```

### 5. Run Database Migrations

```bash
# From root directory
npm run db:migrate
```

This creates all database tables using Prisma schema.

### 6. Start Development Servers

#### Option A: Start All Services Together
```bash
npm run dev
```

#### Option B: Start Services Individually

Terminal 1 - Frontend:
```bash
npm run dev:frontend
```

Terminal 2 - Backend:
```bash
npm run dev:backend
```

Terminal 3 - AI Service:
```bash
npm run dev:ai
```

## Accessing the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **AI Service**: http://localhost:8001
- **AI Service Docs**: http://localhost:8001/docs
- **Prisma Studio**: Run `npm run studio` from backend folder

## Verification

### 1. Check Backend Health
```bash
curl http://localhost:3001/health
```

### 2. Check AI Service Health
```bash
curl http://localhost:8001/health
```

### 3. Test Frontend
Open http://localhost:5173 in your browser

## Common Issues

### Port Already in Use

If ports are already in use, you can change them:
- Frontend: Edit `frontend/vite.config.ts` (port 5173)
- Backend: Edit `backend/.env` (PORT variable)
- AI Service: Edit `ai-service/.env` (PORT variable)

### Database Connection Issues

```bash
# Check if PostgreSQL is running
docker ps | grep postgres

# View PostgreSQL logs
docker logs ai-audit-postgres

# Restart PostgreSQL
docker-compose restart postgres
```

### Prisma Migration Issues

```bash
# Reset database (WARNING: deletes all data)
cd backend
npx prisma migrate reset

# Generate Prisma client
npx prisma generate
```

### Python Dependencies Issues

```bash
cd ai-service
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
```

## Next Steps

1. **Create First User**: Go to http://localhost:5173/register
2. **Explore API**: Visit http://localhost:8001/docs
3. **Review Code**: Check the project structure
4. **Read Documentation**: See `docs/` folder for more details

## Development Workflow

1. Start Docker services: `npm run docker:up`
2. Start dev servers: `npm run dev`
3. Make changes to code (hot reload enabled)
4. Test features
5. Stop Docker: `npm run docker:down` (when done)

## Production Build

```bash
# Build all services
npm run build

# Start production servers
cd backend && npm start
cd frontend && npm run preview
cd ai-service && python main.py
```

## Getting Help

- Check `docs/API.md` for API documentation
- Check `docs/WORKFLOW.md` for development workflow
- Review individual service READMEs
- Check error logs in terminal

---

**Setup complete! 🎉 Start building your AI-powered audit workspace!**
