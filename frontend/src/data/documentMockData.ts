// Document Management Types and Mock Data

export type DocumentType = 'pdf' | 'excel' | 'word' | 'image' | 'csv' | 'other';
export type DocumentCategory = 'cash' | 'receivables' | 'inventory' | 'fixed-assets' | 'payables' | 'revenue' | 'expenses' | 'other';
export type DocumentStatus = 'draft' | 'pending-review' | 'approved' | 'rejected';

export interface DocumentVersion {
  version: number;
  uploadedBy: { id: string; name: string };
  uploadedAt: string;
  fileSize: number;
  changes?: string;
  filePath: string;
}

export interface DocumentComment {
  id: string;
  author: { id: string; name: string };
  text: string;
  createdAt: string;
  isResolved?: boolean;
}

export interface AuditDocument {
  id: string;
  name: string;
  type: DocumentType;
  category: DocumentCategory;
  description?: string;
  fileSize: number;
  uploadedBy: { id: string; name: string };
  uploadedAt: string;
  lastModified: string;
  status: DocumentStatus;
  tags: string[];
  versions: DocumentVersion[];
  comments: DocumentComment[];
  linkedToTasks?: string[];
  linkedToFindings?: string[];
  thumbnailUrl?: string;
  fileUrl: string;
  isStarred?: boolean;
  ocrText?: string;
  currentVersion: number;
}

