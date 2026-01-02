import { Document, Folder, DocumentVersion } from '../types/document';

// Mock folders for different audit areas
export const mockFolders: Folder[] = [
  {
    id: 'folder-1',
    name: 'Cash & Bank',
    parentId: null,
    auditArea: 'Cash',
    createdAt: '2024-01-15T10:00:00Z',
    color: '#10B981',
  },
  {
    id: 'folder-2',
    name: 'Receivables',
    parentId: null,
    auditArea: 'Receivables',
    createdAt: '2024-01-15T10:00:00Z',
    color: '#3B82F6',
  },
  {
    id: 'folder-3',
    name: 'Inventory',
    parentId: null,
    auditArea: 'Inventory',
    createdAt: '2024-01-15T10:00:00Z',
    color: '#8B5CF6',
  },
  {
    id: 'folder-4',
    name: 'Fixed Assets',
    parentId: null,
    auditArea: 'Fixed Assets',
    createdAt: '2024-01-15T10:00:00Z',
    color: '#F59E0B',
  },
  {
    id: 'folder-5',
    name: 'Payables',
    parentId: null,
    auditArea: 'Payables',
    createdAt: '2024-01-15T10:00:00Z',
    color: '#EF4444',
  },
  {
    id: 'folder-6',
    name: 'Revenue',
    parentId: null,
    auditArea: 'Revenue',
    createdAt: '2024-01-15T10:00:00Z',
    color: '#06B6D4',
  },
  // Subfolders
  {
    id: 'folder-1-1',
    name: 'Bank Reconciliations',
    parentId: 'folder-1',
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 'folder-1-2',
    name: 'Bank Confirmations',
    parentId: 'folder-1',
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 'folder-2-1',
    name: 'AR Aging',
    parentId: 'folder-2',
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 'folder-3-1',
    name: 'Physical Count',
    parentId: 'folder-3',
    createdAt: '2024-01-15T10:00:00Z',
  },
];

// Helper to create sample PDF data (small red rectangle as placeholder)
const createSamplePDF = (): string => {
  return 'data:application/pdf;base64,JVBERi0xLjQKJeLjz9MKMyAwIG9iago8PC9UeXBlL1BhZ2UvUGFyZW50IDIgMCBSL1Jlc291cmNlczw8L0ZvbnQ8PC9GMSA1IDAgUj4+Pj4vTWVkaWFCb3hbMCAwIDYxMiA3OTJdL0NvbnRlbnRzIDQgMCBSPj4KZW5kb2JqCjQgMCBvYmoKPDwvTGVuZ3RoIDQ0Pj4Kc3RyZWFtCkJUCi9GMSA0OCBUZgoxMCA3MDAgVGQKKFNhbXBsZSBQREYpIFRqCkVUCmVuZHN0cmVhbQplbmRvYmoKNSAwIG9iago8PC9UeXBlL0ZvbnQvU3VidHlwZS9UeXBlMS9CYXNlRm9udC9IZWx2ZXRpY2E+PgplbmRvYmoKMiAwIG9iago8PC9UeXBlL1BhZ2VzL0tpZHNbMyAwIFJdL0NvdW50IDE+PgplbmRvYmoKMSAwIG9iago8PC9UeXBlL0NhdGFsb2cvUGFnZXMgMiAwIFI+PgplbmRvYmoKNiAwIG9iago8PC9Qcm9kdWNlcihQREZUcm9uXHUwMDBhXHUwMDBhKS9DcmVhdGlvbkRhdGUoRDoyMDI0MDExNTEwMDAwMFopPj4KZW5kb2JqCnhyZWYKMCA3CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDIyMCAwMDAwMCBuIAowMDAwMDAwMTc5IDAwMDAwIG4gCjAwMDAwMDAwMDkgMDAwMDAgbiAKMDAwMDAwMDEwNiAwMDAwMCBuIAowMDAwMDAwMTU3IDAwMDAwIG4gCjAwMDAwMDAyNjkgMDAwMDAgbiAKdHJhaWxlcgo8PC9TaXplIDcvUm9vdCAxIDAgUi9JbmZvIDYgMCBSPj4Kc3RhcnR4cmVmCjM1MgolJUVPRgo=';
};

// Helper to create sample Excel data
const createSampleExcel = (): string => {
  return 'data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,UEsDBBQABgAIAAAAIQBi7p1oXgEAAJAEAAATAAgCW0NvbnRlbnRfVHlwZXNdLnhtbCCiBAIooAAC';
};

