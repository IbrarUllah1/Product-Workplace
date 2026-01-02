# Client Data Request Module - Complete Implementation

## Overview
This document provides a comprehensive overview of the Client Data Request module - a critical feature that enables auditors to formally request documents and data from clients, track responses, send automated reminders, and manage the entire request lifecycle.

## Components

### 1. ClientDataRequestForm
**Purpose**: Create new client data requests with customizable items and reminders

**Key Features**:
- Client selection from dropdown
- Multiple request items with drag-to-reorder
- Format selection (PDF, Excel, Word, etc.)
- Priority levels (Low, Medium, High, Urgent)
- Custom due dates and times
- Reminder settings with escalation
- Save as draft or send immediately
- Optional description/notes

**Props**:
```typescript
interface ClientDataRequestFormProps {
  onSubmit: (request: ClientDataRequest) => void;
  onSaveDraft: (request: ClientDataRequest) => void;
}
```

**Usage**:
```typescript
import { ClientDataRequestForm } from '@/components/client-requests';

<ClientDataRequestForm
  onSubmit={handleRequestSubmit}
  onSaveDraft={handleSaveDraft}
/>
```

### 2. ActiveRequestsDashboard
**Purpose**: View and manage all active client data requests

**Key Features**:
- Statistics cards (Active, Overdue, Completed, Response Rate)
- Search by request number or client name
- Filter by status (Open, In Progress, Completed, Overdue)
- Filter by priority (Urgent, High, Medium, Low)
- Sortable table with progress indicators
- Quick actions (view, remind, extend, close)
- Visual progress bars for each request
- Overdue highlighting

**Props**:
```typescript
interface ActiveRequestsDashboardProps {
  onViewRequest: (requestId: string) => void;
  onSendReminder: (requestId: string) => void;
  onExtendDeadline: (requestId: string) => void;
  onCloseRequest: (requestId: string) => void;
}
```

**Usage**:
```typescript
import { ActiveRequestsDashboard } from '@/components/client-requests';

<ActiveRequestsDashboard
  onViewRequest={handleViewRequest}
  onSendReminder={handleSendReminder}
  onExtendDeadline={handleExtendDeadline}
  onCloseRequest={handleCloseRequest}
/>
```

### 3. RequestDetailView
**Purpose**: Detailed view of a single request with progress and communication history

**Key Features**:
- Request header with client info, status, due date
- Overall progress bar and statistics
- Item-by-item status tracking
- Format and required/optional indicators
- Communication history timeline
- Reminder tracking with next scheduled reminder
- Back navigation to dashboard
- Visual status indicators (received, pending, rejected)

**Props**:
```typescript
interface RequestDetailViewProps {
  request: ClientDataRequest;
  onBack: () => void;
  onSendReminder: () => void;
  onExtendDeadline: () => void;
}
```

**Usage**:
```typescript
import { RequestDetailView } from '@/components/client-requests';

<RequestDetailView
  request={selectedRequest}
  onBack={handleBack}
  onSendReminder={handleSendReminder}
  onExtendDeadline={handleExtendDeadline}
/>
```

### 4. ClientPortalView
**Purpose**: Client-facing interface for uploading documents and responding to requests

**Key Features**:
- Clean, simplified interface for non-technical users
- Request details with due date and urgency indicators
- Overall progress display
- Item-by-item upload zones with drag & drop
- Mobile-friendly file upload (works with phone cameras)
- Bulk upload support (multiple files at once)
- Upload confirmation and success messages
- Questions/comments section
- Request extension functionality
- Security assurance messaging
- Help/support information

**Props**:
```typescript
interface ClientPortalViewProps {
  request: ClientDataRequest;
  onUpload: (itemId: string, files: File[]) => void;
  onComment: (comment: string) => void;
  onRequestExtension: (reason: string, newDate: string) => void;
}
```

**Usage**:
```typescript
import { ClientPortalView } from '@/components/client-requests';

<ClientPortalView
  request={clientRequest}
  onUpload={handleUpload}
  onComment={handleComment}
  onRequestExtension={handleExtensionRequest}
/>
```

### 5. RequestTemplateLibrary
**Purpose**: Library of pre-built request templates for common audit scenarios

