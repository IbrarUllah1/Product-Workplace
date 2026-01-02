// Core Workflow Types - End-to-End Audit Process

export type WorkflowRole = 'client' | 'team-member' | 'job-incharge' | 'manager' | 'partner';

export type TaskStatus = 
  | 'assigned' 
  | 'in-progress' 
  | 'submitted-to-incharge'
  | 'incharge-review'
  | 'submitted-to-manager' 
  | 'manager-review'
  | 'submitted-to-partner'
  | 'partner-review'
  | 'approved' 
  | 'rejected' 
  | 'revision-requested'
  | 'on-hold';

export type ProjectStatus = 'planning' | 'fieldwork' | 'review' | 'partner-review' | 'reporting' | 'completed' | 'archived';

export type DocumentType = 'bank-statement' | 'invoice' | 'contract' | 'financial-statement' | 'workpaper' | 'report' | 'other';

export interface WorkflowUser {
  id: string;
  name: string;
  email: string;
  role: WorkflowRole;
  avatar?: string;
  utilization?: number; // 0-100%
  expertise?: string[];
}

export interface QualityMetrics {
  reviewScore: number; // 1-5
  completeness: number; // 0-100%
  accuracy: number; // 0-100%
  timeliness: number; // 0-100%
  reworkRequired: boolean;
}

export interface WorkflowUser {
  id: string;
  name: string;
  email: string;
  role: WorkflowRole;
  avatar?: string;
}

export interface WorkflowTask {
  id: string;
  title: string;
  description: string;
  auditArea: string;
  assignedTo: WorkflowUser;
  assignedBy: WorkflowUser;
  jobIncharge?: WorkflowUser; // Job Incharge responsible for this task
  reviewedBy?: WorkflowUser;
  status: TaskStatus;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate: Date;
  createdAt: Date;
  submittedAt?: Date;
  reviewedAt?: Date;
  approvedAt?: Date;
  startedAt?: Date;
  completedAt?: Date;
  timeSpent: number; // minutes
  estimatedTime: number; // minutes
  attachments: WorkflowAttachment[];
  comments: WorkflowComment[];
  reviewNotes?: string;
  revisionHistory: TaskRevision[];
  folderId?: string; // Link to project folder
  qualityMetrics?: QualityMetrics;
  isBlocking: boolean; // Blocks other tasks
  dependencies: string[]; // Task IDs
  parentTaskId?: string; // For subtasks
  subtasks?: WorkflowTask[]; // Subtasks created by Job Incharge
  scope?: string; // Detailed scope of work
  reviewChain?: ReviewChainStep[]; // Track review at each level
}

export interface TaskRevision {
  id: string;
  requestedBy: WorkflowUser;
  requestedAt: Date;
  reason: string;
  resolved: boolean;
  resolvedAt?: Date;
}

export interface ReviewChainStep {
  level: 'team-member' | 'job-incharge' | 'manager' | 'partner';
  reviewer: WorkflowUser;
  status: 'pending' | 'approved' | 'rejected' | 'revision-requested';
  reviewedAt?: Date;
  notes?: string;
  timeSpent?: number;
}

export interface WorkflowAttachment {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedBy: WorkflowUser;
  uploadedAt: Date;
  url: string;
}

export interface WorkflowComment {
  id: string;
  text: string;
  author: WorkflowUser;
  createdAt: Date;
  isInternal: boolean; // false = visible to client
}

export interface AuditProject {
  id: string;
  name: string;
  client: WorkflowUser;
  manager: WorkflowUser;
  partner: WorkflowUser;
  team: WorkflowUser[];
  status: ProjectStatus;
  startDate: Date;
  endDate: Date;
  progress: number; // 0-100
  folders: ProjectFolder[];
  tasks: WorkflowTask[];
  budget: ProjectBudget;
  riskAssessment: RiskLevel;
  clientSatisfaction: number; // 1-5
  completionChecks?: CompletionCheck[];
}

export interface ProjectBudget {
  estimated: number;
  actual: number;
  variance: number;
  hoursByRole: Record<WorkflowRole, number>;
  realization: number; // percentage
}

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';

