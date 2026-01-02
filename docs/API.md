# API Documentation

Complete API reference for AI Audit Workspace backend.

## Base URL
```
http://localhost:3001
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

---

## Authentication Endpoints

### POST /auth/register
Register a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword",
  "name": "John Doe"
}
```

**Response:**
```json
{
  "token": "jwt-token-here",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

### POST /auth/login
Login to existing account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "token": "jwt-token-here",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

### GET /auth/me
Get current user information. *Requires authentication.*

**Response:**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "name": "John Doe",
  "role": "AUDITOR"
}
```

---

## Project Endpoints

### POST /projects
Create a new project. *Requires authentication.*

**Request Body:**
```json
{
  "name": "Q4 Financial Audit",
  "description": "Annual financial audit for Q4",
  "client": "ABC Corporation",
  "startDate": "2024-01-01",
  "endDate": "2024-03-31"
}
```

**Response:**
```json
{
  "id": "uuid",
  "name": "Q4 Financial Audit",
  "description": "Annual financial audit for Q4",
  "client": "ABC Corporation",
  "status": "PLANNING",
  "startDate": "2024-01-01T00:00:00.000Z",
  "endDate": "2024-03-31T00:00:00.000Z",
  "members": [...]
}
```

### GET /projects
Get all projects for current user. *Requires authentication.*

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "Q4 Financial Audit",
    "client": "ABC Corporation",
    "status": "IN_PROGRESS",
    "_count": {
      "documents": 15,
      "tasks": 8
    }
  }
]
```

### GET /projects/:id
Get project details by ID. *Requires authentication.*

**Response:**
```json
{
  "id": "uuid",
  "name": "Q4 Financial Audit",
  "description": "Annual financial audit for Q4",
  "client": "ABC Corporation",
  "status": "IN_PROGRESS",
  "members": [...],
  "documents": [...],
  "tasks": [...]
}
```

### PUT /projects/:id
Update project. *Requires authentication.*

**Request Body:**
```json
{
  "name": "Updated Project Name",
  "status": "COMPLETED"
}
```

### DELETE /projects/:id
Delete project. *Requires authentication.*

---

## Document Endpoints

### POST /documents
Upload a document. *Requires authentication.*

**Request Body:**
```json
{
  "name": "Financial Statement.pdf",
  "type": "pdf",
  "size": 2457600,
  "path": "/uploads/financial-statement.pdf",
  "projectId": "project-uuid"
}
```

**Response:**
```json
{
  "id": "uuid",
  "name": "Financial Statement.pdf",
  "type": "pdf",
  "size": 2457600,
  "analyzed": false,
  "uploader": {
    "id": "uuid",
    "name": "John Doe"
  }
}
```

### GET /documents
Get all documents. *Requires authentication.*

**Query Parameters:**
- `projectId` (optional): Filter by project ID

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "Financial Statement.pdf",
    "type": "pdf",
    "size": 2457600,
    "analyzed": true,
    "riskScore": 45.5,
    "uploader": {...},
    "project": {...}
  }
]
```

### GET /documents/:id
Get document details. *Requires authentication.*

**Response:**
```json
{
  "id": "uuid",
  "name": "Financial Statement.pdf",
  "type": "pdf",
  "analyzed": true,
  "riskScore": 45.5,
  "aiSummary": "AI-generated summary...",
  "comments": [...]
}
```

### DELETE /documents/:id
Delete document. *Requires authentication.*

---

## User Endpoints

### GET /users/profile
Get current user profile. *Requires authentication.*

**Response:**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "name": "John Doe",
  "role": "AUDITOR",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### PUT /users/profile
Update user profile. *Requires authentication.*

**Request Body:**
```json
{
  "name": "Jane Doe"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Validation error",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid token"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal server error"
}
```

---

## AI Service Endpoints

Base URL: `http://localhost:8001`

### POST /analyze/document
Analyze a document with AI.

**Request Body:**
```json
{
  "document_id": "uuid",
  "document_text": "Document content here...",
  "document_type": "financial_statement"
}
```

**Response:**
```json
{
  "success": true,
  "summary": "AI-generated summary",
  "key_findings": ["Finding 1", "Finding 2"],
  "recommendations": ["Recommendation 1"]
}
```

### POST /analyze/risk
Perform risk analysis.

**Request Body:**
```json
{
  "document_text": "Content to analyze...",
  "context": "Additional context..."
}
```

**Response:**
```json
{
  "success": true,
  "risk_score": 65.5,
  "key_findings": ["Risk 1", "Risk 2"],
  "recommendations": ["Mitigation 1"]
}
```

---

## Rate Limiting

Currently no rate limiting is implemented. Will be added in future versions.

## Pagination

Currently no pagination is implemented. Will be added for large datasets.

---

**For more details, check the source code in `backend/src/controllers/`**
