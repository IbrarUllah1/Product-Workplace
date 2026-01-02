# Development Workflow

Guidelines and best practices for developing AI Audit Workspace.

## Daily Development Routine

### 1. Start Your Day

```bash
# Pull latest changes (if working in a team)
git pull origin main

# Start Docker services
npm run docker:up

# Start development servers
npm run dev
```

### 2. Development Cycle

1. **Pick a Feature/Task**
   - Check project board or issues
   - Update status to "In Progress"

2. **Create a Branch** (if using Git)
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make Changes**
   - Edit code in your preferred editor
   - Hot reload is enabled for all services
   - Test as you go

4. **Test Your Changes**
   - Manual testing in browser
   - API testing with Postman/Insomnia or `/docs`
   - Check console for errors

5. **Commit Changes**
   ```bash
   git add .
   git commit -m "feat: add feature description"
   ```

### 3. End Your Day

```bash
# Stop Docker services (optional)
npm run docker:down

# Push your changes
git push origin feature/your-feature-name
```

## Code Organization

### Frontend Structure
```
frontend/src/
├── api/              # API client functions
├── components/       # Reusable UI components
├── contexts/         # React contexts (auth, etc.)
├── pages/           # Page components
├── utils/           # Helper functions
└── types/           # TypeScript types
```

### Backend Structure
```
backend/src/
├── controllers/     # Request handlers
├── middleware/      # Express middleware
├── routes/          # API routes
├── utils/           # Helper functions
└── types/           # TypeScript types
```

## Coding Standards

### TypeScript/JavaScript

```typescript
// Use meaningful names
const getUserProjects = async (userId: string) => { ... }

// Add JSDoc comments
/**
 * Fetch user projects from the database
 * @param userId - The user's unique identifier
 * @returns Promise with array of projects
 */

// Use async/await
const data = await fetchData();

// Handle errors properly
try {
  const result = await operation();
} catch (error) {
  console.error('Operation failed:', error);
  throw new Error('User-friendly message');
}
```

### Python

```python
# Follow PEP 8 style guide
# Use type hints
def analyze_document(document_text: str) -> dict:
    """Analyze a document and return insights."""
    pass

# Use descriptive variable names
risk_score = calculate_risk(document)
```

## Git Workflow

### Commit Messages

Follow conventional commits:
```
feat: add new feature
fix: bug fix
docs: documentation changes
style: formatting changes
refactor: code refactoring
test: adding tests
chore: maintenance tasks
```

### Branch Naming
```
feature/feature-name
bugfix/bug-description
hotfix/urgent-fix
```

## Testing Guidelines

### Frontend Testing
```bash
# Run tests (when implemented)
cd frontend
npm test
```

### Backend Testing
```bash
# Test API endpoints
curl http://localhost:3001/health

# Use Prisma Studio to check database
npm run studio
```

### AI Service Testing
```bash
# Interactive API docs
# Visit http://localhost:8001/docs
# Test endpoints directly in browser
```

## Database Changes

### Creating Migrations

1. **Update Prisma Schema**
   ```prisma
   // backend/prisma/schema.prisma
   model NewModel {
     id String @id @default(uuid())
     // ... fields
   }
   ```

2. **Create Migration**
   ```bash
   cd backend
   npx prisma migrate dev --name add_new_model
   ```

3. **Verify Migration**
   ```bash
   npx prisma studio
   ```

## Adding New Features

### Frontend Feature
1. Create component in `frontend/src/components/`
2. Add API function in `frontend/src/api/`
3. Create page if needed in `frontend/src/pages/`
4. Update routing in `App.tsx`

### Backend Feature
1. Update Prisma schema if needed
2. Create controller in `backend/src/controllers/`
3. Add routes in `backend/src/routes/`
4. Update middleware if needed
5. Test with Postman/curl

### AI Feature
1. Add endpoint in `ai-service/main.py`
2. Test with FastAPI docs
3. Integrate with backend

## Debugging Tips

### Frontend Debugging
- Use React DevTools
- Check browser console
- Use `console.log()` strategically
- Check Network tab for API calls

### Backend Debugging
- Check terminal logs
- Use Prisma Studio for database
- Test endpoints with curl/Postman
- Add logging: `console.log()`

### Database Debugging
```bash
# Check PostgreSQL logs
docker logs ai-audit-postgres

# Connect to database
docker exec -it ai-audit-postgres psql -U audit_user -d ai_audit_db

# Common queries
\dt                    # List tables
\d users              # Describe table
SELECT * FROM users;  # Query data
```

## Performance Tips

1. **Database Queries**
   - Use Prisma's `select` to fetch only needed fields
   - Use `include` carefully to avoid N+1 queries
   - Add database indexes for frequently queried fields

2. **API Calls**
   - Implement caching with Redis
   - Use pagination for large datasets
   - Batch related requests

3. **Frontend**
   - Use React.memo for expensive components
   - Lazy load routes and components
   - Optimize images and assets

## Environment Management

### Development
```env
NODE_ENV=development
# Detailed logging
# Hot reload enabled
```

### Production
```env
NODE_ENV=production
# Minimal logging
# Optimized builds
```

## Common Tasks

### Reset Database
```bash
cd backend
npx prisma migrate reset
```

### Clear Redis Cache
```bash
docker exec ai-audit-redis redis-cli FLUSHALL
```

### Rebuild Node Modules
```bash
rm -rf node_modules package-lock.json
npm install
```

### Update Dependencies
```bash
npm update
cd frontend && npm update
cd ../backend && npm update
```

## Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Prisma Documentation](https://www.prisma.io/docs)
- [FastAPI Documentation](https://fastapi.tiangolo.com)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

**Happy coding! 🚀**
