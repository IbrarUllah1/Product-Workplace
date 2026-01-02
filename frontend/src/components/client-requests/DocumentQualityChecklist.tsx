import React, { useState } from 'react';
import { CheckCircle, XCircle, AlertTriangle, FileCheck, MessageSquare, User } from 'lucide-react';

export interface QualityCheckItem {
  id: string;
  category: 'completeness' | 'format' | 'readability' | 'accuracy' | 'other';
  question: string;
  status: 'pass' | 'fail' | 'na' | 'pending';
  notes?: string;
  required: boolean;
}

export interface DocumentQualityCheck {
  documentId: string;
  documentName: string;
  reviewedBy?: string;
  reviewDate?: string;
  overallStatus: 'pass' | 'fail' | 'pending';
  checkItems: QualityCheckItem[];
  generalNotes?: string;
}

interface DocumentQualityChecklistProps {
  document: {
    id: string;
    name: string;
  };
  onComplete: (check: DocumentQualityCheck) => void;
  onReject: (reason: string) => void;
  initialChecks?: DocumentQualityCheck;
}

const defaultCheckItems: Omit<QualityCheckItem, 'id' | 'status' | 'notes'>[] = [
  // Completeness
  { category: 'completeness', question: 'All required pages are present', required: true },
  { category: 'completeness', question: 'All required signatures are included', required: true },
  { category: 'completeness', question: 'Date range covers the requested period', required: true },
  { category: 'completeness', question: 'Supporting schedules/attachments included', required: false },
  
  // Format
  { category: 'format', question: 'File is in the requested format (PDF, Excel, etc.)', required: true },
  { category: 'format', question: 'Document is not password protected', required: true },
  { category: 'format', question: 'File size is reasonable (not corrupted)', required: true },
  { category: 'format', question: 'Excel sheets are not hidden or protected', required: false },
  
  // Readability
  { category: 'readability', question: 'Text is clear and legible', required: true },
  { category: 'readability', question: 'Scanned at adequate resolution (if applicable)', required: true },
  { category: 'readability', question: 'Numbers and amounts are readable', required: true },
  { category: 'readability', question: 'No pages are cut off or missing content', required: true },
  
  // Accuracy
  { category: 'accuracy', question: 'Document matches the requested item description', required: true },
  { category: 'accuracy', question: 'Document is the most recent version', required: true },
  { category: 'accuracy', question: 'Financial figures are consistent', required: false },
  { category: 'accuracy', question: 'Document is for the correct entity/period', required: true },
];

