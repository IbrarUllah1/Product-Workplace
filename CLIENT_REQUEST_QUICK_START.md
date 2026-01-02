# 🚀 Client Request Module - Quick Start Guide

## 📦 Components Overview

### Core Components (Client Request Workflow)

#### 1. **ClientDataRequestForm**
Create new client data requests with items, reminders, and priorities.

```tsx
import { ClientDataRequestForm } from '@/components/client-requests';

<ClientDataRequestForm
  onSubmit={(request) => createRequest(request)}
  onSaveDraft={(request) => saveDraft(request)}
/>
```

#### 2. **RequestTemplateLibrary**
Browse and use pre-built templates for common audit requests.

```tsx
import { RequestTemplateLibrary } from '@/components/client-requests';

<RequestTemplateLibrary
  onSelectTemplate={(template) => setSelectedTemplate(template)}
  onCreateFromTemplate={(template) => createFromTemplate(template)}
/>
```

#### 3. **BulkRequestCreation**
Create multiple requests at once for different clients.

```tsx
import { BulkRequestCreation } from '@/components/client-requests';

<BulkRequestCreation
  templates={templates}
  clients={clients}
  onBulkCreate={(requests) => createMultiple(requests)}
  onClose={() => setShowBulk(false)}
/>
```

#### 4. **ActiveRequestsDashboard**
View and manage all client data requests.

```tsx
import { ActiveRequestsDashboard } from '@/components/client-requests';

<ActiveRequestsDashboard
  requests={requests}
  onCreateNew={() => setShowForm(true)}
  onBulkCreate={() => setShowBulk(true)}
  onViewRequest={(request) => navigate(`/requests/${request.id}`)}
  onRefresh={() => fetchRequests()}
/>
```

#### 5. **RequestDetailView**
View detailed request information with progress tracking.

```tsx
import { RequestDetailView } from '@/components/client-requests';

<RequestDetailView
  request={selectedRequest}
  onBack={() => navigate('/requests')}
  onSendReminder={() => sendReminder(selectedRequest.id)}
  onExtendDeadline={() => setShowExtension(true)}
/>
```

---

### Quality Control Components

#### 6. **DocumentQualityChecklist**
16-point quality validation checklist for received documents.

```tsx
import { DocumentQualityChecklist } from '@/components/client-requests';

<DocumentQualityChecklist
  document={{ id: '123', name: 'Trial Balance.pdf' }}
  onComplete={(check) => approveDocument(check)}
  onReject={(reason) => rejectDocument(reason)}
  initialChecks={existingChecks}
/>
```

**Categories:**
- ✅ Completeness (4 checks)
- ✅ Format (4 checks)
- ✅ Readability (4 checks)
- ✅ Accuracy (4 checks)

#### 7. **DocumentVersionControl**
Track document versions with history and rollback.

```tsx
import { DocumentVersionControl } from '@/components/client-requests';

<DocumentVersionControl
  documentId="doc-123"
  versions={versions}
  onDownload={(versionId) => downloadVersion(versionId)}
  onRestore={(versionId) => restoreVersion(versionId)}
  onCompare={(v1, v2) => compareVersions(v1, v2)}
/>
```

---

### Extension & Tracking Components

#### 8. **ExtensionTracking**
Manage deadline extensions with auto-escalation.

```tsx
import { ExtensionTracking } from '@/components/client-requests';

<ExtensionTracking
  extensions={extensions}
  onApprove={(id, date) => approveExtension(id, date)}
  onReject={(id, reason) => rejectExtension(id, reason)}
  onEscalate={(id, emails) => escalate(id, emails)}
  autoEscalationThreshold={3}
/>
```

**Features:**
- Pattern detection by client
- Risk level tracking
- Auto-escalation after N extensions
- Excessive extension flagging

#### 9. **AuditTrail**
Complete audit log with email tracking and receipts.

```tsx
import { AuditTrail } from '@/components/client-requests';

<AuditTrail
  requestId="req-123"
  entries={auditEntries}
  onExport={() => exportLog()}
/>
```

**Tracked Events:**
- Request lifecycle (created, sent, completed)
- Reminders and communications
- Documents (uploaded, rejected)
- Extensions (requested, approved, rejected)
- Email tracking (sent, opened, failed)

---

### Client-Facing Components

#### 10. **ClientPortalView**
Client-facing interface for document uploads.

```tsx
import { ClientPortalView } from '@/components/client-requests';

<ClientPortalView
  request={request}
  onUpload={(itemId, files) => uploadFiles(itemId, files)}
  onComment={(comment) => addComment(comment)}
  onRequestExtension={(reason, date) => requestExtension(reason, date)}
/>
```

**Features:**
- Drag & drop upload
- Mobile camera upload
- Format validation
- Progress tracking
- Extension requests
- Q&A messaging

---

## 🛠️ Utility Functions

### Excel Export

