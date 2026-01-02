# Backend Integration Guide

## 🔌 API Endpoints Needed

### 📎 File Upload & Attachments

#### 1. Upload File
```typescript
POST /api/tasks/{taskId}/attachments
Content-Type: multipart/form-data

Request:
- file: File (binary)
- description?: string

Response:
{
  id: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  fileUrl: string;
  thumbnailUrl?: string;
  uploadedBy: { id, name, role };
  uploadedAt: string;
}
```

#### 2. Get Attachments
```typescript
GET /api/tasks/{taskId}/attachments

Response:
{
  attachments: Array<TaskAttachment>
}
```

#### 3. Download File
```typescript
GET /api/attachments/{attachmentId}/download

Response: Binary file data
```

#### 4. Delete Attachment
```typescript
DELETE /api/attachments/{attachmentId}

Response: 204 No Content
```

---

### ⏱️ Time Tracking

#### 1. Create Time Entry
```typescript
POST /api/tasks/{taskId}/time-entries

Request:
{
  startTime: string;
  endTime?: string;
  duration: number; // minutes
  description: string;
  billable: boolean;
  rate?: number;
}

Response:
{
  id: string;
  taskId: string;
  user: TeamMember;
  startTime: string;
  endTime?: string;
  duration: number;
  description: string;
  billable: boolean;
  rate?: number;
  createdAt: string;
}
```

#### 2. Get Time Entries
```typescript
GET /api/tasks/{taskId}/time-entries

Response:
{
  entries: Array<TimeEntry>;
  totalMinutes: number;
  billableMinutes: number;
  totalAmount: number;
}
```

#### 3. Update Time Entry
```typescript
PUT /api/time-entries/{entryId}

Request: Same as create

Response: Updated TimeEntry
```

#### 4. Delete Time Entry
```typescript
DELETE /api/time-entries/{entryId}

Response: 204 No Content
```

#### 5. Get Timesheet
```typescript
GET /api/timesheet?startDate=2024-01-01&endDate=2024-01-07&userId={userId}

Response:
{
  entries: Array<TimeEntry & { task: Task }>;
  summary: {
    totalHours: number;
    billableHours: number;
    totalAmount: number;
  };
}
```

---

### 💬 Comments

#### 1. Create Comment
```typescript
POST /api/tasks/{taskId}/comments

Request:
{
  content: string;
  mentions?: string[]; // User IDs
}

Response:
{
  id: string;
  taskId: string;
  author: TeamMember;
  content: string;
  createdAt: string;
  mentions?: string[];
}
```

#### 2. Get Comments
```typescript
GET /api/tasks/{taskId}/comments

Response:
{
  comments: Array<TaskComment>
}
```

#### 3. Update Comment
```typescript
PUT /api/comments/{commentId}

Request:
{
  content: string;
}

Response: Updated TaskComment with updatedAt
```

#### 4. Delete Comment
```typescript
DELETE /api/comments/{commentId}

Response: 204 No Content
```

---

### 📋 Tasks

#### 1. Get Task with Full Details
```typescript
GET /api/tasks/{taskId}?include=attachments,comments,timeEntries

Response:
{
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  assignee?: TeamMember;
  dueDate: string;
  tags: string[];
  attachments: Array<TaskAttachment>;
  comments: Array<TaskComment>;
  timeEntries: Array<TimeEntry>;
  totalTimeLogged: number;
  createdAt: string;
  updatedAt: string;
  createdBy: TeamMember;
  projectId: string;
  auditArea?: string;
}
```

#### 2. Update Task
```typescript
PUT /api/tasks/{taskId}

Request:
{
  title?: string;
  description?: string;
  status?: string;
  priority?: string;
  assigneeId?: string;
  dueDate?: string;
  tags?: string[];
}

Response: Updated Task
```

---

## 🗄️ Database Schema

### Tasks Table
```sql
CREATE TABLE tasks (
  id UUID PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) NOT NULL,
  priority VARCHAR(50) NOT NULL,
  assignee_id UUID REFERENCES users(id),
  due_date TIMESTAMP,
  tags TEXT[],
  total_time_logged INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  created_by UUID REFERENCES users(id),
  project_id UUID REFERENCES projects(id),
  audit_area VARCHAR(100)
);
```

### Attachments Table
```sql
CREATE TABLE task_attachments (
  id UUID PRIMARY KEY,
  task_id UUID REFERENCES tasks(id) ON DELETE CASCADE,
  file_name VARCHAR(255) NOT NULL,
  file_size INTEGER NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  file_url VARCHAR(500) NOT NULL,
  thumbnail_url VARCHAR(500),
  uploaded_by UUID REFERENCES users(id),
  uploaded_at TIMESTAMP DEFAULT NOW(),
  document_id UUID REFERENCES documents(id), -- Optional link
  version_number INTEGER DEFAULT 1
);
```

