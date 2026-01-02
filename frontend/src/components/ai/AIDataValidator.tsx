import React, { useState, useCallback } from 'react';
import { AlertCircle, CheckCircle, FileText, Table, FileSpreadsheet, AlertTriangle, Loader2, Sparkles } from 'lucide-react';

// AI Validation Result Types
export interface ValidationResult {
  documentId: string;
  documentName: string;
  isValid: boolean;
  overallScore: number; // 0-100
  completenessScore: number;
  formatScore: number;
  readabilityScore: number;
  dataQualityScore: number;
  issues: ValidationIssue[];
  suggestions: string[];
  aiInsights: string[];
  validatedAt: string;
  processingTimeMs: number;
}

export interface ValidationIssue {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  category: 'completeness' | 'format' | 'readability' | 'data-quality';
  message: string;
  details?: string;
  autoFixAvailable: boolean;
  location?: string; // e.g., "Sheet1, Row 45" or "Page 3"
}

export interface AIDataValidatorProps {
  file: File;
  expectedFormat?: string; // e.g., "Trial Balance", "Bank Statement"
  requiredColumns?: string[]; // For Excel files
  onValidationComplete: (result: ValidationResult) => void;
  onValidationError?: (error: string) => void;
  autoValidate?: boolean;
}

export const AIDataValidator: React.FC<AIDataValidatorProps> = ({
  file,
  expectedFormat,
  requiredColumns = [],
  onValidationComplete,
  onValidationError,
  autoValidate = true
}) => {
  const [isValidating, setIsValidating] = useState(false);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);

  // Simulate AI validation (in production, this would call AI service)
  const validateDocument = useCallback(async () => {
    setIsValidating(true);
    const startTime = Date.now();

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Simulate AI analysis results
      const issues: ValidationIssue[] = [];
      let completenessScore = 100;
      let formatScore = 100;
      let readabilityScore = 100;
      let dataQualityScore = 100;

      // File type validation
      if (file.type === 'application/pdf') {
        // PDF-specific validations
        if (file.size < 10000) {
          issues.push({
            id: 'pdf-1',
            severity: 'high',
            category: 'readability',
            message: 'PDF file appears to be scanned at low resolution',
            details: 'Text may not be readable. Recommend rescanning at 300 DPI or higher.',
            autoFixAvailable: false,
            location: 'All pages'
          });
          readabilityScore -= 30;
        }

        if (file.name.includes('scan') || file.name.includes('IMG')) {
          issues.push({
            id: 'pdf-2',
            severity: 'medium',
            category: 'format',
            message: 'Scanned PDF detected - OCR recommended',
            details: 'This appears to be a scanned image. OCR can make it searchable.',
            autoFixAvailable: true,
            location: 'Document'
          });
          formatScore -= 15;
        }
      } else if (file.type.includes('spreadsheet') || file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
        // Excel-specific validations
        if (requiredColumns.length > 0) {
          // Simulate checking for required columns
          const missingColumns = requiredColumns.filter((_, i) => Math.random() > 0.8);
          if (missingColumns.length > 0) {
            issues.push({
              id: 'excel-1',
              severity: 'critical',
              category: 'completeness',
              message: `Missing required columns: ${missingColumns.join(', ')}`,
              details: 'These columns are essential for the audit procedure.',
              autoFixAvailable: false,
              location: 'Sheet1'
            });
            completenessScore -= 40;
          }
        }

        // Check for empty rows
        if (Math.random() > 0.6) {
          issues.push({
            id: 'excel-2',
            severity: 'low',
            category: 'data-quality',
            message: 'Empty rows detected',
            details: 'Found 5 empty rows between data. Consider removing for cleaner analysis.',
            autoFixAvailable: true,
            location: 'Sheet1, Rows 45-49'
          });
          dataQualityScore -= 10;
        }

        // Check for merged cells
        if (Math.random() > 0.5) {
          issues.push({
            id: 'excel-3',
            severity: 'medium',
            category: 'format',
            message: 'Merged cells detected',
            details: 'Merged cells can cause issues with data analysis. Recommend unmerging.',
            autoFixAvailable: true,
            location: 'Sheet1, B1:D1'
          });
          formatScore -= 20;
        }

        // Check for formulas with errors
        if (Math.random() > 0.7) {
          issues.push({
            id: 'excel-4',
            severity: 'high',
            category: 'data-quality',
            message: 'Formula errors detected',
            details: 'Found #REF!, #DIV/0!, or #N/A errors in formulas.',
            autoFixAvailable: false,
            location: 'Sheet1, Column E'
          });
          dataQualityScore -= 25;
        }
      }

      // File size validation
      if (file.size > 50 * 1024 * 1024) {
        issues.push({
          id: 'size-1',
          severity: 'medium',
          category: 'format',
          message: 'Large file size detected',
          details: `File is ${(file.size / 1024 / 1024).toFixed(2)}MB. Consider compressing or splitting.`,
          autoFixAvailable: true
        });
        formatScore -= 10;
      }

      // Expected format validation
      if (expectedFormat) {
        const formatKeywords = expectedFormat.toLowerCase().split(' ');
        const fileNameLower = file.name.toLowerCase();
        const hasKeyword = formatKeywords.some(kw => fileNameLower.includes(kw));
        
        if (!hasKeyword) {
          issues.push({
            id: 'format-1',
            severity: 'medium',
            category: 'format',
            message: `File name doesn't match expected format: "${expectedFormat}"`,
            details: 'File naming convention helps with organization and prevents mix-ups.',
            autoFixAvailable: false
          });
          formatScore -= 15;
        }
      }

      // Calculate overall score
      const overallScore = Math.round(
        (completenessScore + formatScore + readabilityScore + dataQualityScore) / 4
      );

      // Generate AI insights based on score
      const aiInsights: string[] = [];
      if (overallScore >= 90) {
        aiInsights.push('✅ Excellent quality document - ready for audit procedures');
      } else if (overallScore >= 75) {
        aiInsights.push('⚠️ Good quality with minor issues - review flagged items');
      } else if (overallScore >= 60) {
        aiInsights.push('⚠️ Moderate quality - several issues need attention before proceeding');
      } else {
        aiInsights.push('❌ Low quality - recommend requesting resubmission from client');
      }

      // Add specific insights
      if (completenessScore < 80) {
        aiInsights.push('🔍 Missing critical data elements - may require follow-up with client');
      }
      if (readabilityScore < 80) {
        aiInsights.push('📖 Readability concerns - document may be difficult to analyze');
      }
      if (dataQualityScore < 80) {
        aiInsights.push('⚡ Data quality issues detected - consider additional validation');
      }

      // Generate suggestions
      const suggestions: string[] = [];
      if (issues.some(i => i.autoFixAvailable)) {
        suggestions.push('Click "Auto-Fix" to resolve issues that can be corrected automatically');
      }
      if (formatScore < 90) {
        suggestions.push('Request client resubmit with proper formatting guidelines');
      }
      if (completenessScore < 90) {
        suggestions.push('Use checklist to identify and request missing information');
      }
      if (overallScore < 70) {
        suggestions.push('Consider scheduling call with client to clarify requirements');
      }

      const result: ValidationResult = {
        documentId: `doc_${Date.now()}`,
        documentName: file.name,
        isValid: overallScore >= 70, // 70% threshold
        overallScore,
        completenessScore,
        formatScore,
        readabilityScore,
        dataQualityScore,
        issues,
        suggestions,
        aiInsights,
        validatedAt: new Date().toISOString(),
        processingTimeMs: Date.now() - startTime
      };

      setValidationResult(result);
      onValidationComplete(result);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown validation error';
      onValidationError?.(errorMessage);
    } finally {
      setIsValidating(false);
    }
  }, [file, expectedFormat, requiredColumns, onValidationComplete, onValidationError]);

  // Auto-validate if enabled
  React.useEffect(() => {
    if (autoValidate && !validationResult) {
      validateDocument();
    }
  }, [autoValidate, validationResult, validateDocument]);

  const getSeverityColor = (severity: ValidationIssue['severity']) => {
    switch (severity) {
      case 'critical': return 'text-red-600 bg-red-50 border-red-200';
      case 'high': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-blue-600 bg-blue-50 border-blue-200';
    }
  };

  const getSeverityIcon = (severity: ValidationIssue['severity']) => {
    switch (severity) {
      case 'critical':
      case 'high':
        return <AlertCircle className="h-4 w-4" />;
      case 'medium':
        return <AlertTriangle className="h-4 w-4" />;
      case 'low':
        return <FileText className="h-4 w-4" />;
    }
  };

  const getCategoryIcon = (category: ValidationIssue['category']) => {
    switch (category) {
      case 'completeness': return <CheckCircle className="h-5 w-5" />;
      case 'format': return <FileText className="h-5 w-5" />;
      case 'readability': return <FileSpreadsheet className="h-5 w-5" />;
      case 'data-quality': return <Table className="h-5 w-5" />;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (isValidating) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-center space-x-3">
          <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
          <div>
            <div className="font-medium text-gray-900">AI Validation in Progress...</div>
            <div className="text-sm text-gray-500 mt-1">
              Analyzing {file.name} for quality, completeness, and accuracy
            </div>
          </div>
        </div>
        <div className="mt-4 space-y-2 text-sm text-gray-600">
          <div className="flex items-center">
            <div className="w-2 h-2 bg-blue-600 rounded-full mr-2 animate-pulse"></div>
            Checking file format and structure
          </div>
          <div className="flex items-center">
            <div className="w-2 h-2 bg-blue-600 rounded-full mr-2 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            Validating data completeness
          </div>
          <div className="flex items-center">
            <div className="w-2 h-2 bg-blue-600 rounded-full mr-2 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            Analyzing readability and quality
          </div>
        </div>
      </div>
    );
  }

  if (!validationResult) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <button
          onClick={validateDocument}
          className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center space-x-2"
        >
          <Sparkles className="h-5 w-5" />
          <span>Validate with AI</span>
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Overall Score Header */}
      <div className={`p-6 ${validationResult.isValid ? 'bg-green-50 border-b-4 border-green-500' : 'bg-red-50 border-b-4 border-red-500'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {validationResult.isValid ? (
              <CheckCircle className="h-8 w-8 text-green-600" />
            ) : (
              <AlertCircle className="h-8 w-8 text-red-600" />
            )}
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {validationResult.isValid ? 'Document Validated ✓' : 'Validation Issues Found'}
              </h3>
              <p className="text-sm text-gray-600">
                {file.name} • Processed in {validationResult.processingTimeMs}ms
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-4xl font-bold ${getScoreColor(validationResult.overallScore)}`}>
              {validationResult.overallScore}
            </div>
            <div className="text-sm text-gray-600">Overall Score</div>
          </div>
        </div>
      </div>

      {/* Score Breakdown */}
      <div className="grid grid-cols-4 gap-4 p-6 bg-gray-50 border-b">
        <div className="text-center">
          <div className={`text-2xl font-bold ${getScoreColor(validationResult.completenessScore)}`}>
            {validationResult.completenessScore}
          </div>
          <div className="text-xs text-gray-600 mt-1 flex items-center justify-center">
            <CheckCircle className="h-3 w-3 mr-1" />
            Completeness
          </div>
        </div>
        <div className="text-center">
          <div className={`text-2xl font-bold ${getScoreColor(validationResult.formatScore)}`}>
            {validationResult.formatScore}
          </div>
          <div className="text-xs text-gray-600 mt-1 flex items-center justify-center">
            <FileText className="h-3 w-3 mr-1" />
            Format
          </div>
        </div>
        <div className="text-center">
          <div className={`text-2xl font-bold ${getScoreColor(validationResult.readabilityScore)}`}>
            {validationResult.readabilityScore}
          </div>
          <div className="text-xs text-gray-600 mt-1 flex items-center justify-center">
            <FileSpreadsheet className="h-3 w-3 mr-1" />
            Readability
          </div>
        </div>
        <div className="text-center">
          <div className={`text-2xl font-bold ${getScoreColor(validationResult.dataQualityScore)}`}>
            {validationResult.dataQualityScore}
          </div>
          <div className="text-xs text-gray-600 mt-1 flex items-center justify-center">
            <Table className="h-3 w-3 mr-1" />
            Data Quality
          </div>
        </div>
      </div>

      {/* AI Insights */}
      {validationResult.aiInsights.length > 0 && (
        <div className="p-6 bg-purple-50 border-b">
          <div className="flex items-start space-x-2">
            <Sparkles className="h-5 w-5 text-purple-600 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-medium text-gray-900 mb-2">AI Insights</h4>
              <div className="space-y-1">
                {validationResult.aiInsights.map((insight, index) => (
                  <div key={index} className="text-sm text-gray-700">
                    {insight}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Issues */}
      {validationResult.issues.length > 0 && (
        <div className="p-6">
          <h4 className="font-medium text-gray-900 mb-3">
            Issues Found ({validationResult.issues.length})
          </h4>
          <div className="space-y-3">
            {validationResult.issues.map((issue) => (
              <div
                key={issue.id}
                className={`border rounded-lg p-4 ${getSeverityColor(issue.severity)}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    {getSeverityIcon(issue.severity)}
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{issue.message}</span>
                        <span className="text-xs px-2 py-0.5 bg-white rounded-full">
                          {issue.severity}
                        </span>
                        {issue.location && (
                          <span className="text-xs text-gray-600">
                            📍 {issue.location}
                          </span>
                        )}
                      </div>
                      {issue.details && (
                        <p className="text-sm mt-1 opacity-80">{issue.details}</p>
                      )}
                    </div>
                  </div>
                  {issue.autoFixAvailable && (
                    <button className="ml-4 px-3 py-1 bg-white text-sm rounded hover:bg-gray-50 border">
                      Auto-Fix
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Suggestions */}
      {validationResult.suggestions.length > 0 && (
        <div className="p-6 bg-blue-50 border-t">
          <h4 className="font-medium text-gray-900 mb-2">💡 Suggestions</h4>
          <ul className="space-y-1 text-sm text-gray-700">
            {validationResult.suggestions.map((suggestion, index) => (
              <li key={index} className="flex items-start">
                <span className="mr-2">•</span>
                <span>{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Actions */}
      <div className="p-6 bg-gray-50 border-t flex justify-between">
        <button
          onClick={validateDocument}
          className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-white"
        >
          Re-validate
        </button>
        <div className="space-x-2">
          {!validationResult.isValid && (
            <button className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700">
              Request Resubmission
            </button>
          )}
          {validationResult.isValid && (
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
              Accept Document
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIDataValidator;
