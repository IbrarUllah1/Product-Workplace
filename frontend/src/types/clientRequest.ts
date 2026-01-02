// Client Data Request Types

export type RequestPriority = 'high' | 'medium' | 'low';
export type RequestStatus = 'draft' | 'sent' | 'in-progress' | 'partially-received' | 'complete' | 'overdue' | 'cancelled';
export type DocumentFormat = 'pdf' | 'excel' | 'word' | 'scanned' | 'any';
export type ReminderFrequency = 'daily' | 'every-2-days' | 'weekly';
export type EscalationAction = 'send-reminder' | 'call-client' | 'escalate-management' | 'reschedule-meeting' | 'update-risk';

export interface Client {
  id: string;
  name: string;
  contactPerson: string;
  contactEmail: string;
  contactPhone?: string;
  industry?: string;
  responseScore?: number; // 0-100 based on history
  averageResponseTime?: number; // in days
}

export interface RequestItem {
  id: string;
  title: string;
  description: string;
  format: DocumentFormat[];
  notes?: string;
  required: boolean;
  status: 'pending' | 'received' | 'rejected' | 'clarification-needed';
  receivedDate?: string;
  receivedDocuments?: string[]; // Document IDs
  qualityScore?: number; // 0-100
  completenessCheck?: boolean;
}

export interface ReminderSettings {
  enabled: boolean;
  daysBeforeDeadline: number[]; // e.g., [7, 3, 1]
  onDueDate: boolean;
  daysAfterOverdue: number[]; // e.g., [1, 2, 3]
  frequency: ReminderFrequency;
  escalateTo?: string; // User ID
  escalateAfterReminders: number;
  pauseDuringHolidays: boolean;
  timeOfDay?: string; // e.g., "10:00 AM"
}

export interface FollowUpAction {
  action: EscalationAction;
  triggerAfterDays: number;
  autoCreateTask: boolean;
  notifyUsers: string[]; // User IDs
}

export interface Communication {
  id: string;
  requestId: string;
  type: 'email' | 'sms' | 'phone' | 'meeting' | 'message';
  direction: 'sent' | 'received';
  from: string;
  to: string[];
  subject?: string;
  message: string;
  timestamp: string;
  read?: boolean;
  response?: string;
}

export interface ClientDataRequest {
  id: string;
  requestNumber: string; // e.g., "AUD-2025-012"
  title: string;
  clientId: string;
  client: Client;
  description: string;
  priority: RequestPriority;
  status: RequestStatus;
  dueDate: string;
  dueTime?: string;
  assignedTo: string; // Client contact person ID
  ccUsers: string[]; // Additional recipients
  items: RequestItem[];
  reminderSettings: ReminderSettings;
  followUpActions: FollowUpAction[];
  communications: Communication[];
  createdBy: string; // Auditor ID
  createdAt: string;
  updatedAt: string;
  sentAt?: string;
  completedAt?: string;
  projectId: string;
  auditPhase?: string;
  templateId?: string;
  extensionRequests?: ExtensionRequest[];
  analytics?: RequestAnalytics;
}

export interface ExtensionRequest {
  id: string;
  requestedBy: string;
  requestedDate: string;
  originalDeadline: string;
  newDeadline: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  approvedBy?: string;
  approvedDate?: string;
}

export interface RequestAnalytics {
  totalItems: number;
  receivedItems: number;
  pendingItems: number;
  progressPercentage: number;
  daysUntilDue: number;
  remindersSent: number;
  extensionsRequested: number;
  averageItemResponseTime?: number;
  clientResponsiveness?: 'excellent' | 'good' | 'fair' | 'poor';
}

export interface RequestTemplate {
  id: string;
  name: string;
  description: string;
  category: 'financial-audit' | 'inventory' | 'controls' | 'tax' | 'payroll' | 'custom';
  items: Omit<RequestItem, 'id' | 'status' | 'receivedDate' | 'receivedDocuments'>[];
  defaultPriority: RequestPriority;
  estimatedDays: number; // How long clients typically need
  usageCount: number;
  createdBy: string;
  createdAt: string;
  lastUsed?: string;
}

export interface ClientPortalUpload {
  id: string;
  requestId: string;
  requestItemId: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  uploadedAt: string;
  uploadedBy: string; // Client user
  encrypted: boolean;
  virusScan?: 'pending' | 'clean' | 'threat';
  ocrProcessed?: boolean;
  qualityChecks?: {
    readable: boolean;
    complete: boolean;
    signed?: boolean;
    dated?: boolean;
  };
}

export interface RequestDashboardFilters {
  status?: RequestStatus[];
  priority?: RequestPriority[];
  clientId?: string;
  dateRange?: {
    start: string;
    end: string;
  };
  overdueOnly?: boolean;
  assignedTo?: string;
  searchQuery?: string;
}

export interface RequestStats {
  total: number;
  active: number;
  overdue: number;
  completed: number;
  averageResponseTime: number; // days
  completionRate: number; // percentage
  clientResponsiveness: {
    [clientId: string]: number; // score 0-100
  };
}
