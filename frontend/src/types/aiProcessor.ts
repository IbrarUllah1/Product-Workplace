// AI Document Processor Types

export type FileProcessingStatus = 'pending' | 'processing' | 'completed' | 'failed';
export type DocumentType = 'bank-statement' | 'invoice' | 'contract' | 'receipt' | 'financial-statement' | 'tax-document' | 'other';
export type AuditArea = 'cash' | 'receivables' | 'inventory' | 'fixed-assets' | 'payables' | 'accruals' | 'debt' | 'equity' | 'revenue' | 'expenses' | 'tax';

// OCR and Extraction
export interface OCRResult {
  text: string;
  confidence: number;
  language: string;
  pageCount: number;
  extractedAt: Date;
}

export interface ExcelExtraction {
  sheets: ExcelSheet[];
  tables: DataTable[];
  formulas: string[];
  totalCells: number;
  extractedAt: Date;
}

export interface ExcelSheet {
  name: string;
  rowCount: number;
  columnCount: number;
  hasHeaders: boolean;
  data: any[][];
}

export interface DataTable {
  headers: string[];
  rows: any[][];
  sheetName: string;
  range: string;
}

export interface PDFExtraction {
  text: string;
  pages: number;
  images: string[];
  tables: DataTable[];
  metadata: PDFMetadata;
}

export interface PDFMetadata {
  title?: string;
  author?: string;
  creationDate?: Date;
  modificationDate?: Date;
  keywords?: string[];
}

export interface ImageProcessing {
  type: 'receipt' | 'invoice' | 'check' | 'document';
  ocrText: string;
  detectedFields: DetectedField[];
  confidence: number;
  processedAt: Date;
}

export interface DetectedField {
  name: string;
  value: string;
  confidence: number;
  boundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

// Data Validation
export interface ValidationResult {
  isValid: boolean;
  completenessScore: number;
  formatScore: number;
  consistencyScore: number;
  issues: ValidationIssue[];
  warnings: ValidationWarning[];
  validatedAt: Date;
}

export interface ValidationIssue {
  type: 'completeness' | 'format' | 'date-range' | 'consistency' | 'duplicate';
  severity: 'critical' | 'high' | 'medium' | 'low';
  message: string;
  field?: string;
  page?: number;
  suggestedFix?: string;
}

export interface ValidationWarning {
  type: string;
  message: string;
  field?: string;
}

export interface CompletenessCheck {
  totalPages: number;
  missingPages: number[];
  requiredFields: string[];
  missingFields: string[];
  completenessPercentage: number;
}

export interface FormatValidation {
  expectedFormat: string;
  actualFormat: string;
  isCorrect: boolean;
  templateMatch: number;
  deviations: string[];
}

export interface DateRangeValidation {
  startDate: Date;
  endDate: Date;
  expectedPeriod: string;
  isWithinRange: boolean;
  outlierDates: Date[];
}

export interface ConsistencyCheck {
  crossDocumentMatches: ConsistencyMatch[];
  inconsistencies: string[];
  overallConsistency: number;
}

export interface ConsistencyMatch {
  field: string;
  document1: string;
  document2: string;
  value1: any;
  value2: any;
  isMatch: boolean;
}

// Auto-Categorization
export interface CategorizationResult {
  documentType: DocumentType;
  confidence: number;
  auditArea: AuditArea;
  suggestedTags: string[];
  suggestedFolder: string;
  duplicates: DuplicateDetection[];
  categorizedAt: Date;
}

export interface DuplicateDetection {
  originalFileId: string;
  originalFileName: string;
  similarity: number;
  isDuplicate: boolean;
  differences: string[];
}

export interface FileTypeDetection {
  detectedType: DocumentType;
  confidence: number;
  indicators: string[];
  alternativeTypes: { type: DocumentType; confidence: number }[];
}

export interface AutoTagging {
  tags: string[];
  categories: string[];
  keywords: string[];
  entities: DetectedEntity[];
}

export interface DetectedEntity {
  type: 'company' | 'person' | 'date' | 'amount' | 'account';
  value: string;
  confidence: number;
}

// Quality Scoring
export interface QualityScore {
  overallScore: number;
  readabilityScore: number;
  completenessScore: number;
  formatComplianceScore: number;
  needsManualReview: boolean;
  scoredAt: Date;
  details: QualityScoreDetails;
}

export interface QualityScoreDetails {
  readability: ReadabilityMetrics;
  completeness: CompletenessMetrics;
  formatCompliance: FormatComplianceMetrics;
  recommendations: string[];
}

export interface ReadabilityMetrics {
  textClarity: number;
  imageQuality: number;
  ocrConfidence: number;
  isLegible: boolean;
  issues: string[];
}

export interface CompletenessMetrics {
  requiredFieldsPresent: number;
  totalRequiredFields: number;
  dataPoints: number;
  missingCritical: string[];
}

export interface FormatComplianceMetrics {
  templateMatch: number;
  structureCorrect: boolean;
  formattingIssues: string[];
  standardCompliant: boolean;
}

// Processing Pipeline
export interface ProcessedDocument {
  id: string;
  originalFile: File;
  fileName: string;
  fileSize: number;
  fileType: string;
  status: FileProcessingStatus;
  uploadedAt: Date;
  processedAt?: Date;
  ocr?: OCRResult;
  extraction?: ExcelExtraction | PDFExtraction | ImageProcessing;
  validation?: ValidationResult;
  categorization?: CategorizationResult;
  qualityScore?: QualityScore;
  error?: string;
}

export interface ProcessingProgress {
  stage: 'upload' | 'ocr' | 'extraction' | 'validation' | 'categorization' | 'scoring' | 'complete';
  percentage: number;
  message: string;
  startedAt: Date;
  estimatedCompletion?: Date;
}

export interface ProcessingOptions {
  enableOCR: boolean;
  enableValidation: boolean;
  enableCategorization: boolean;
  enableQualityScoring: boolean;
  autoFile: boolean;
  detectDuplicates: boolean;
  language?: string;
}
