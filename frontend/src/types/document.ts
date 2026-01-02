// Document Management Types

export type DocumentType = 'pdf' | 'excel' | 'word' | 'image' | 'other';
export type AuditArea = 'Cash' | 'Receivables' | 'Inventory' | 'Fixed Assets' | 'Payables' | 'Revenue' | 'Expenses' | 'Other';
export type DocumentTag = 'Evidence' | 'Working Paper' | 'Report' | 'Client Document' | 'Checklist' | 'Memo' | 'Correspondence';

export interface DocumentVersion {
  id: string;
  versionNumber: number;
  fileData: string; // base64 encoded file
  fileName: string;
  fileSize: number;
  uploadedBy: string;
  uploadedAt: string;
  comment?: string;
}

export interface Document {
  id: string;
  name: string;
  type: DocumentType;
  mimeType: string;
  folderId: string | null;
  tags: DocumentTag[];
  auditArea?: AuditArea;
  currentVersion: number;
  versions: DocumentVersion[];
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  size: number; // Current version size in bytes
  annotations?: Annotation[];
}

export interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  auditArea?: AuditArea;
  createdAt: string;
  color?: string;
}

export interface Annotation {
  id: string;
  documentId: string;
  versionId: string;
  type: 'highlight' | 'comment' | 'note';
  content: string;
  page?: number; // For PDFs
  position?: {
    x: number;
    y: number;
    width?: number;
    height?: number;
  };
  createdBy: string;
  createdAt: string;
}

export interface DocumentFilter {
  searchQuery?: string;
  types?: DocumentType[];
  tags?: DocumentTag[];
  auditAreas?: AuditArea[];
  folderId?: string | null;
  dateFrom?: string;
  dateTo?: string;
}

export interface DocumentSort {
  field: 'name' | 'date' | 'size' | 'type';
  direction: 'asc' | 'desc';
}

// Helper function to determine document type from file
export function getDocumentType(fileName: string, mimeType: string): DocumentType {
  if (mimeType.includes('pdf') || fileName.endsWith('.pdf')) return 'pdf';
  if (mimeType.includes('spreadsheet') || fileName.match(/\.(xlsx?|csv)$/i)) return 'excel';
  if (mimeType.includes('word') || fileName.match(/\.docx?$/i)) return 'word';
  if (mimeType.includes('image') || fileName.match(/\.(png|jpe?g|gif|webp|svg)$/i)) return 'image';
  return 'other';
}

// Helper to format file size
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Helper to get file extension
export function getFileExtension(fileName: string): string {
  return fileName.slice(fileName.lastIndexOf('.') + 1).toUpperCase();
}