const DocumentQualityChecklist: React.FC<DocumentQualityChecklistProps> = ({
  document,
  onComplete,
  onReject,
  initialChecks
}) => {
  const [checkItems, setCheckItems] = useState<QualityCheckItem[]>(
    initialChecks?.checkItems || 
    defaultCheckItems.map((item, index) => ({
      ...item,
      id: `check-${index}`,
      status: 'pending' as const,
      notes: ''
    }))
  );
  const [generalNotes, setGeneralNotes] = useState(initialChecks?.generalNotes || '');
  const [reviewerName, setReviewerName] = useState(initialChecks?.reviewedBy || '');
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  const updateCheckItem = (id: string, updates: Partial<QualityCheckItem>) => {
    setCheckItems(checkItems.map(item => 
      item.id === id ? { ...item, ...updates } : item
    ));
  };

  const getCategoryStats = () => {
    const categories = ['completeness', 'format', 'readability', 'accuracy'] as const;
    return categories.map(cat => {
      const items = checkItems.filter(item => item.category === cat);
      const passed = items.filter(item => item.status === 'pass').length;
      const failed = items.filter(item => item.status === 'fail').length;
      const pending = items.filter(item => item.status === 'pending').length;
      
      return { category: cat, total: items.length, passed, failed, pending };
    });
  };

  const getOverallStatus = (): 'pass' | 'fail' | 'pending' => {
    const requiredItems = checkItems.filter(item => item.required);
    const allRequiredChecked = requiredItems.every(item => item.status !== 'pending');
    const anyRequiredFailed = requiredItems.some(item => item.status === 'fail');
    
    if (!allRequiredChecked) return 'pending';
    if (anyRequiredFailed) return 'fail';
    return 'pass';
  };

  const handleComplete = () => {
    const qualityCheck: DocumentQualityCheck = {
      documentId: document.id,
      documentName: document.name,
      reviewedBy: reviewerName,
      reviewDate: new Date().toISOString(),
      overallStatus: getOverallStatus(),
      checkItems,
      generalNotes
    };
    
    onComplete(qualityCheck);
  };

  const handleReject = () => {
    if (rejectReason.trim()) {
      onReject(rejectReason);
      setShowRejectForm(false);
    }
  };

  const categoryStats = getCategoryStats();
  const overallStatus = getOverallStatus();
  const requiredPending = checkItems.filter(item => item.required && item.status === 'pending').length;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <FileCheck className="text-primary-600" size={24} />
            <div>
              <h3 className="font-semibold text-gray-900">Quality Checklist</h3>
              <p className="text-sm text-gray-600">{document.name}</p>
            </div>
          </div>
          <div className={`px-4 py-2 rounded-lg font-medium ${
            overallStatus === 'pass' ? 'bg-green-100 text-green-700' :
            overallStatus === 'fail' ? 'bg-red-100 text-red-700' :
            'bg-yellow-100 text-yellow-700'
          }`}>
            {overallStatus === 'pass' && 'Passed'}
            {overallStatus === 'fail' && 'Failed'}
            {overallStatus === 'pending' && `${requiredPending} Required Checks Pending`}
          </div>
        </div>

        {/* Category Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categoryStats.map(stat => (
            <div key={stat.category} className="p-3 bg-gray-50 rounded-lg">
              <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                {stat.category}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-600 font-semibold">{stat.passed}</span>
                <span className="text-gray-400">/</span>
                <span className="text-gray-600">{stat.total}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Checklist Items */}
      <div className="p-6 space-y-6">
        {(['completeness', 'format', 'readability', 'accuracy'] as const).map(category => {
          const items = checkItems.filter(item => item.category === category);
          if (items.length === 0) return null;

          return (
            <div key={category}>
              <h4 className="font-semibold text-gray-900 mb-3 capitalize">{category}</h4>
              <div className="space-y-3">
                {items.map(item => (
                  <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-gray-900">{item.question}</span>
                          {item.required && (
                            <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded-full">
                              Required
                            </span>
                          )}
                        </div>
                        
                        {/* Status Buttons */}
                        <div className="flex items-center gap-2 mb-3">
                          <button
                            onClick={() => updateCheckItem(item.id, { status: 'pass' })}
                            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                              item.status === 'pass'
                                ? 'bg-green-100 text-green-700 border-2 border-green-500'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                          >
                            <CheckCircle size={16} />
                            Pass
                          </button>
                          <button
                            onClick={() => updateCheckItem(item.id, { status: 'fail' })}
                            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                              item.status === 'fail'
                                ? 'bg-red-100 text-red-700 border-2 border-red-500'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                          >
                            <XCircle size={16} />
                            Fail
                          </button>
                          <button
                            onClick={() => updateCheckItem(item.id, { status: 'na' })}
                            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                              item.status === 'na'
                                ? 'bg-gray-200 text-gray-700 border-2 border-gray-400'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                          >
                            N/A
                          </button>
                        </div>

                        {/* Notes */}
                        {(item.status === 'fail' || item.notes) && (
                          <textarea
                            value={item.notes || ''}
                            onChange={(e) => updateCheckItem(item.id, { notes: e.target.value })}
                            placeholder="Add notes or explain the issue..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500"
                            rows={2}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* General Notes */}
      <div className="px-6 pb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          General Notes (Optional)
        </label>
        <textarea
          value={generalNotes}
          onChange={(e) => setGeneralNotes(e.target.value)}
          placeholder="Add any additional comments or observations..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          rows={3}
        />
      </div>

      {/* Reviewer Name */}
      <div className="px-6 pb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Reviewed By
        </label>
        <div className="flex items-center gap-2">
          <User size={18} className="text-gray-400" />
          <input
            type="text"
            value={reviewerName}
            onChange={(e) => setReviewerName(e.target.value)}
            placeholder="Enter your name"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="px-6 pb-6 flex gap-3">
        <button
          onClick={handleComplete}
          disabled={requiredPending > 0 || !reviewerName}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition-colors ${
            requiredPending > 0 || !reviewerName
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : overallStatus === 'pass'
              ? 'bg-green-600 text-white hover:bg-green-700'
              : 'bg-primary-600 text-white hover:bg-primary-700'
          }`}
        >
          <CheckCircle size={20} />
          {overallStatus === 'pass' ? 'Accept Document' : 'Complete Review'}
        </button>
        
        {!showRejectForm ? (
          <button
            onClick={() => setShowRejectForm(true)}
            className="px-6 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700"
          >
            Reject
          </button>
        ) : (
          <div className="flex-1 space-y-2">
            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Explain why you're rejecting this document..."
              className="w-full px-4 py-2 border border-red-300 rounded-lg focus:ring-2 focus:ring-red-500"
              rows={2}
            />
            <div className="flex gap-2">
              <button
                onClick={handleReject}
                disabled={!rejectReason.trim()}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Confirm Rejection
              </button>
              <button
                onClick={() => {
                  setShowRejectForm(false);
                  setRejectReason('');
                }}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentQualityChecklist;