// Helper to create sample image
const createSampleImage = (): string => {
  // Small 100x100 blue square PNG
  return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
};

// Mock documents
export const mockDocuments: Document[] = [
  // Cash & Bank Documents
  {
    id: 'doc-1',
    name: 'Bank Reconciliation - January 2024.pdf',
    type: 'pdf',
    mimeType: 'application/pdf',
    folderId: 'folder-1-1',
    tags: ['Working Paper', 'Evidence'],
    auditArea: 'Cash',
    currentVersion: 2,
    versions: [
      {
        id: 'v-1-1',
        versionNumber: 1,
        fileData: createSamplePDF(),
        fileName: 'Bank Reconciliation - January 2024.pdf',
        fileSize: 145678,
        uploadedBy: 'Sarah Johnson',
        uploadedAt: '2024-01-20T09:30:00Z',
        comment: 'Initial draft',
      },
      {
        id: 'v-1-2',
        versionNumber: 2,
        fileData: createSamplePDF(),
        fileName: 'Bank Reconciliation - January 2024.pdf',
        fileSize: 148923,
        uploadedBy: 'John Smith',
        uploadedAt: '2024-01-22T14:20:00Z',
        comment: 'Updated with client adjustments',
      },
    ],
    createdAt: '2024-01-20T09:30:00Z',
    updatedAt: '2024-01-22T14:20:00Z',
    createdBy: 'Sarah Johnson',
    size: 148923,
  },
  {
    id: 'doc-2',
    name: 'Bank Confirmation Letter.pdf',
    type: 'pdf',
    mimeType: 'application/pdf',
    folderId: 'folder-1-2',
    tags: ['Evidence', 'Correspondence'],
    auditArea: 'Cash',
    currentVersion: 1,
    versions: [
      {
        id: 'v-2-1',
        versionNumber: 1,
        fileData: createSamplePDF(),
        fileName: 'Bank Confirmation Letter.pdf',
        fileSize: 89456,
        uploadedBy: 'Sarah Johnson',
        uploadedAt: '2024-01-18T11:00:00Z',
      },
    ],
    createdAt: '2024-01-18T11:00:00Z',
    updatedAt: '2024-01-18T11:00:00Z',
    createdBy: 'Sarah Johnson',
    size: 89456,
  },
  
  // Receivables Documents
  {
    id: 'doc-3',
    name: 'AR Aging Report - Q1 2024.xlsx',
    type: 'excel',
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    folderId: 'folder-2-1',
    tags: ['Working Paper', 'Evidence'],
    auditArea: 'Receivables',
    currentVersion: 1,
    versions: [
      {
        id: 'v-3-1',
        versionNumber: 1,
        fileData: createSampleExcel(),
        fileName: 'AR Aging Report - Q1 2024.xlsx',
        fileSize: 234567,
        uploadedBy: 'Mike Chen',
        uploadedAt: '2024-01-25T10:15:00Z',
      },
    ],
    createdAt: '2024-01-25T10:15:00Z',
    updatedAt: '2024-01-25T10:15:00Z',
    createdBy: 'Mike Chen',
    size: 234567,
  },
  {
    id: 'doc-4',
    name: 'Customer Confirmation Summary.xlsx',
    type: 'excel',
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    folderId: 'folder-2',
    tags: ['Working Paper', 'Evidence'],
    auditArea: 'Receivables',
    currentVersion: 3,
    versions: [
      {
        id: 'v-4-1',
        versionNumber: 1,
        fileData: createSampleExcel(),
        fileName: 'Customer Confirmation Summary.xlsx',
        fileSize: 156789,
        uploadedBy: 'Mike Chen',
        uploadedAt: '2024-01-16T13:00:00Z',
      },
      {
        id: 'v-4-2',
        versionNumber: 2,
        fileData: createSampleExcel(),
        fileName: 'Customer Confirmation Summary.xlsx',
        fileSize: 167890,
        uploadedBy: 'Mike Chen',
        uploadedAt: '2024-01-19T09:45:00Z',
        comment: 'Added 15 more confirmations',
      },
      {
        id: 'v-4-3',
        versionNumber: 3,
        fileData: createSampleExcel(),
        fileName: 'Customer Confirmation Summary.xlsx',
        fileSize: 178901,
        uploadedBy: 'Sarah Johnson',
        uploadedAt: '2024-01-24T16:30:00Z',
        comment: 'Final review complete',
      },
    ],
    createdAt: '2024-01-16T13:00:00Z',
    updatedAt: '2024-01-24T16:30:00Z',
    createdBy: 'Mike Chen',
    size: 178901,
  },

  // Inventory Documents
  {
    id: 'doc-5',
    name: 'Inventory Count Sheet - Warehouse A.pdf',
    type: 'pdf',
    mimeType: 'application/pdf',
    folderId: 'folder-3-1',
    tags: ['Evidence', 'Working Paper'],
    auditArea: 'Inventory',
    currentVersion: 1,
    versions: [
      {
        id: 'v-5-1',
        versionNumber: 1,
        fileData: createSamplePDF(),
        fileName: 'Inventory Count Sheet - Warehouse A.pdf',
        fileSize: 445678,
        uploadedBy: 'Emma Davis',
        uploadedAt: '2024-01-21T08:00:00Z',
      },
    ],
    createdAt: '2024-01-21T08:00:00Z',
    updatedAt: '2024-01-21T08:00:00Z',
    createdBy: 'Emma Davis',
    size: 445678,
  },
  {
    id: 'doc-6',
    name: 'Warehouse Photo - Section B.jpg',
    type: 'image',
    mimeType: 'image/jpeg',
    folderId: 'folder-3-1',
    tags: ['Evidence'],
    auditArea: 'Inventory',
    currentVersion: 1,
    versions: [
      {
        id: 'v-6-1',
        versionNumber: 1,
        fileData: createSampleImage(),
        fileName: 'Warehouse Photo - Section B.jpg',
        fileSize: 2345678,
        uploadedBy: 'Emma Davis',
        uploadedAt: '2024-01-21T09:30:00Z',
      },
    ],
    createdAt: '2024-01-21T09:30:00Z',
    updatedAt: '2024-01-21T09:30:00Z',
    createdBy: 'Emma Davis',
    size: 2345678,
  },
  {
    id: 'doc-7',
    name: 'Inventory Valuation Report.xlsx',
    type: 'excel',
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    folderId: 'folder-3',
    tags: ['Working Paper', 'Report'],
    auditArea: 'Inventory',
    currentVersion: 2,
    versions: [
      {
        id: 'v-7-1',
        versionNumber: 1,
        fileData: createSampleExcel(),
        fileName: 'Inventory Valuation Report.xlsx',
        fileSize: 567890,
        uploadedBy: 'Emma Davis',
        uploadedAt: '2024-01-23T11:00:00Z',
      },
      {
        id: 'v-7-2',
        versionNumber: 2,
        fileData: createSampleExcel(),
        fileName: 'Inventory Valuation Report.xlsx',
        fileSize: 578901,
        uploadedBy: 'John Smith',
        uploadedAt: '2024-01-26T14:15:00Z',
        comment: 'Corrected unit costs',
      },
    ],
    createdAt: '2024-01-23T11:00:00Z',
    updatedAt: '2024-01-26T14:15:00Z',
    createdBy: 'Emma Davis',
    size: 578901,
  },

  // Fixed Assets Documents
  {
    id: 'doc-8',
    name: 'Fixed Assets Register 2024.xlsx',
    type: 'excel',
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    folderId: 'folder-4',
    tags: ['Client Document', 'Evidence'],
    auditArea: 'Fixed Assets',
    currentVersion: 1,
    versions: [
      {
        id: 'v-8-1',
        versionNumber: 1,
        fileData: createSampleExcel(),
        fileName: 'Fixed Assets Register 2024.xlsx',
        fileSize: 678901,
        uploadedBy: 'David Lee',
        uploadedAt: '2024-01-17T10:00:00Z',
      },
    ],
    createdAt: '2024-01-17T10:00:00Z',
    updatedAt: '2024-01-17T10:00:00Z',
    createdBy: 'David Lee',
    size: 678901,
  },
  {
    id: 'doc-9',
    name: 'Depreciation Schedule.pdf',
    type: 'pdf',
    mimeType: 'application/pdf',
    folderId: 'folder-4',
    tags: ['Working Paper'],
    auditArea: 'Fixed Assets',
    currentVersion: 1,
    versions: [
      {
        id: 'v-9-1',
        versionNumber: 1,
        fileData: createSamplePDF(),
        fileName: 'Depreciation Schedule.pdf',
        fileSize: 123456,
        uploadedBy: 'David Lee',
        uploadedAt: '2024-01-19T15:30:00Z',
      },
    ],
    createdAt: '2024-01-19T15:30:00Z',
    updatedAt: '2024-01-19T15:30:00Z',
    createdBy: 'David Lee',
    size: 123456,
  },

  // Payables Documents
  {
    id: 'doc-10',
    name: 'AP Aging Analysis.xlsx',
    type: 'excel',
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    folderId: 'folder-5',
    tags: ['Working Paper', 'Evidence'],
    auditArea: 'Payables',
    currentVersion: 1,
    versions: [
      {
        id: 'v-10-1',
        versionNumber: 1,
        fileData: createSampleExcel(),
        fileName: 'AP Aging Analysis.xlsx',
        fileSize: 234567,
        uploadedBy: 'Lisa Brown',
        uploadedAt: '2024-01-24T12:00:00Z',
      },
    ],
    createdAt: '2024-01-24T12:00:00Z',
    updatedAt: '2024-01-24T12:00:00Z',
    createdBy: 'Lisa Brown',
    size: 234567,
  },

  // Revenue Documents
  {
    id: 'doc-11',
    name: 'Revenue Recognition Memo.pdf',
    type: 'pdf',
    mimeType: 'application/pdf',
    folderId: 'folder-6',
    tags: ['Memo', 'Working Paper'],
    auditArea: 'Revenue',
    currentVersion: 2,
    versions: [
      {
        id: 'v-11-1',
        versionNumber: 1,
        fileData: createSamplePDF(),
        fileName: 'Revenue Recognition Memo.pdf',
        fileSize: 98765,
        uploadedBy: 'James Wilson',
        uploadedAt: '2024-01-22T09:00:00Z',
      },
      {
        id: 'v-11-2',
        versionNumber: 2,
        fileData: createSamplePDF(),
        fileName: 'Revenue Recognition Memo.pdf',
        fileSize: 102345,
        uploadedBy: 'Sarah Johnson',
        uploadedAt: '2024-01-25T11:30:00Z',
        comment: 'Added partner review comments',
      },
    ],
    createdAt: '2024-01-22T09:00:00Z',
    updatedAt: '2024-01-25T11:30:00Z',
    createdBy: 'James Wilson',
    size: 102345,
  },
  {
    id: 'doc-12',
    name: 'Sales Analytics Dashboard.xlsx',
    type: 'excel',
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    folderId: 'folder-6',
    tags: ['Working Paper', 'Report'],
    auditArea: 'Revenue',
    currentVersion: 1,
    versions: [
      {
        id: 'v-12-1',
        versionNumber: 1,
        fileData: createSampleExcel(),
        fileName: 'Sales Analytics Dashboard.xlsx',
        fileSize: 456789,
        uploadedBy: 'James Wilson',
        uploadedAt: '2024-01-26T08:45:00Z',
      },
    ],
    createdAt: '2024-01-26T08:45:00Z',
    updatedAt: '2024-01-26T08:45:00Z',
    createdBy: 'James Wilson',
    size: 456789,
  },

  // Root level documents (no folder)
  {
    id: 'doc-13',
    name: 'Audit Planning Checklist.pdf',
    type: 'pdf',
    mimeType: 'application/pdf',
    folderId: null,
    tags: ['Checklist'],
    currentVersion: 1,
    versions: [
      {
        id: 'v-13-1',
        versionNumber: 1,
        fileData: createSamplePDF(),
        fileName: 'Audit Planning Checklist.pdf',
        fileSize: 67890,
        uploadedBy: 'Sarah Johnson',
        uploadedAt: '2024-01-15T08:00:00Z',
      },
    ],
    createdAt: '2024-01-15T08:00:00Z',
    updatedAt: '2024-01-15T08:00:00Z',
    createdBy: 'Sarah Johnson',
    size: 67890,
  },
];

// Function to load mock data into localStorage
export function loadMockDocumentData() {
  localStorage.setItem('audit_documents', JSON.stringify(mockDocuments));
  localStorage.setItem('audit_folders', JSON.stringify(mockFolders));
  console.log('✅ Mock document data loaded successfully!');
  console.log(`📁 ${mockFolders.length} folders loaded`);
  console.log(`📄 ${mockDocuments.length} documents loaded`);
}

// Function to clear document data
export function clearDocumentData() {
  localStorage.removeItem('audit_documents');
  localStorage.removeItem('audit_folders');
  console.log('🗑️ Document data cleared');
}