**Key Features**:
- Pre-built templates for common audits:
  - Financial Audit - Full Package (7 items)
  - Inventory Audit (4 items)
  - Internal Controls Testing (4 items)
  - Tax Compliance (4 items)
  - Payroll Audit (4 items)
- Search and filter by category
- Template preview with all items
- Usage statistics and last used date
- One-click template creation
- Default templates with best practices
- Template detail modal with full item list

**Props**:
```typescript
interface RequestTemplateLibraryProps {
  onSelectTemplate: (template: RequestTemplate) => void;
  onCreateFromTemplate: (template: RequestTemplate) => void;
}
```

**Usage**:
```typescript
import { RequestTemplateLibrary } from '@/components/client-requests';

<RequestTemplateLibrary
  onSelectTemplate={handleSelectTemplate}
  onCreateFromTemplate={handleCreateFromTemplate}
/>
```

## Type Definitions

### Core Types (from types/clientRequest.ts)

```typescript
export interface ClientDataRequest {
  id: string;
  requestNumber: string;
  clientId: string;
  clientName: string;
  title: string;
  description?: string;
  items: RequestItem[];
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'draft' | 'sent' | 'in-progress' | 'completed' | 'overdue';
  dueDate: string;
  dueTime?: string;
  createdBy: string;
  createdDate: string;
  sentDate?: string;
  reminderSettings?: ReminderSettings;
  communications: Communication[];
  extensionRequests: ExtensionRequest[];
  analytics?: RequestAnalytics;
}

export interface RequestItem {
  id: string;
  title: string;
  description: string;
  format: string[]; // ['PDF', 'Excel', 'Word', etc.]
  required: boolean;
  status: 'pending' | 'received' | 'rejected' | 'clarification-needed';
  receivedDate?: string;
  receivedDocuments?: string[]; // Document IDs
  notes?: string;
  order: number;
}

export interface ReminderSettings {
  enabled: boolean;
  frequency: 'daily' | 'every-2-days' | 'every-3-days' | 'weekly';
  nextReminderDate?: string;
  lastReminderDate?: string;
  reminderCount?: number;
  escalateAfterDays: number;
  escalateTo: string[]; // Email addresses
}

export interface Communication {
  id: string;
  type: 'reminder' | 'question' | 'response' | 'extension-request' | 'system';
  from: string;
  to: string;
  subject?: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface RequestTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  items: RequestItem[];
  reminderSettings?: ReminderSettings;
  usageCount: number;
  lastUsed?: string;
  createdBy: string;
  createdDate: string;
  isDefault: boolean;
}
```

## Workflow

### 1. Creating a Request
1. Auditor opens ClientDataRequestForm
2. Selects client from dropdown
3. Adds request items with title, description, format, required flag
4. Sets priority and due date
5. Configures reminder settings
6. Either saves as draft or sends immediately
7. System generates unique request number
8. Client receives email notification (backend)

### 2. Tracking Requests
1. Auditor views ActiveRequestsDashboard
2. Sees statistics: active requests, overdue, completion rate
3. Can search by request number or client name
4. Can filter by status or priority
5. Clicks request to view details in RequestDetailView
6. Sees item-by-item progress and communication history

### 3. Client Responding
1. Client receives email with secure link (backend)
2. Opens ClientPortalView (no login required for guest access)
3. Sees request details and due date urgency
4. Uploads documents via drag & drop or file picker
5. Can upload from mobile phone camera
6. Can add comments/questions
7. Can request deadline extension with reason
8. Receives upload confirmation email (backend)

### 4. Automated Reminders
1. System checks reminder settings daily (backend cron job)
2. Sends automated reminders per configured frequency
3. After escalation period, sends to supervisor
4. Tracks reminder count and dates
5. Stops reminders when all required items received

### 5. Completion
1. When all required items received, status changes to "completed"
2. Auditor receives notification (backend)
3. Documents auto-attach to related audit tasks (integration)
4. Request appears in completed section of dashboard

## Integration Points

### Task Management Integration
```typescript
// When request is created
const newTask = {
  title: `Review documents for ${request.clientName}`,
  description: `Client data request #${request.requestNumber}`,
  requestId: request.id,
  priority: mapRequestPriorityToTaskPriority(request.priority),
  dueDate: request.dueDate,
  status: 'not-started'
};

// When documents are received
request.items.forEach(item => {
  if (item.status === 'received' && item.receivedDocuments) {
    item.receivedDocuments.forEach(docId => {
      attachDocumentToTask(relatedTask.id, docId);
    });
  }
});