### Time Entries Table
```sql
CREATE TABLE time_entries (
  id UUID PRIMARY KEY,
  task_id UUID REFERENCES tasks(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  start_time TIMESTAMP NOT NULL,
  end_time TIMESTAMP,
  duration INTEGER NOT NULL, -- minutes
  description TEXT NOT NULL,
  billable BOOLEAN DEFAULT false,
  rate DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT NOW(),
  is_running BOOLEAN DEFAULT false
);
```

### Comments Table
```sql
CREATE TABLE task_comments (
  id UUID PRIMARY KEY,
  task_id UUID REFERENCES tasks(id) ON DELETE CASCADE,
  author_id UUID REFERENCES users(id),
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP,
  mentions TEXT[] -- User IDs
);
```

---

## 📦 File Storage Options

### Option 1: AWS S3
```typescript
import AWS from 'aws-sdk';

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY,
  secretAccessKey: process.env.AWS_SECRET_KEY,
});

async function uploadFile(file: File, taskId: string) {
  const key = `tasks/${taskId}/${Date.now()}-${file.name}`;
  
  const params = {
    Bucket: process.env.S3_BUCKET,
    Key: key,
    Body: file,
    ContentType: file.type,
  };
  
  const result = await s3.upload(params).promise();
  return result.Location; // URL
}
```

### Option 2: Azure Blob Storage
```typescript
import { BlobServiceClient } from '@azure/storage-blob';

const blobServiceClient = BlobServiceClient.fromConnectionString(
  process.env.AZURE_STORAGE_CONNECTION_STRING
);

async function uploadFile(file: File, taskId: string) {
  const containerClient = blobServiceClient.getContainerClient('attachments');
  const blobName = `tasks/${taskId}/${Date.now()}-${file.name}`;
  const blockBlobClient = containerClient.getBlockBlobClient(blobName);
  
  await blockBlobClient.uploadData(file, {
    blobHTTPHeaders: { blobContentType: file.type }
  });
  
  return blockBlobClient.url;
}
```

### Option 3: Local Storage (Development)
```typescript
import multer from 'multer';
import path from 'path';

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB
});
```

---

## 🔧 Frontend Integration Changes

### 1. Update TaskAttachmentsTab.tsx

Replace base64 storage with API calls:

```typescript
// Before (current)
const reader = new FileReader();
reader.onload = (e) => {
  const newAttachment = {
    fileData: e.target?.result as string, // base64
  };
};

// After (with API)
const uploadFile = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await fetch(`/api/tasks/${task.id}/attachments`, {
    method: 'POST',
    body: formData,
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  const attachment = await response.json();
  return attachment;
};
```

### 2. Update TaskTimeLogTab.tsx

Replace local state with API persistence:

