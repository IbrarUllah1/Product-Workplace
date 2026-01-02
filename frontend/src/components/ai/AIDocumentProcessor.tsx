import React, { useState } from 'react';
import {
  Upload, FileText, Image, FileSpreadsheet, FileCheck, AlertCircle,
  CheckCircle, Clock, Loader, Eye, Download, Trash2, RefreshCw,
  Settings, ChevronRight, Tag, FolderOpen, Shield, Zap
} from 'lucide-react';
import {
  ProcessedDocument,
  ProcessingProgress,
  ProcessingOptions,
  ValidationIssue
} from '../../types/aiProcessor';

interface AIDocumentProcessorProps {
  onDocumentProcessed?: (document: ProcessedDocument) => void;
  onFileUploaded?: (file: File) => void;
}

export const AIDocumentProcessor: React.FC<AIDocumentProcessorProps> = ({
  onDocumentProcessed,
  onFileUploaded
}) => {
  const [documents, setDocuments] = useState<ProcessedDocument[]>([]);
  const [processing, setProcessing] = useState<Map<string, ProcessingProgress>>(new Map());
  const [options, setOptions] = useState<ProcessingOptions>({
    enableOCR: true,
    enableValidation: true,
    enableCategorization: true,
    enableQualityScoring: true,
    autoFile: false,
    detectDuplicates: true,
    language: 'en'
  });
  const [selectedDoc, setSelectedDoc] = useState<ProcessedDocument | null>(null);
  const [showSettings, setShowSettings] = useState(false);

  const handleFileUpload = async (files: FileList | null) => {
    if (!files) return;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      onFileUploaded?.(file);

      const docId = `doc-${Date.now()}-${i}`;
      const newDoc: ProcessedDocument = {
        id: docId,
        originalFile: file,
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type,
        status: 'pending',
        uploadedAt: new Date()
      };

      setDocuments(prev => [...prev, newDoc]);
      processDocument(newDoc);
    }
  };

  const processDocument = async (doc: ProcessedDocument) => {
    // Simulate processing pipeline
    const stages = ['ocr', 'extraction', 'validation', 'categorization', 'scoring', 'complete'] as const;
    
    for (let i = 0; i < stages.length; i++) {
      const stage = stages[i];
      const progress: ProcessingProgress = {
        stage,
        percentage: Math.round(((i + 1) / stages.length) * 100),
        message: getStageMessage(stage),
        startedAt: new Date(),
        estimatedCompletion: new Date(Date.now() + (stages.length - i) * 2000)
      };

      setProcessing(prev => new Map(prev).set(doc.id, progress));
      setDocuments(prev => prev.map(d => 
        d.id === doc.id ? { ...d, status: 'processing' } : d
      ));

      await new Promise(resolve => setTimeout(resolve, 1500));
    }

    // Simulate completed processing with mock data
    const processedDoc: ProcessedDocument = {
      ...doc,
      status: 'completed',
      processedAt: new Date(),
      ocr: {
        text: 'Sample extracted text from document...',
        confidence: 0.95,
        language: 'en',
        pageCount: 3,
        extractedAt: new Date()
      },
      validation: {
        isValid: true,
        completenessScore: 92,
        formatScore: 88,
        consistencyScore: 95,
        issues: [
          {
            type: 'format',
            severity: 'medium',
            message: 'Date format inconsistency detected on page 2',
            page: 2,
            suggestedFix: 'Convert all dates to MM/DD/YYYY format'
          }
        ],
        warnings: [],
        validatedAt: new Date()
      },
      categorization: {
        documentType: 'invoice',
        confidence: 0.92,
        auditArea: 'receivables',
        suggestedTags: ['invoice', 'AR', 'Q4-2025'],
        suggestedFolder: '02_Fieldwork/Accounts Receivable',
        duplicates: [],
        categorizedAt: new Date()
      },
      qualityScore: {
        overallScore: 91,
        readabilityScore: 94,
        completenessScore: 92,
        formatComplianceScore: 88,
        needsManualReview: false,
        scoredAt: new Date(),
        details: {
          readability: {
            textClarity: 94,
            imageQuality: 95,
            ocrConfidence: 95,
            isLegible: true,
            issues: []
          },
          completeness: {
            requiredFieldsPresent: 11,
            totalRequiredFields: 12,
            dataPoints: 45,
            missingCritical: ['Purchase Order Number']
          },
          formatCompliance: {
            templateMatch: 88,
            structureCorrect: true,
            formattingIssues: ['Minor date format variance'],
            standardCompliant: true
          },
          recommendations: [
            'Add missing Purchase Order Number',
            'Standardize date formats',
            'Verify vendor information'
          ]
        }
      }
    };

    setDocuments(prev => prev.map(d => 
      d.id === doc.id ? processedDoc : d
    ));
    setProcessing(prev => {
      const newMap = new Map(prev);
      newMap.delete(doc.id);
      return newMap;
    });
    onDocumentProcessed?.(processedDoc);
  };

  const getStageMessage = (stage: ProcessingProgress['stage']): string => {
    const messages = {
      upload: 'Uploading file...',
      ocr: 'Performing OCR on document...',
      extraction: 'Extracting data from document...',
      validation: 'Validating document completeness...',
      categorization: 'Auto-categorizing document type...',
      scoring: 'Calculating quality scores...',
      complete: 'Processing complete!'
    };
    return messages[stage];
  };

  const getStatusIcon = (status: ProcessedDocument['status']) => {
    switch (status) {
      case 'pending': return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'processing': return <Loader className="w-5 h-5 text-blue-600 animate-spin" />;
      case 'completed': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'failed': return <AlertCircle className="w-5 h-5 text-red-600" />;
    }
  };

  const getFileIcon = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'pdf': return <FileText className="w-6 h-6 text-red-600" />;
      case 'xlsx':
      case 'xls': return <FileSpreadsheet className="w-6 h-6 text-green-600" />;
      case 'jpg':
      case 'jpeg':
      case 'png': return <Image className="w-6 h-6 text-blue-600" />;
      default: return <FileCheck className="w-6 h-6 text-gray-600" />;
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const getQualityColor = (score: number): string => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getSeverityColor = (severity: ValidationIssue['severity']): string => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-700 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'low': return 'bg-blue-100 text-blue-700 border-blue-200';
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">AI Document Processor</h1>
            <p className="text-gray-600 mt-1">Automated document processing with OCR, validation & categorization</p>
          </div>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Settings className="w-4 h-4" />
            Settings
          </button>
        </div>

        {/* Processing Options */}
        {showSettings && (
          <div className="bg-gray-50 rounded-lg p-4 mt-4 grid grid-cols-2 gap-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={options.enableOCR}
                onChange={(e) => setOptions({ ...options, enableOCR: e.target.checked })}
                className="rounded border-gray-300"
              />
              <span className="text-sm">Enable OCR</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={options.enableValidation}
                onChange={(e) => setOptions({ ...options, enableValidation: e.target.checked })}
                className="rounded border-gray-300"
              />
              <span className="text-sm">Enable Validation</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={options.enableCategorization}
                onChange={(e) => setOptions({ ...options, enableCategorization: e.target.checked })}
                className="rounded border-gray-300"
              />
              <span className="text-sm">Auto-Categorization</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={options.enableQualityScoring}
                onChange={(e) => setOptions({ ...options, enableQualityScoring: e.target.checked })}
                className="rounded border-gray-300"
              />
              <span className="text-sm">Quality Scoring</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={options.autoFile}
                onChange={(e) => setOptions({ ...options, autoFile: e.target.checked })}
                className="rounded border-gray-300"
              />
              <span className="text-sm">Auto-File to Folders</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={options.detectDuplicates}
                onChange={(e) => setOptions({ ...options, detectDuplicates: e.target.checked })}
                className="rounded border-gray-300"
              />
              <span className="text-sm">Duplicate Detection</span>
            </label>
          </div>
        )}

        {/* Upload Zone */}
        <div
          className="mt-4 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer"
          onClick={() => document.getElementById('file-upload')?.click()}
        >
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-lg font-medium text-gray-700">Drop files here or click to upload</p>
          <p className="text-sm text-gray-500 mt-1">
            Supports PDF, Excel, Word, Images (JPG, PNG)
          </p>
          <input
            id="file-upload"
            type="file"
            multiple
            accept=".pdf,.xlsx,.xls,.jpg,.jpeg,.png,.docx"
            onChange={(e) => handleFileUpload(e.target.files)}
            className="hidden"
          />
        </div>
      </div>

      {/* Document List */}
      <div className="flex-1 overflow-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {documents.map(doc => {
            const progress = processing.get(doc.id);
            
            return (
              <div
                key={doc.id}
                className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 cursor-pointer hover:shadow-md transition-shadow ${
                  selectedDoc?.id === doc.id ? 'ring-2 ring-blue-500' : ''
                }`}
                onClick={() => setSelectedDoc(doc)}
              >
                <div className="flex items-start gap-4">
                  {/* File Icon */}
                  <div>{getFileIcon(doc.fileName)}</div>

                  {/* Document Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 truncate">{doc.fileName}</h3>
                        <p className="text-sm text-gray-500">{formatFileSize(doc.fileSize)}</p>
                      </div>
                      {getStatusIcon(doc.status)}
                    </div>

                    {/* Processing Progress */}
                    {progress && (
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-gray-600">{progress.message}</span>
                          <span className="font-medium text-blue-600">{progress.percentage}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${progress.percentage}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Completed Results */}
                    {doc.status === 'completed' && doc.categorization && doc.qualityScore && (
                      <div className="mt-3 space-y-2">
                        <div className="flex items-center gap-2">
                          <Tag className="w-4 h-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-700 capitalize">
                            {doc.categorization.documentType.replace('-', ' ')}
                          </span>
                          <span className="text-sm text-gray-500">
                            ({Math.round(doc.categorization.confidence * 100)}% confidence)
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Shield className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">Quality Score:</span>
                          <span className={`text-sm font-bold ${getQualityColor(doc.qualityScore.overallScore)}`}>
                            {doc.qualityScore.overallScore}%
                          </span>
                        </div>
                        {doc.categorization.suggestedFolder && (
                          <div className="flex items-center gap-2">
                            <FolderOpen className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600 truncate">
                              {doc.categorization.suggestedFolder}
                            </span>
                          </div>
                        )}
                        {doc.validation && doc.validation.issues.length > 0 && (
                          <div className="flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 text-yellow-600" />
                            <span className="text-sm text-yellow-700">
                              {doc.validation.issues.length} issue{doc.validation.issues.length > 1 ? 's' : ''} found
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Action Buttons */}
                    {doc.status === 'completed' && (
                      <div className="flex gap-2 mt-3">
                        <button className="flex items-center gap-1 px-3 py-1.5 text-sm bg-blue-50 text-blue-700 rounded hover:bg-blue-100">
                          <Eye className="w-3 h-3" />
                          View Details
                        </button>
                        <button className="flex items-center gap-1 px-3 py-1.5 text-sm bg-green-50 text-green-700 rounded hover:bg-green-100">
                          <Download className="w-3 h-3" />
                          Download
                        </button>
                        <button className="flex items-center gap-1 px-3 py-1.5 text-sm bg-red-50 text-red-700 rounded hover:bg-red-100">
                          <Trash2 className="w-3 h-3" />
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {documents.length === 0 && (
          <div className="text-center py-12">
            <Zap className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No documents uploaded yet</p>
            <p className="text-gray-400 text-sm mt-1">Upload files to start AI processing</p>
          </div>
        )}
      </div>

      {/* Detail Panel */}
      {selectedDoc && selectedDoc.status === 'completed' && (
        <div className="border-t border-gray-200 bg-white p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Document Details</h3>
            <button onClick={() => setSelectedDoc(null)} className="text-gray-400 hover:text-gray-600">
              ✕
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Validation Issues */}
            {selectedDoc.validation && selectedDoc.validation.issues.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Validation Issues</h4>
                <div className="space-y-2">
                  {selectedDoc.validation.issues.slice(0, 3).map((issue, idx) => (
                    <div key={idx} className={`text-xs px-2 py-1.5 rounded border ${getSeverityColor(issue.severity)}`}>
                      <div className="font-medium">{issue.type.toUpperCase()}</div>
                      <div className="mt-0.5">{issue.message}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quality Scores */}
            {selectedDoc.qualityScore && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Quality Metrics</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Readability</span>
                    <span className={`font-bold ${getQualityColor(selectedDoc.qualityScore.readabilityScore)}`}>
                      {selectedDoc.qualityScore.readabilityScore}%
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Completeness</span>
                    <span className={`font-bold ${getQualityColor(selectedDoc.qualityScore.completenessScore)}`}>
                      {selectedDoc.qualityScore.completenessScore}%
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Format Compliance</span>
                    <span className={`font-bold ${getQualityColor(selectedDoc.qualityScore.formatComplianceScore)}`}>
                      {selectedDoc.qualityScore.formatComplianceScore}%
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Recommendations */}
            {selectedDoc.qualityScore?.details.recommendations && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Recommendations</h4>
                <ul className="space-y-1">
                  {selectedDoc.qualityScore.details.recommendations.slice(0, 3).map((rec, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                      <ChevronRight className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AIDocumentProcessor;