// When request becomes overdue
updateTaskRiskRating(relatedTask.id, 'high');
```

### Findings System Integration
```typescript
// When documents are late or missing
if (request.status === 'overdue') {
  createFinding({
    type: 'documentation-missing',
    severity: 'high',
    description: `Client has not provided requested documents by ${request.dueDate}`,
    requestId: request.id,
    items: request.items.filter(i => i.status === 'pending' && i.required)
  });
}
```

## Backend Requirements

### API Endpoints Needed

```typescript
// Request CRUD
POST   /api/client-requests              // Create new request
GET    /api/client-requests              // List all requests
GET    /api/client-requests/:id          // Get single request
PUT    /api/client-requests/:id          // Update request
DELETE /api/client-requests/:id          // Delete request

// Template Operations
GET    /api/client-requests/templates    // List all templates
POST   /api/client-requests/templates    // Create custom template
GET    /api/client-requests/templates/:id // Get template details

// Client Portal
GET    /api/client-portal/:token         // Get request for client (secure token)
POST   /api/client-portal/:token/upload  // Upload document
POST   /api/client-portal/:token/comment // Add comment
POST   /api/client-portal/:token/extension // Request extension

// Actions
POST   /api/client-requests/:id/remind   // Send reminder manually
POST   /api/client-requests/:id/extend   // Extend deadline
POST   /api/client-requests/:id/close    // Close request

// Analytics
GET    /api/client-requests/analytics    // Get request analytics
GET    /api/client-requests/stats        // Get dashboard stats
```

### Database Schema

```sql
-- Client Data Requests Table
CREATE TABLE client_data_requests (
  id UUID PRIMARY KEY,
  request_number VARCHAR(50) UNIQUE NOT NULL,
  client_id UUID REFERENCES clients(id),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  priority VARCHAR(20) NOT NULL,
  status VARCHAR(50) NOT NULL,
  due_date DATE NOT NULL,
  due_time TIME,
  created_by UUID REFERENCES users(id),
  created_date TIMESTAMP DEFAULT NOW(),
  sent_date TIMESTAMP,
  completed_date TIMESTAMP
);