```typescript
// Before (current)
const newEntry = { ...entryData };
const updatedTask = {
  ...task,
  timeEntries: [...task.timeEntries, newEntry]
};
onUpdate(updatedTask);

// After (with API)
const createTimeEntry = async (entryData) => {
  const response = await fetch(`/api/tasks/${task.id}/time-entries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(entryData)
  });
  
  const entry = await response.json();
  
  // Refresh task to get updated data
  refreshTask();
};
```

### 3. Create API Service

```typescript
// src/services/api.ts
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.VITE_API_URL || 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Task Attachments
export const attachments = {
  upload: (taskId: string, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post(`/tasks/${taskId}/attachments`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  
  getAll: (taskId: string) => 
    api.get(`/tasks/${taskId}/attachments`),
  
  download: (attachmentId: string) =>
    api.get(`/attachments/${attachmentId}/download`, {
      responseType: 'blob'
    }),
  
  delete: (attachmentId: string) =>
    api.delete(`/attachments/${attachmentId}`)
};

// Time Entries
export const timeEntries = {
  create: (taskId: string, data: any) =>
    api.post(`/tasks/${taskId}/time-entries`, data),
  
  getAll: (taskId: string) =>
    api.get(`/tasks/${taskId}/time-entries`),
  
  update: (entryId: string, data: any) =>
    api.put(`/time-entries/${entryId}`, data),
  
  delete: (entryId: string) =>
    api.delete(`/time-entries/${entryId}`),
  
  getTimesheet: (startDate: string, endDate: string, userId?: string) =>
    api.get('/timesheet', {
      params: { startDate, endDate, userId }
    })
};

// Comments
export const comments = {
  create: (taskId: string, content: string, mentions?: string[]) =>
    api.post(`/tasks/${taskId}/comments`, { content, mentions }),
  
  getAll: (taskId: string) =>
    api.get(`/tasks/${taskId}/comments`),
  
  update: (commentId: string, content: string) =>
    api.put(`/comments/${commentId}`, { content }),
  
  delete: (commentId: string) =>
    api.delete(`/comments/${commentId}`)
};

// Tasks
export const tasks = {
  get: (taskId: string) =>
    api.get(`/tasks/${taskId}?include=attachments,comments,timeEntries`),
  
  update: (taskId: string, data: any) =>
    api.put(`/tasks/${taskId}`, data)
};
```

---

## 🚀 Backend Implementation Example (Node.js/Express)

### Setup
```typescript
// server.ts
import express from 'express';
import multer from 'multer';
import { uploadToS3, deleteFromS3 } from './services/storage';
import { authenticateToken } from './middleware/auth';

const app = express();
const upload = multer({ limits: { fileSize: 50 * 1024 * 1024 } });

app.use(express.json());
app.use(authenticateToken);
```

### Attachment Endpoints
```typescript
// Upload file
app.post('/api/tasks/:taskId/attachments', upload.single('file'), async (req, res) => {
  try {
    const { taskId } = req.params;
    const file = req.file;
    
    // Upload to S3
    const fileUrl = await uploadToS3(file, taskId);
    
    // Save to database
    const attachment = await db.taskAttachments.create({
      taskId,
      fileName: file.originalname,
      fileSize: file.size,
      mimeType: file.mimetype,
      fileUrl,
      uploadedBy: req.user.id,
    });
    
    res.json(attachment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get attachments
app.get('/api/tasks/:taskId/attachments', async (req, res) => {
  const { taskId } = req.params;
  const attachments = await db.taskAttachments.findAll({ where: { taskId } });
  res.json({ attachments });
});

// Delete attachment
app.delete('/api/attachments/:attachmentId', async (req, res) => {
  const { attachmentId } = req.params;
  const attachment = await db.taskAttachments.findByPk(attachmentId);
  
  if (!attachment) {
    return res.status(404).json({ error: 'Not found' });
  }
  
  // Delete from S3
  await deleteFromS3(attachment.fileUrl);
  
  // Delete from database
  await attachment.destroy();
  
  res.status(204).send();
});
```

### Time Entry Endpoints
```typescript
// Create time entry
app.post('/api/tasks/:taskId/time-entries', async (req, res) => {
  const { taskId } = req.params;
  const entryData = req.body;
  
  const entry = await db.timeEntries.create({
    ...entryData,
    taskId,
    userId: req.user.id,
  });
  
  // Update task total
  await db.tasks.increment('totalTimeLogged', {
    by: entryData.duration,
    where: { id: taskId }
  });
  
  res.json(entry);
});

// Get timesheet
app.get('/api/timesheet', async (req, res) => {
  const { startDate, endDate, userId } = req.query;
  
  const entries = await db.timeEntries.findAll({
    where: {
      startTime: {
        [Op.between]: [startDate, endDate]
      },
      ...(userId && { userId })
    },
    include: ['task', 'user']
  });
  
  const summary = {
    totalHours: entries.reduce((sum, e) => sum + e.duration, 0) / 60,
    billableHours: entries.filter(e => e.billable).reduce((sum, e) => sum + e.duration, 0) / 60,
    totalAmount: entries.reduce((sum, e) => sum + (e.billable ? (e.duration / 60) * e.rate : 0), 0)
  };
  
  res.json({ entries, summary });
});
```

---

## ✅ Integration Checklist

### Phase 1: Setup
- [ ] Set up backend server (Node.js/Express or similar)
- [ ] Configure database (PostgreSQL recommended)
- [ ] Set up file storage (S3, Azure, or local)
- [ ] Implement authentication middleware
- [ ] Create database migrations

### Phase 2: API Implementation
- [ ] Implement file upload endpoints
- [ ] Implement time entry CRUD
- [ ] Implement comments CRUD
- [ ] Implement task endpoints
- [ ] Add error handling
- [ ] Add input validation

### Phase 3: Frontend Integration
- [ ] Create API service layer
- [ ] Replace base64 storage with API calls
- [ ] Add loading states
- [ ] Add error handling
- [ ] Implement retry logic
- [ ] Add optimistic updates

### Phase 4: Testing
- [ ] Unit tests for API endpoints
- [ ] Integration tests
- [ ] End-to-end tests
- [ ] Load testing for file uploads
- [ ] Security testing

### Phase 5: Production
- [ ] Set up production database
- [ ] Configure CDN for file delivery
- [ ] Implement rate limiting
- [ ] Add monitoring/logging
- [ ] Set up backups
- [ ] Deploy!

---

## 🔐 Security Considerations

### File Upload
- Validate file types
- Scan for malware
- Limit file sizes
- Use signed URLs for downloads
- Implement access control

### API Security
- JWT authentication
- Rate limiting
- Input sanitization
- SQL injection prevention
- XSS protection

### Data Privacy
- Encrypt sensitive data
- Audit trail for file access
- GDPR compliance
- Secure file deletion

---

**Timeline**: 2-4 weeks for full backend integration
**Priority**: Start with file upload & time tracking
**Next**: Comments → Task updates → Advanced features