// Mock Documents
export const mockDocuments: AuditDocument[] = [
  {
    id: 'doc-1',
    name: 'Bank_Statement_December_2025.pdf',
    type: 'pdf',
    category: 'cash',
    description: 'December 2025 bank statement for main operating account',
    fileSize: 2456789,
    uploadedBy: { id: '1', name: 'Sarah Johnson' },
    uploadedAt: 'Dec 15, 2025',
    lastModified: 'Dec 15, 2025',
    status: 'approved',
    tags: ['bank-statement', 'december', 'operating-account'],
    currentVersion: 1,
    versions: [
      {
        version: 1,
        uploadedBy: { id: '1', name: 'Sarah Johnson' },
        uploadedAt: 'Dec 15, 2025',
        fileSize: 2456789,
        filePath: '/documents/bank-statement-dec.pdf'
      }
    ],
    comments: [
      {
        id: 'c1-1',
        author: { id: '2', name: 'Michael Chen' },
        text: 'Reconciliation complete. No outstanding items.',
        createdAt: '2 hours ago',
        isResolved: true
      }
    ],
    linkedToTasks: ['task-1'],
    fileUrl: '/mock/bank-statement.pdf',
    isStarred: true,
    ocrText: 'BANK STATEMENT - December 2025\nAccount: 1234567890\nOpening Balance: $125,450.00...'
  },
  {
    id: 'doc-2',
    name: 'ABC_Corp_Contract_2025.pdf',
    type: 'pdf',
    category: 'receivables',
    description: 'Master service agreement with ABC Corporation',
    fileSize: 1234567,
    uploadedBy: { id: '3', name: 'Emily Rodriguez' },
    uploadedAt: 'Dec 12, 2025',
    lastModified: 'Dec 14, 2025',
    status: 'approved',
    tags: ['contract', 'abc-corp', 'revenue'],
    currentVersion: 2,
    versions: [
      {
        version: 2,
        uploadedBy: { id: '3', name: 'Emily Rodriguez' },
        uploadedAt: 'Dec 14, 2025',
        fileSize: 1234567,
        changes: 'Updated signature page',
        filePath: '/documents/abc-contract-v2.pdf'
      },
      {
        version: 1,
        uploadedBy: { id: '3', name: 'Emily Rodriguez' },
        uploadedAt: 'Dec 12, 2025',
        fileSize: 1198234,
        filePath: '/documents/abc-contract-v1.pdf'
      }
    ],
    comments: [
      {
        id: 'c2-1',
        author: { id: '1', name: 'Sarah Johnson' },
        text: '@Emily Rodriguez - Please verify the revenue recognition terms on page 5',
        createdAt: '1 day ago'
      },
      {
        id: 'c2-2',
        author: { id: '3', name: 'Emily Rodriguez' },
        text: 'Verified. Terms are compliant with ASC 606.',
        createdAt: '20 hours ago',
        isResolved: true
      }
    ],
    linkedToTasks: ['task-8'],
    fileUrl: '/mock/abc-contract.pdf',
    isStarred: false
  },
  {
    id: 'doc-3',
    name: 'Inventory_Count_Sheet_Q4.xlsx',
    type: 'excel',
    category: 'inventory',
    description: 'Q4 2025 physical inventory count results',
    fileSize: 456789,
    uploadedBy: { id: '4', name: 'David Kim' },
    uploadedAt: 'Dec 13, 2025',
    lastModified: 'Dec 17, 2025',
    status: 'pending-review',
    tags: ['inventory', 'count-sheet', 'q4'],
    currentVersion: 3,
    versions: [
      {
        version: 3,
        uploadedBy: { id: '4', name: 'David Kim' },
        uploadedAt: 'Dec 17, 2025',
        fileSize: 456789,
        changes: 'Added variance analysis',
        filePath: '/documents/inventory-count-v3.xlsx'
      },
      {
        version: 2,
        uploadedBy: { id: '4', name: 'David Kim' },
        uploadedAt: 'Dec 15, 2025',
        fileSize: 445678,
        changes: 'Updated counts for warehouse B',
        filePath: '/documents/inventory-count-v2.xlsx'
      },
      {
        version: 1,
        uploadedBy: { id: '4', name: 'David Kim' },
        uploadedAt: 'Dec 13, 2025',
        fileSize: 434567,
        filePath: '/documents/inventory-count-v1.xlsx'
      }
    ],
    comments: [
      {
        id: 'c3-1',
        author: { id: '1', name: 'Sarah Johnson' },
        text: 'Need to verify the variances in SKU categories 100-150',
        createdAt: '3 hours ago'
      }
    ],
    linkedToTasks: ['task-9', 'task-10'],
    linkedToFindings: ['finding-3'],
    fileUrl: '/mock/inventory-count.xlsx',
    isStarred: true
  },
  {
    id: 'doc-4',
    name: 'Fixed_Asset_Register_2025.xlsx',
    type: 'excel',
    category: 'fixed-assets',
    description: 'Comprehensive fixed asset register with depreciation schedules',
    fileSize: 789012,
    uploadedBy: { id: '2', name: 'Michael Chen' },
    uploadedAt: 'Dec 10, 2025',
    lastModified: 'Dec 10, 2025',
    status: 'approved',
    tags: ['fixed-assets', 'depreciation', 'register'],
    currentVersion: 1,
    versions: [
      {
        version: 1,
        uploadedBy: { id: '2', name: 'Michael Chen' },
        uploadedAt: 'Dec 10, 2025',
        fileSize: 789012,
        filePath: '/documents/asset-register.xlsx'
      }
    ],
    comments: [],
    linkedToTasks: ['task-11'],
    fileUrl: '/mock/asset-register.xlsx',
    isStarred: false
  },
  {
    id: 'doc-5',
    name: 'AP_Aging_Report_Dec2025.pdf',
    type: 'pdf',
    category: 'payables',
    description: 'Accounts payable aging report as of December 31, 2025',
    fileSize: 345678,
    uploadedBy: { id: '3', name: 'Emily Rodriguez' },
    uploadedAt: 'Dec 16, 2025',
    lastModified: 'Dec 16, 2025',
    status: 'pending-review',
    tags: ['payables', 'aging', 'december'],
    currentVersion: 1,
    versions: [
      {
        version: 1,
        uploadedBy: { id: '3', name: 'Emily Rodriguez' },
        uploadedAt: 'Dec 16, 2025',
        fileSize: 345678,
        filePath: '/documents/ap-aging-dec.pdf'
      }
    ],
    comments: [
      {
        id: 'c5-1',
        author: { id: '2', name: 'Michael Chen' },
        text: 'Pending verification of three large items over 90 days old',
        createdAt: '1 hour ago'
      }
    ],
    linkedToTasks: ['task-12'],
    linkedToFindings: ['finding-5'],
    fileUrl: '/mock/ap-aging.pdf',
    isStarred: false
  },
  {
    id: 'doc-6',
    name: 'Revenue_Recognition_Analysis.xlsx',
    type: 'excel',
    category: 'revenue',
    description: 'Detailed revenue recognition analysis per ASC 606',
    fileSize: 567890,
    uploadedBy: { id: '3', name: 'Emily Rodriguez' },
    uploadedAt: 'Dec 11, 2025',
    lastModified: 'Dec 14, 2025',
    status: 'approved',
    tags: ['revenue', 'asc-606', 'recognition'],
    currentVersion: 2,
    versions: [
      {
        version: 2,
        uploadedBy: { id: '3', name: 'Emily Rodriguez' },
        uploadedAt: 'Dec 14, 2025',
        fileSize: 567890,
        changes: 'Added Q4 contract analysis',
        filePath: '/documents/revenue-analysis-v2.xlsx'
      },
      {
        version: 1,
        uploadedBy: { id: '3', name: 'Emily Rodriguez' },
        uploadedAt: 'Dec 11, 2025',
        fileSize: 554321,
        filePath: '/documents/revenue-analysis-v1.xlsx'
      }
    ],
    comments: [
      {
        id: 'c6-1',
        author: { id: '1', name: 'Sarah Johnson' },
        text: 'Excellent analysis. All performance obligations properly identified.',
        createdAt: '2 days ago',
        isResolved: true
      }
    ],
    linkedToTasks: ['task-8'],
    fileUrl: '/mock/revenue-analysis.xlsx',
    isStarred: true
  },
  {
    id: 'doc-7',
    name: 'Expense_Report_Q4_2025.pdf',
    type: 'pdf',
    category: 'expenses',
    description: 'Quarterly expense report with variance analysis',
    fileSize: 432109,
    uploadedBy: { id: '4', name: 'David Kim' },
    uploadedAt: 'Dec 18, 2025',
    lastModified: 'Dec 18, 2025',
    status: 'draft',
    tags: ['expenses', 'q4', 'variance'],
    currentVersion: 1,
    versions: [
      {
        version: 1,
        uploadedBy: { id: '4', name: 'David Kim' },
        uploadedAt: 'Dec 18, 2025',
        fileSize: 432109,
        filePath: '/documents/expense-report-q4.pdf'
      }
    ],
    comments: [],
    linkedToTasks: ['task-13'],
    fileUrl: '/mock/expense-report.pdf',
    isStarred: false
  },
  {
    id: 'doc-8',
    name: 'AR_Confirmation_Responses.pdf',
    type: 'pdf',
    category: 'receivables',
    description: 'Customer confirmation responses for accounts receivable testing',
    fileSize: 876543,
    uploadedBy: { id: '1', name: 'Sarah Johnson' },
    uploadedAt: 'Dec 14, 2025',
    lastModified: 'Dec 14, 2025',
    status: 'approved',
    tags: ['receivables', 'confirmations', 'testing'],
    currentVersion: 1,
    versions: [
      {
        version: 1,
        uploadedBy: { id: '1', name: 'Sarah Johnson' },
        uploadedAt: 'Dec 14, 2025',
        fileSize: 876543,
        filePath: '/documents/ar-confirmations.pdf'
      }
    ],
    comments: [
      {
        id: 'c8-1',
        author: { id: '2', name: 'Michael Chen' },
        text: '95% response rate achieved. Three exceptions noted and resolved.',
        createdAt: '4 days ago',
        isResolved: true
      }
    ],
    linkedToTasks: ['task-7'],
    fileUrl: '/mock/ar-confirmations.pdf',
    isStarred: true
  },
  {
    id: 'doc-9',
    name: 'Audit_Checklist_2025.pdf',
    type: 'pdf',
    category: 'other',
    description: 'Comprehensive audit checklist with status tracking',
    fileSize: 234567,
    uploadedBy: { id: '1', name: 'Sarah Johnson' },
    uploadedAt: 'Dec 1, 2025',
    lastModified: 'Dec 18, 2025',
    status: 'pending-review',
    tags: ['checklist', 'planning', 'audit-program'],
    currentVersion: 5,
    versions: [
      {
        version: 5,
        uploadedBy: { id: '1', name: 'Sarah Johnson' },
        uploadedAt: 'Dec 18, 2025',
        fileSize: 234567,
        changes: 'Updated status for all sections through reporting',
        filePath: '/documents/checklist-v5.pdf'
      },
      {
        version: 4,
        uploadedBy: { id: '1', name: 'Sarah Johnson' },
        uploadedAt: 'Dec 15, 2025',
        fileSize: 232456,
        changes: 'Completed testing section',
        filePath: '/documents/checklist-v4.pdf'
      }
    ],
    comments: [
      {
        id: 'c9-1',
        author: { id: '3', name: 'Emily Rodriguez' },
        text: 'Revenue section complete. Moving to expenses.',
        createdAt: '1 day ago'
      }
    ],
    linkedToTasks: ['task-1', 'task-2', 'task-3'],
    fileUrl: '/mock/audit-checklist.pdf',
    isStarred: true
  },
  {
    id: 'doc-10',
    name: 'Management_Representation_Letter.pdf',
    type: 'pdf',
    category: 'other',
    description: 'Signed management representation letter',
    fileSize: 123456,
    uploadedBy: { id: '1', name: 'Sarah Johnson' },
    uploadedAt: 'Dec 19, 2025',
    lastModified: 'Dec 19, 2025',
    status: 'approved',
    tags: ['management-letter', 'signed', 'final'],
    currentVersion: 1,
    versions: [
      {
        version: 1,
        uploadedBy: { id: '1', name: 'Sarah Johnson' },
        uploadedAt: 'Dec 19, 2025',
        fileSize: 123456,
        filePath: '/documents/mgmt-rep-letter.pdf'
      }
    ],
    comments: [
      {
        id: 'c10-1',
        author: { id: '2', name: 'Michael Chen' },
        text: 'Received and reviewed. All representations appropriate.',
        createdAt: '30 minutes ago',
        isResolved: true
      }
    ],
    linkedToTasks: ['task-18'],
    fileUrl: '/mock/mgmt-letter.pdf',
    isStarred: true
  }
];

// Helper functions
export const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
};

export const getFileExtension = (filename: string): string => {
  return filename.split('.').pop()?.toLowerCase() || '';
};

export const isPreviewable = (type: DocumentType): boolean => {
  return ['pdf', 'image'].includes(type);
};

// Category and status labels
export const documentCategories: Record<DocumentCategory, string> = {
  'cash': 'Cash & Bank',
  'receivables': 'Accounts Receivable',
  'inventory': 'Inventory',
  'fixed-assets': 'Fixed Assets',
  'payables': 'Accounts Payable',
  'revenue': 'Revenue',
  'expenses': 'Expenses',
  'other': 'Other'
};

export const documentStatusLabels: Record<DocumentStatus, string> = {
  'draft': 'Draft',
  'pending-review': 'Pending Review',
  'approved': 'Approved',
  'rejected': 'Rejected'
};