```tsx
import { 
  exportRequestsToExcel, 
  exportRequestDetailToExcel,
  exportAnalyticsToExcel 
} from '@/utils/excelExport';

// Export all requests
exportRequestsToExcel(requests);

// Export single request detail
exportRequestDetailToExcel(selectedRequest);

// Export analytics report
exportAnalyticsToExcel(requests);
```

---

## 📊 Type Definitions

All types are available in `types/clientRequest.ts`:

```typescript
import {
  ClientDataRequest,
  RequestItem,
  Client,
  ReminderSettings,
  Communication,
  ExtensionRequest,
  RequestAnalytics,
  RequestTemplate,
  DocumentVersion,
  QualityCheckItem,
  AuditLogEntry
} from '@/types/clientRequest';
```

---

## 🎯 Common Use Cases

### Use Case 1: Create Single Request

```tsx
function CreateRequestPage() {
  const handleSubmit = async (request: ClientDataRequest) => {
    await api.post('/api/client-requests', request);
    navigate('/requests');
  };

  return <ClientDataRequestForm onSubmit={handleSubmit} />;
}
```

### Use Case 2: Create from Template

```tsx
function NewRequestFromTemplate() {
  const [showTemplates, setShowTemplates] = useState(true);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  return (
    <>
      {showTemplates ? (
        <RequestTemplateLibrary
          onCreateFromTemplate={(template) => {
            setSelectedTemplate(template);
            setShowTemplates(false);
          }}
        />
      ) : (
        <ClientDataRequestForm
          initialData={selectedTemplate}
          onSubmit={handleSubmit}
        />
      )}
    </>
  );
}
```

### Use Case 3: Bulk Create Requests

```tsx
function BulkRequestPage() {
  const [clients, setClients] = useState([]);
  const [templates, setTemplates] = useState([]);

  const handleBulkCreate = async (requests: Partial<ClientDataRequest>[]) => {
    await api.post('/api/client-requests/bulk', { requests });
    navigate('/requests');
  };

  return (
    <BulkRequestCreation
      templates={templates}
      clients={clients}
      onBulkCreate={handleBulkCreate}
      onClose={() => navigate('/requests')}
    />
  );
}
```

### Use Case 4: Quality Check Workflow

```tsx
function DocumentReviewPage({ documentId }) {
  const handleComplete = async (check: DocumentQualityCheck) => {
    if (check.overallStatus === 'pass') {
      await api.post(`/api/documents/${documentId}/approve`, check);
    } else {
      await api.post(`/api/documents/${documentId}/review`, check);
    }
  };

  const handleReject = async (reason: string) => {
    await api.post(`/api/documents/${documentId}/reject`, { reason });
  };

  return (
    <DocumentQualityChecklist
      document={document}
      onComplete={handleComplete}
      onReject={handleReject}
    />
  );
}
```

### Use Case 5: Extension Management

```tsx
function ExtensionManagementPage() {
  const [extensions, setExtensions] = useState([]);

  const handleApprove = async (extensionId: string, newDeadline: string) => {
    await api.post(`/api/extensions/${extensionId}/approve`, { newDeadline });
    // Check for auto-escalation trigger
    const request = findRequestForExtension(extensionId);
    if (request.extensionRequests.length >= 3) {
      await api.post(`/api/extensions/${extensionId}/escalate`, {
        emails: ['manager@audit.com']
      });
    }
  };

  return (
    <ExtensionTracking
      extensions={extensions}
      onApprove={handleApprove}
      onReject={(id, reason) => rejectExtension(id, reason)}
      onEscalate={(id, emails) => escalate(id, emails)}
      autoEscalationThreshold={3}
    />
  );
}
```

---

## 🔄 Integration with Existing Systems

### Task Management Integration

```tsx
// When request is created, auto-create task
const handleRequestSubmit = async (request: ClientDataRequest) => {
  // Create request
  const createdRequest = await api.post('/api/client-requests', request);
  
  // Auto-create task
  await api.post('/api/tasks', {
    title: `Review documents from ${request.clientName}`,
    description: `Client data request #${request.requestNumber}`,
    requestId: createdRequest.id,
    priority: mapPriority(request.priority),
    dueDate: request.dueDate,
    status: 'not-started',
    tags: ['document-request', request.clientName]
  });
};

// When documents are received, attach to task
const handleDocumentUpload = async (itemId: string, files: File[]) => {
  const uploadedDocs = await uploadFiles(files);
  
  // Attach to related task
  const task = await findTaskByRequestId(request.id);
  await api.post(`/api/tasks/${task.id}/attachments`, {
    documents: uploadedDocs.map(doc => doc.id)
  });
};
```

### Findings System Integration

```tsx
// When request becomes overdue, create finding
const checkOverdueRequests = async () => {
  const overdueRequests = requests.filter(r => 
    r.status !== 'completed' && 
    new Date(r.dueDate) < new Date()
  );

  for (const request of overdueRequests) {
    const missingItems = request.items.filter(i => 
      i.required && i.status === 'pending'
    );

    if (missingItems.length > 0) {
      await api.post('/api/findings', {
        type: 'documentation-missing',
        severity: 'high',
        title: `Missing documents from ${request.clientName}`,
        description: `Request ${request.requestNumber} is overdue. ${missingItems.length} required items not received.`,
        requestId: request.id,
        missingItems: missingItems.map(i => i.title),
        dueDate: request.dueDate
      });
    }
  }
};
```

---

## 🎨 Styling & Theming

All components use Tailwind CSS with consistent color schemes:

```tsx
// Primary colors (customizable in tailwind.config.js)
primary-50   // Light background
primary-100  // Hover states
primary-600  // Main buttons
primary-700  // Button hover

