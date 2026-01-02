import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI('AIzaSyCXDlCiP8nt0C2Oxe0pKEYfPd_5_9tZkQA');

export interface ProcessedDocument {
  fileName: string;
  fileType: string;
  extractedText?: string;
  structuredData?: any;
  tables?: any[];
  images?: string[];
  metadata: {
    pageCount?: number;
    hasImages: boolean;
    hasTables: boolean;
    language?: string;
    processingDate: Date;
  };
}

export interface ValidationResult {
  isComplete: boolean;
  isValidFormat: boolean;
  dateRangeValid: boolean;
  consistencyScore: number;
  issues: ValidationIssue[];
}

export interface ValidationIssue {
  type: 'missing_pages' | 'format_error' | 'date_mismatch' | 'inconsistency' | 'quality';
  severity: 'high' | 'medium' | 'low';
  message: string;
  location?: string;
}

export interface DocumentCategory {
  type: 'bank_statement' | 'invoice' | 'contract' | 'receipt' | 'financial_statement' | 'tax_document' | 'other';
  auditArea: 'cash' | 'receivables' | 'inventory' | 'fixed_assets' | 'payables' | 'revenue' | 'expenses' | 'equity' | 'general';
  confidence: number;
  suggestedFolder: string;
  tags: string[];
}

export interface QualityScore {
  readability: number; // 0-100
  completeness: number; // 0-100
  formatCompliance: number; // 0-100
  overall: number; // 0-100
  requiresManualReview: boolean;
  flags: string[];
}

/**
 * OCR for scanned documents using Gemini Vision API
 */
export async function performOCR(file: File): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    // Convert file to base64
    const base64Data = await fileToBase64(file);
    
    const prompt = `Extract ALL text from this document. Preserve formatting, tables, and structure. 
    Return the complete text content exactly as it appears in the document.`;
    
    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          mimeType: file.type,
          data: base64Data
        }
      }
    ]);
    
    return result.response.text();
  } catch (error) {
    console.error('OCR Error:', error);
    throw new Error('Failed to perform OCR on document');
  }
}

/**
 * Extract structured data from Excel files
 */
export async function extractExcelData(file: File): Promise<any> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const base64Data = await fileToBase64(file);
    
    const prompt = `Analyze this Excel spreadsheet and extract:
    1. All table data with headers
    2. Sheet names
    3. Formulas and calculations
    4. Data types (numbers, dates, text)
    5. Any charts or graphs described
    
    Return as structured JSON with format:
    {
      "sheets": [{"name": "", "tables": [], "formulas": []}],
      "summary": ""
    }`;
    
    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          mimeType: file.type,
          data: base64Data
        }
      }
    ]);
    
    const text = result.response.text();
    // Try to parse JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    return jsonMatch ? JSON.parse(jsonMatch[0]) : { sheets: [], summary: text };
  } catch (error) {
    console.error('Excel Extraction Error:', error);
    throw new Error('Failed to extract Excel data');
  }
}

/**
 * Extract text from PDF documents
 */
export async function extractPDFText(file: File): Promise<ProcessedDocument> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const base64Data = await fileToBase64(file);
    
    const prompt = `Analyze this PDF document and extract:
    1. All text content
    2. Number of pages
    3. Any tables (extract as structured data)
    4. Language used
    5. Document structure (headings, sections)
    
    Return as JSON:
    {
      "text": "",
      "pageCount": 0,
      "tables": [],
      "language": "",
      "hasTables": false,
      "hasImages": false
    }`;
    
    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          mimeType: 'application/pdf',
          data: base64Data
        }
      }
    ]);
    
    const text = result.response.text();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const extracted = jsonMatch ? JSON.parse(jsonMatch[0]) : { text, pageCount: 1 };
    
    return {
      fileName: file.name,
      fileType: 'pdf',
      extractedText: extracted.text,
      tables: extracted.tables || [],
      metadata: {
        pageCount: extracted.pageCount || 1,
        hasImages: extracted.hasImages || false,
        hasTables: extracted.hasTables || false,
        language: extracted.language || 'en',
        processingDate: new Date()
      }
    };
  } catch (error) {
    console.error('PDF Extraction Error:', error);
    throw new Error('Failed to extract PDF text');
  }
}