-- Request Items Table
CREATE TABLE request_items (
  id UUID PRIMARY KEY,
  request_id UUID REFERENCES client_data_requests(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  format JSONB, -- Array of accepted formats
  required BOOLEAN DEFAULT true,
  status VARCHAR(50) NOT NULL,
  received_date TIMESTAMP,
  notes TEXT,
  order_index INTEGER
);

-- Request Communications Table
CREATE TABLE request_communications (
  id UUID PRIMARY KEY,
  request_id UUID REFERENCES client_data_requests(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL,
  from_user VARCHAR(255),
  to_user VARCHAR(255),
  subject VARCHAR(255),
  message TEXT,
  timestamp TIMESTAMP DEFAULT NOW(),
  read BOOLEAN DEFAULT false
);

-- Request Templates Table
CREATE TABLE request_templates (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  items JSONB, -- Serialized RequestItem[]
  reminder_settings JSONB,
  usage_count INTEGER DEFAULT 0,
  last_used TIMESTAMP,
  created_by UUID REFERENCES users(id),
  created_date TIMESTAMP DEFAULT NOW(),
  is_default BOOLEAN DEFAULT false
);

-- Client Portal Access Tokens Table
CREATE TABLE client_portal_tokens (
  id UUID PRIMARY KEY,
  request_id UUID REFERENCES client_data_requests(id) ON DELETE CASCADE,
  token VARCHAR(255) UNIQUE NOT NULL,
  client_email VARCHAR(255) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## Best Practices

### 1. Request Creation
- Use templates for common audit types
- Set realistic due dates (consider client size and complexity)
- Enable reminders for all requests
- Be specific in item descriptions
- Indicate required vs optional items clearly
- Provide format preferences

### 2. Follow-up
- Review dashboard daily for overdue requests
- Send personal follow-up for urgent requests
- Be responsive to client questions
- Approve extension requests when reasonable
- Escalate to manager for critical delays

### 3. Client Communication
- Keep portal link secure
- Provide clear instructions
- Respond to questions promptly
- Thank clients for timely responses
- Send confirmation emails for uploads

### 4. Template Management
- Create templates for frequently used requests
- Keep templates up to date
- Review and improve based on usage
- Share effective templates with team
- Track which templates work best

## Testing Checklist

### Component Testing
- [ ] ClientDataRequestForm submits valid requests
- [ ] ClientDataRequestForm saves drafts correctly
- [ ] ActiveRequestsDashboard filters work correctly
- [ ] ActiveRequestsDashboard search functions properly
- [ ] RequestDetailView displays progress accurately
- [ ] ClientPortalView uploads files successfully
- [ ] RequestTemplateLibrary creates requests from templates
- [ ] All modals open and close correctly
- [ ] Drag & drop functionality works
- [ ] Mobile responsiveness verified

### Integration Testing
- [ ] Request creation triggers task creation
- [ ] Document upload attaches to tasks
- [ ] Overdue requests update task risk
- [ ] Reminder emails sent correctly
- [ ] Extension requests notify auditors
- [ ] Client portal access tokens work
- [ ] File uploads stored securely
- [ ] Analytics calculated correctly

### User Acceptance Testing
- [ ] Auditors can create requests easily
- [ ] Dashboard is intuitive to navigate
- [ ] Clients can upload without issues
- [ ] Mobile upload works from phones
- [ ] Reminders arrive as expected
- [ ] Templates save time
- [ ] Progress tracking is accurate
- [ ] Communication history is complete

## Performance Considerations

### Frontend Optimization
- Lazy load RequestDetailView component
- Virtualize long request lists in dashboard
- Debounce search input (300ms)
- Cache template data
- Compress uploaded files client-side
- Use pagination for large request lists

### Backend Optimization
- Index request_number, client_id, status, due_date
- Cache template data (1 hour TTL)
- Queue reminder emails for batch processing
- Compress file uploads
- Use CDN for document downloads
- Implement request rate limiting on portal uploads

## Security Considerations

### Authentication & Authorization
- Auditors must be authenticated to create/view requests
- Client portal uses secure time-limited tokens
- Tokens expire after 30 days or request completion
- One token per client email per request
- Audit log for all actions

### Data Protection
- Encrypt file uploads at rest
- Use HTTPS for all communications
- Sanitize all client inputs
- Validate file types and sizes
- Scan uploads for malware
- PII handling compliance

### Access Control
- Clients can only access their own requests
- Auditors can view all requests for their clients
- Managers can view all team requests
- System admin can view all requests
- Role-based access control (RBAC)

## Future Enhancements

### Planned Features
1. **OCR Integration**: Automatically extract data from uploaded PDFs
2. **Smart Reminders**: AI-powered reminder timing based on client patterns
3. **Mobile App**: Native mobile app for clients
4. **Bulk Operations**: Create multiple requests at once
5. **Request Analytics**: Detailed analytics dashboard
6. **Client Ratings**: Rate client responsiveness
7. **Auto-Classification**: Automatically categorize uploaded documents
8. **Collaboration**: Multi-auditor requests with task assignment
9. **Version Control**: Track document versions and changes
10. **Integration Hub**: Connect with external systems (SharePoint, Drive, etc.)

## Support & Troubleshooting

### Common Issues

**Issue**: Client can't access portal
- Verify token hasn't expired
- Check email link is complete (not broken by email client)
- Confirm client is using correct email address
- Regenerate token if needed

**Issue**: Reminders not sending
- Check reminder settings are enabled
- Verify email configuration (backend)
- Check next reminder date is in future
- Review email logs for errors

**Issue**: File upload fails
- Check file size limits (usually 50MB per file)
- Verify file type is allowed
- Confirm network connection is stable
- Try uploading fewer files at once

**Issue**: Progress bar not updating
- Refresh page to sync with server
- Check that items are marked as "received" not just uploaded
- Verify required items are configured correctly

## Conclusion

The Client Data Request module is a comprehensive solution for managing document requests in audit engagements. It streamlines communication with clients, automates follow-ups, and provides complete visibility into the request lifecycle. By using templates and automation, auditors can save significant time while ensuring no critical documents are missed.

For implementation support, refer to:
- `types/clientRequest.ts` for type definitions
- Component files for implementation details
- `BACKEND_INTEGRATION_GUIDE.md` for API integration
- `QUICK_START_NEW_FEATURES.md` for user guide