export interface CompletionCheck {
  id: string;
  name: string;
  completed: boolean;
  completedBy?: WorkflowUser;
  completedAt?: Date;
}

export interface ProjectFolder {
  id: string;
  name: string;
  parentId?: string;
  permissions: FolderPermissions;
  documents: FolderDocument[];
  color?: string;
  icon?: string;
}

export interface FolderPermissions {
  client: {
    canView: boolean;
    canUpload: boolean;
    canDownload: boolean;
  };
  teamMember: {
    canView: boolean;
    canEdit: boolean;
    canUpload: boolean;
    canDownload: boolean;
  };
  manager: {
    canView: boolean;
    canEdit: boolean;
    canUpload: boolean;
    canDelete: boolean;
    canReview: boolean;
  };
  partner: {
    fullAccess: boolean;
  };
}

export interface FolderDocument {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedBy: WorkflowUser;
  uploadedAt: Date;
  status: 'pending' | 'approved' | 'rejected';
  reviewNotes?: string;
  taskId?: string; // Link to task
}

export interface ClientRequest {
  id: string;
  title: string;
  description: string;
  dueDate: Date;
  status: 'pending' | 'uploaded' | 'reviewed' | 'approved';
  requestedBy: WorkflowUser;
  respondedBy?: WorkflowUser;
  documents: FolderDocument[];
  messages: WorkflowComment[];
}

// Workflow Actions
export type WorkflowAction =
  | { type: 'ASSIGN_TASK'; payload: { task: WorkflowTask } }
  | { type: 'START_TASK'; payload: { taskId: string; userId: string } }
  | { type: 'SUBMIT_TASK'; payload: { taskId: string; attachments: WorkflowAttachment[] } }
  | { type: 'REVIEW_TASK'; payload: { taskId: string; approved: boolean; notes: string } }
  | { type: 'UPLOAD_DOCUMENT'; payload: { folderId: string; document: FolderDocument } }
  | { type: 'REQUEST_CLIENT_DOC'; payload: { request: ClientRequest } }
  | { type: 'CLIENT_UPLOAD'; payload: { requestId: string; documents: FolderDocument[] } }
  | { type: 'SEND_MESSAGE'; payload: { recipientId: string; message: WorkflowComment } };

// Default Folder Template
export const DEFAULT_PROJECT_FOLDERS: Omit<ProjectFolder, 'id'>[] = [
  {
    name: '00_Client Documents',
    permissions: {
      client: { canView: true, canUpload: true, canDownload: true },
      teamMember: { canView: true, canEdit: false, canUpload: false, canDownload: true },
      manager: { canView: true, canEdit: true, canUpload: true, canDelete: false, canReview: true },
      partner: { fullAccess: true }
    },
    documents: [],
    color: 'blue',
    icon: '📁'
  },
  {
    name: '01_Workpapers',
    permissions: {
      client: { canView: false, canUpload: false, canDownload: false },
      teamMember: { canView: true, canEdit: true, canUpload: true, canDownload: true },
      manager: { canView: true, canEdit: true, canUpload: true, canDelete: true, canReview: true },
      partner: { fullAccess: true }
    },
    documents: [],
    color: 'green',
    icon: '📝'
  },
  {
    name: '02_Reports',
    permissions: {
      client: { canView: true, canUpload: false, canDownload: true },
      teamMember: { canView: true, canEdit: false, canUpload: false, canDownload: true },
      manager: { canView: true, canEdit: true, canUpload: true, canDelete: false, canReview: true },
      partner: { fullAccess: true }
    },
    documents: [],
    color: 'orange',
    icon: '📄'
  },
  {
    name: '03_Communication',
    permissions: {
      client: { canView: true, canUpload: true, canDownload: true },
      teamMember: { canView: true, canEdit: true, canUpload: true, canDownload: true },
      manager: { canView: true, canEdit: true, canUpload: true, canDelete: true, canReview: true },
      partner: { fullAccess: true }
    },
    documents: [],
    color: 'purple',
    icon: '💬'
  }
];