/**
 * Process images (receipts, invoices) using Vision API
 */
export async function processImage(file: File): Promise<ProcessedDocument> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const base64Data = await fileToBase64(file);
    
    const prompt = `Analyze this receipt/invoice image and extract:
    1. Vendor/company name
    2. Date
    3. Total amount
    4. Line items with descriptions and amounts
    5. Payment method
    6. Any tax information
    
    Return as JSON:
    {
      "vendor": "",
      "date": "",
      "total": 0,
      "items": [{"description": "", "amount": 0}],
      "tax": 0,
      "paymentMethod": "",
      "rawText": ""
    }`;
    
    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          mimeType: file.type,
          data: base64Data
        }
      }
    ]);
    
    const text = result.response.text();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const extracted = jsonMatch ? JSON.parse(jsonMatch[0]) : {};
    
    return {
      fileName: file.name,
      fileType: 'image',
      structuredData: extracted,
      extractedText: extracted.rawText || text,
      metadata: {
        hasImages: true,
        hasTables: false,
        processingDate: new Date()
      }
    };
  } catch (error) {
    console.error('Image Processing Error:', error);
    throw new Error('Failed to process image');
  }
}

/**
 * Validate document completeness and format
 */
export async function validateDocument(processedDoc: ProcessedDocument, expectedFormat?: string): Promise<ValidationResult> {
  const issues: ValidationIssue[] = [];
  let consistencyScore = 100;
  
  // Check completeness
  const isComplete = !!processedDoc.extractedText && processedDoc.extractedText.length > 50;
  if (!isComplete) {
    issues.push({
      type: 'missing_pages',
      severity: 'high',
      message: 'Document appears incomplete or text extraction failed',
      location: 'full_document'
    });
    consistencyScore -= 30;
  }
  
  // Check page count for PDFs
  if (processedDoc.fileType === 'pdf' && processedDoc.metadata.pageCount && processedDoc.metadata.pageCount < 1) {
    issues.push({
      type: 'missing_pages',
      severity: 'high',
      message: 'PDF has zero pages',
      location: 'page_count'
    });
    consistencyScore -= 20;
  }
  
  // Check format if expected format provided
  const isValidFormat = expectedFormat ? processedDoc.fileType === expectedFormat : true;
  if (!isValidFormat) {
    issues.push({
      type: 'format_error',
      severity: 'medium',
      message: `Expected ${expectedFormat} but got ${processedDoc.fileType}`,
      location: 'file_type'
    });
    consistencyScore -= 15;
  }
  
  // Check date range (look for dates in extracted text)
  const dateRangeValid = await validateDateRange(processedDoc.extractedText || '');
  if (!dateRangeValid) {
    issues.push({
      type: 'date_mismatch',
      severity: 'medium',
      message: 'Document dates are outside expected audit period',
      location: 'date_fields'
    });
    consistencyScore -= 10;
  }
  
  return {
    isComplete,
    isValidFormat,
    dateRangeValid,
    consistencyScore: Math.max(0, consistencyScore),
    issues
  };
}

/**
 * Auto-categorize document by type and audit area
 */
export async function categorizeDocument(file: File, extractedText?: string): Promise<DocumentCategory> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const text = extractedText || await performOCR(file);
    
    const prompt = `Analyze this document and categorize it:
    
    Text: ${text.substring(0, 2000)}...
    
    Determine:
    1. Document type (bank_statement, invoice, contract, receipt, financial_statement, tax_document, other)
    2. Relevant audit area (cash, receivables, inventory, fixed_assets, payables, revenue, expenses, equity, general)
    3. Confidence level (0-100)
    4. Suggested folder path
    5. Relevant tags
    
    Return as JSON:
    {
      "type": "",
      "auditArea": "",
      "confidence": 0,
      "suggestedFolder": "",
      "tags": []
    }`;
    
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    const category = jsonMatch ? JSON.parse(jsonMatch[0]) : {
      type: 'other',
      auditArea: 'general',
      confidence: 50,
      suggestedFolder: '02_Fieldwork',
      tags: []
    };
    
    return category;
  } catch (error) {
    console.error('Categorization Error:', error);
    return {
      type: 'other',
      auditArea: 'general',
      confidence: 0,
      suggestedFolder: '02_Fieldwork',
      tags: ['uncategorized']
    };
  }
}