// Status colors
green   // Completed, Approved
yellow  // In Progress, Pending
red     // Overdue, Rejected
blue    // Sent, Info
gray    // Draft, Neutral
```

---

## 📱 Mobile Considerations

### Mobile Camera Upload

```tsx
// Automatically enabled in ClientPortalView
// Works on iOS Safari and Android Chrome
<input
  type="file"
  accept="image/*"
  capture="environment"  // Use back camera
  multiple
  onChange={handleFileSelect}
/>
```

### Responsive Breakpoints

```tsx
// Mobile-first approach
className="
  p-3 md:p-6          // Padding
  grid-cols-1 md:grid-cols-2  // Columns
  text-sm md:text-base // Font size
  w-full md:w-auto    // Width
"
```

---

## 🔒 Security Best Practices

### File Validation

```tsx
// Always validate on client AND server
const validateFile = (file: File, acceptedFormats: string[]) => {
  // Check format
  if (!validateFileFormat(file, acceptedFormats)) {
    throw new Error('Invalid file format');
  }
  
  // Check size (50MB limit)
  if (file.size > 50 * 1024 * 1024) {
    throw new Error('File too large');
  }
  
  return true;
};
```

### Token-Based Client Access

```tsx
// Generate secure token for client portal
const generateClientToken = (requestId: string, clientEmail: string) => {
  const token = crypto.randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days
  
  return { token, expires };
};

// Validate token on each request
const validateClientToken = (token: string) => {
  const tokenData = db.tokens.find({ token });
  if (!tokenData || tokenData.expires < new Date()) {
    throw new Error('Invalid or expired token');
  }
  return tokenData;
};
```

---

## 📈 Performance Tips

### Lazy Loading

```tsx
// Lazy load heavy components
const DocumentVersionControl = lazy(() => 
  import('@/components/client-requests/DocumentVersionControl')
);

// Use with Suspense
<Suspense fallback={<Spinner />}>
  <DocumentVersionControl {...props} />
</Suspense>
```

### Memoization

```tsx
// Memoize filtered/sorted data
const filteredRequests = useMemo(() => {
  return requests.filter(r => 
    r.status === filters.status &&
    r.clientName.includes(filters.search)
  );
}, [requests, filters]);
```

---

## 🧪 Testing Examples

### Unit Testing

```tsx
import { render, fireEvent } from '@testing-library/react';
import { ClientDataRequestForm } from '@/components/client-requests';

test('creates request with required fields', () => {
  const handleSubmit = jest.fn();
  const { getByText, getByLabelText } = render(
    <ClientDataRequestForm onSubmit={handleSubmit} />
  );

  fireEvent.change(getByLabelText('Client'), { target: { value: 'ACME Corp' } });
  fireEvent.change(getByLabelText('Due Date'), { target: { value: '2025-01-15' } });
  fireEvent.click(getByText('Send Request'));

  expect(handleSubmit).toHaveBeenCalledWith(
    expect.objectContaining({
      clientName: 'ACME Corp',
      dueDate: '2025-01-15'
    })
  );
});
```

---

## 🎓 Training Resources

1. **For Auditors**:
   - [Creating Effective Requests](#)
   - [Using Quality Checklists](#)
   - [Managing Extensions](#)
   - [Bulk Operations Guide](#)

2. **For Clients**:
   - [Uploading Documents](#)
   - [Mobile Upload Guide](#)
   - [Requesting Extensions](#)
   - [FAQ](#)

---

## 🆘 Troubleshooting

### Common Issues

**Issue**: Upload fails on mobile
- **Solution**: Check camera permissions in browser settings

**Issue**: Format validation error
- **Solution**: Ensure file extension matches (e.g., .pdf for PDF)

**Issue**: Export doesn't download
- **Solution**: Check browser popup blocker settings

**Issue**: Reminder emails not sending
- **Solution**: Verify reminder settings are enabled and email config is correct

---

## 📞 Support

For implementation help or questions:
- Check [CLIENT_REQUEST_MODULE_GUIDE.md](CLIENT_REQUEST_MODULE_GUIDE.md) for detailed docs
- Review [AUDITOR_PAIN_POINTS_SOLUTION.md](AUDITOR_PAIN_POINTS_SOLUTION.md) for feature overview
- See component source code for inline documentation

---

**Version**: 1.0  
**Last Updated**: December 20, 2025  
**Components**: 10 core + utilities  
**Lines of Code**: 3,600+  
**Status**: Production Ready ✅
