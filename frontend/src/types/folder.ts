// Intelligent Folder System Types

export type FolderType = 
  | 'project-root'
  | 'admin'
  | 'planning'
  | 'fieldwork'
  | 'reporting'
  | 'archive'
  | 'audit-area'
  | 'workpaper';

export type DocumentStatus = 
  | 'draft'
  | 'in-progress'
  | 'submitted'
  | 'under-review'
  | 'approved'
  | 'locked';

export interface TeamMember {
  id: string;
  name: string;
  role: 'auditor' | 'manager' | 'partner';
  avatar?: string;
}

export interface Document {
  id: string;
  name: string;
  type: 'pdf' | 'excel' | 'word' | 'image' | 'other';
  size: number; // bytes
  uploadedBy: TeamMember;
  uploadedAt: Date;
  modifiedAt: Date;
  status: DocumentStatus;
  version: number;
  assignedTo?: TeamMember;
  reviewedBy?: TeamMember;
  reviewNotes?: string;
  tags?: string[];
  isLocked?: boolean;
}

export interface Folder {
  id: string;
  name: string;
  type: FolderType;
  icon: string;
  description?: string;
  assignedTo?: TeamMember;
  reviewedBy?: TeamMember;
  parentId?: string;
  children?: Folder[];
  documents?: Document[];
  createdAt: Date;
  modifiedAt: Date;
  isLocked?: boolean;
  completionPercentage?: number;
  color?: string;
}

export interface AuditProject {
  id: string;
  name: string;
  client: string;
  period: string;
  status: 'planning' | 'fieldwork' | 'reporting' | 'completed';
  startDate: Date;
  endDate: Date;
  teamLead: TeamMember;
  team: TeamMember[];
  rootFolder: Folder;
}

export interface FolderPermissions {
  canView: boolean;
  canEdit: boolean;
  canUpload: boolean;
  canDelete: boolean;
  canAssign: boolean;
  canReview: boolean;
  canLock: boolean;
}

// Workpaper reference codes
export const WORKPAPER_CODES = {
  cash: 'C',
  accountsReceivable: 'AR',
  inventory: 'I',
  fixedAssets: 'FA',
  accountsPayable: 'AP',
  accruals: 'AC',
  debt: 'D',
  equity: 'E',
  revenue: 'R',
  expenses: 'EX',
  tax: 'T',
};

// Folder templates
export const FOLDER_TEMPLATES = {
  projectAdmin: {
    name: '00_Project Admin',
    type: 'admin' as FolderType,
    icon: '📋',
    color: 'blue',
    defaultDocuments: [
      'Engagement Letter (Signed)',
      'Client Information',
      'Team Assignments',
      'Timeline & Budget',
    ],
  },
  planning: {
    name: '01_Planning',
    type: 'planning' as FolderType,
    icon: '📝',
    color: 'green',
    defaultDocuments: [
      'Risk Assessment',
      'Audit Strategy',
      'Materiality Calculation',
      'Planning Memo',
    ],
  },
  fieldwork: {
    name: '02_Fieldwork',
    type: 'fieldwork' as FolderType,
    icon: '🔍',
    color: 'purple',
    defaultAreas: [
      { name: 'Cash & Bank', code: 'C', icon: '💰' },
      { name: 'Accounts Receivable', code: 'AR', icon: '📊' },
      { name: 'Inventory', code: 'I', icon: '📦' },
      { name: 'Fixed Assets', code: 'FA', icon: '🏢' },
      { name: 'Accounts Payable', code: 'AP', icon: '💳' },
      { name: 'Debt', code: 'D', icon: '💵' },
      { name: 'Equity', code: 'E', icon: '📈' },
      { name: 'Revenue', code: 'R', icon: '💸' },
      { name: 'Expenses', code: 'EX', icon: '📉' },
    ],
  },
  reporting: {
    name: '03_Reporting',
    type: 'reporting' as FolderType,
    icon: '📄',
    color: 'orange',
    defaultDocuments: [
      'Draft Financial Statements',
      'Audit Opinion',
      'Management Letter',
      'Final Reports',
    ],
  },
  archive: {
    name: '04_Archive',
    type: 'archive' as FolderType,
    icon: '🗄️',
    color: 'gray',
    description: 'Completed & Locked Files',
  },
};