/**
 * Calculate quality score for document
 */
export async function calculateQualityScore(processedDoc: ProcessedDocument): Promise<QualityScore> {
  const flags: string[] = [];
  
  // Readability score (based on text clarity and extraction success)
  let readability = 100;
  if (!processedDoc.extractedText || processedDoc.extractedText.length < 100) {
    readability = 30;
    flags.push('Very short or missing text');
  } else if (processedDoc.extractedText.includes('???') || processedDoc.extractedText.includes('���')) {
    readability = 50;
    flags.push('Contains extraction errors');
  }
  
  // Completeness score (has all expected elements)
  let completeness = 100;
  if (processedDoc.fileType === 'pdf' && (!processedDoc.metadata.pageCount || processedDoc.metadata.pageCount < 1)) {
    completeness -= 40;
    flags.push('Missing pages');
  }
  if (processedDoc.fileType === 'image' && !processedDoc.structuredData) {
    completeness -= 30;
    flags.push('Failed to extract structured data');
  }
  
  // Format compliance (proper file type and structure)
  let formatCompliance = 100;
  const validTypes = ['pdf', 'excel', 'image', 'word'];
  if (!validTypes.includes(processedDoc.fileType)) {
    formatCompliance -= 50;
    flags.push('Unsupported file format');
  }
  
  const overall = Math.round((readability + completeness + formatCompliance) / 3);
  const requiresManualReview = overall < 70 || flags.length > 2;
  
  if (requiresManualReview) {
    flags.push('LOW QUALITY - REQUIRES MANUAL REVIEW');
  }
  
  return {
    readability,
    completeness,
    formatCompliance,
    overall,
    requiresManualReview,
    flags
  };
}

/**
 * Detect duplicate documents
 */
export async function detectDuplicate(file: File, existingDocuments: ProcessedDocument[]): Promise<{ isDuplicate: boolean; matchedDoc?: ProcessedDocument; similarity: number }> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const newText = await performOCR(file);
    
    // Compare with existing documents
    for (const existingDoc of existingDocuments.slice(0, 10)) { // Limit to recent 10 for performance
      if (!existingDoc.extractedText) continue;
      
      const prompt = `Compare these two documents and determine similarity (0-100):
      
      Document 1: ${newText.substring(0, 500)}
      Document 2: ${existingDoc.extractedText.substring(0, 500)}
      
      Return only a number between 0-100 representing similarity percentage.`;
      
      const result = await model.generateContent(prompt);
      const similarity = parseInt(result.response.text().match(/\d+/)?.[0] || '0');
      
      if (similarity > 90) {
        return { isDuplicate: true, matchedDoc: existingDoc, similarity };
      }
    }
    
    return { isDuplicate: false, similarity: 0 };
  } catch (error) {
    console.error('Duplicate Detection Error:', error);
    return { isDuplicate: false, similarity: 0 };
  }
}

// Helper functions
async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function validateDateRange(text: string): Promise<boolean> {
  // Extract dates from text and check if within reasonable audit period
  const datePattern = /\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}/g;
  const dates = text.match(datePattern);
  
  if (!dates) return true; // No dates found, assume valid
  
  const currentYear = new Date().getFullYear();
  const minYear = currentYear - 5;
  const maxYear = currentYear + 1;
  
  for (const dateStr of dates) {
    const parts = dateStr.split(/[\/\-]/);
    const year = parseInt(parts[2]);
    const fullYear = year < 100 ? (year > 50 ? 1900 + year : 2000 + year) : year;
    
    if (fullYear < minYear || fullYear > maxYear) {
      return false;
    }
  }
  
  return true;
}
