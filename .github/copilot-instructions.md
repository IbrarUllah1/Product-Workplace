# AI Audit Smart Workspace - Copilot Instructions

## Project Vision
**A ClickUp-style workspace for professional auditors** with enterprise-grade security and ACCA/CA compliance built-in. This platform combines project management, real-time collaboration, and AI assistance while maintaining bank-level security.

## Core Principles
1. **Security First**: End-to-end encryption, 2FA, comprehensive audit trails
2. **Compliance by Design**: ACCA/CA standards built into architecture
3. **Workspace-Centric**: Everything in one unified interface (like ClickUp)
4. **Professional Trust**: Enterprise-grade UI that inspires confidence
5. **AI Enhancement**: Smart assistance without compromising security

## Technology Stack
- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS
- **Backend**: Node.js, Express, TypeScript, Prisma ORM
- **AI Service**: Python, FastAPI, OpenAI
- **Database**: PostgreSQL (with encryption at rest)
- **Real-time**: Socket.io for live updates
- **Tools**: Docker, Redis, JWT Auth, 2FA (TOTP)

## Development Progress

### ✅ Phase 1: Foundation Complete
- [x] Project structure created
- [x] Enhanced database schema (workspaces, compliance, security)
- [x] Basic authentication (JWT)
- [x] Initial UI components
- [x] Comprehensive documentation
- [x] AI service setup

### 🚧 Phase 2: Security & Compliance (Current)
- [ ] End-to-end document encryption (AES-256-GCM)
- [ ] Two-factor authentication (TOTP)
- [ ] Enhanced audit trails with IP tracking
- [ ] Security logging and monitoring
- [ ] ACCA/CA compliance framework

### 📋 Phase 3: ClickUp-Style Features (Next)
- [ ] Workspace management
- [ ] Multiple views (List, Board, Timeline, Calendar)
- [ ] Advanced task management
- [ ] Time tracking and billing
- [ ] Custom fields and automation

## Project Structure
```
ai-audit-workspace/
├── frontend/           # React + TypeScript UI
├── backend/            # Node.js + Express API
├── ai-service/         # Python AI service
├── database/           # PostgreSQL setup
├── docs/              # Documentation
└── docker-compose.yml
```

## Security Requirements
**Every feature must consider security:**
- Encrypt sensitive data at rest and in transit
- Log all security-relevant actions to audit trail
- Implement role-based access control
- Validate and sanitize all inputs
- Use parameterized queries (Prisma handles this)
- Never expose sensitive data in logs or errors

## Compliance Requirements
**ACCA/CA Standards:**
- Maintain data integrity (checksums, versioning)
- Ensure confidentiality (encryption, access control)
- Track all changes (audit trails)
- Support data retention policies
- Enable regulatory reporting
- Document all security measures

## Coding Standards

### TypeScript/JavaScript
- Use TypeScript strict mode
- Define interfaces for all data structures
- Use async/await (no callbacks)
- Implement comprehensive error handling
- Add JSDoc comments for public APIs
- Use meaningful, descriptive names

### React Components
```typescript
// Use functional components with TypeScript
interface Props {
  userId: string;
  onComplete: (data: any) => void;
}

const Component: React.FC<Props> = ({ userId, onComplete }) => {
  // Implementation
};
```

### API Endpoints
```typescript
// Always include:
// 1. Authentication check
// 2. Input validation
// 3. Error handling
// 4. Audit logging

router.post('/resource', 
  authMiddleware,
  validate(schema),
  async (req: AuthRequest, res: Response) => {
    try {
      // Implementation
      await logAuditTrail(req.userId, 'RESOURCE_CREATED', data);
      res.json(result);
    } catch (error) {
      logger.error('Failed to create resource', error);
      res.status(500).json({ message: 'Operation failed' });
    }
  }
);
```

## API Conventions
- RESTful endpoints with clear naming
- JWT for authentication (15min expiry)
- Consistent error responses with status codes
- Input validation using express-validator
- Pagination for list endpoints
- Rate limiting for security

## Documentation
When implementing features:
1. Update API.md with new endpoints
2. Add security considerations
3. Document compliance requirements
4. Update FEATURES.md with specs
5. Keep IMPLEMENTATION.md current

## File Organization
```
feature/
├── backend/src/
│   ├── controllers/feature.controller.ts
│   ├── routes/feature.routes.ts
│   ├── middleware/feature.middleware.ts (if needed)
│   └── utils/feature.utils.ts
├── frontend/src/
│   ├── components/Feature/
│   ├── api/feature.ts
│   └── pages/Feature.tsx
└── docs/
    └── features/feature.md (if complex)
```
