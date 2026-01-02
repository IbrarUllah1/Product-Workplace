import React, { useState } from 'react';
import {
  X, Save, Plus, Trash2, Check, AlertCircle, FileText,
  Clock, Tag, BookOpen
} from 'lucide-react';
import type { AuditTemplate, ChecklistItem } from '../../data/templatesMockData';
import { getCategoryLabel, getTypeLabel } from '../../data/templatesMockData';
import Badge from '../shared/Badge';

interface TemplateViewerProps {
  template: AuditTemplate;
  onClose: () => void;
  onSave?: (template: AuditTemplate) => void;
  mode?: 'view' | 'use';
}

const TemplateViewer: React.FC<TemplateViewerProps> = ({
  template: initialTemplate,
  onClose,
  onSave,
  mode = 'view'
}) => {
  const [template, setTemplate] = useState<AuditTemplate>(initialTemplate);
  const [hasChanges, setHasChanges] = useState(false);

  const handleChecklistToggle = (itemId: string) => {
    if (mode !== 'use') return;
    
    setTemplate(prev => ({
      ...prev,
      checklistItems: prev.checklistItems?.map(item =>
        item.id === itemId ? { ...item, isCompleted: !item.isCompleted } : item
      )
    }));
    setHasChanges(true);
  };

  const handleSave = () => {
    if (onSave) {
      onSave(template);
    }
    onClose();
  };

  const completedItems = template.checklistItems?.filter(i => i.isCompleted).length || 0;
  const totalItems = template.checklistItems?.length || 0;
  const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={onClose}
        />

        {/* Modal */}
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-3 mb-2">
                  <h2 className="text-xl font-bold text-gray-900">
                    {template.name}
                  </h2>
                  {template.isStandard && (
                    <Badge variant="info" size="sm">Standard</Badge>
                  )}
                  {mode === 'use' && (
                    <Badge variant="warning" size="sm">In Use</Badge>
                  )}
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <span>{getTypeLabel(template.type)}</span>
                  <span>•</span>
                  <span>{getCategoryLabel(template.category)}</span>
                  {template.estimatedDuration && (
                    <>
                      <span>•</span>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{template.estimatedDuration}h</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="flex items-center space-x-2 ml-4">
                {mode === 'use' && hasChanges && (
                  <button
                    onClick={handleSave}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Progress</span>
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Progress Bar (for checklists in use mode) */}
            {mode === 'use' && template.checklistItems && (
              <div className="mt-4">
                <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                  <span>Progress</span>
                  <span>{completedItems}/{totalItems} completed ({progress}%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-blue-600 h-3 rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {/* Description */}
            <div className="mb-6">
              <p className="text-gray-700">{template.description}</p>
            </div>

            {/* Standards */}
            {template.applicableStandards && template.applicableStandards.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-2 flex items-center">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Applicable Standards
                </h3>
                <div className="flex flex-wrap gap-2">
                  {template.applicableStandards.map((standard, idx) => (
                    <Badge key={idx} variant="neutral" size="sm">
                      {standard}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            {template.tags.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-2 flex items-center">
                  <Tag className="w-4 h-4 mr-2" />
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {template.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Checklist Items */}
            {template.checklistItems && template.checklistItems.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Checklist Items
                </h3>
                <div className="space-y-2">
                  {template.checklistItems.map((item) => (
                    <div
                      key={item.id}
                      className={`border rounded-lg p-4 transition-all ${
                        item.isCompleted
                          ? 'bg-green-50 border-green-200'
                          : 'bg-white border-gray-200 hover:border-blue-300'
                      } ${mode === 'use' ? 'cursor-pointer' : ''}`}
                      onClick={() => mode === 'use' && handleChecklistToggle(item.id)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          item.isCompleted
                            ? 'bg-green-600 border-green-600'
                            : 'border-gray-300'
                        }`}>
                          {item.isCompleted && (
                            <Check className="w-3 h-3 text-white" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm ${
                            item.isCompleted
                              ? 'text-gray-600 line-through'
                              : 'text-gray-900 font-medium'
                          }`}>
                            {item.text}
                          </p>
                          {item.reference && (
                            <p className="text-xs text-gray-500 mt-1">
                              Reference: {item.reference}
                            </p>
                          )}
                          {item.assignedTo && (
                            <p className="text-xs text-blue-600 mt-1">
                              Assigned to: {item.assignedTo}
                            </p>
                          )}
                          {item.notes && (
                            <p className="text-xs text-gray-600 mt-2 italic">
                              Note: {item.notes}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Procedure Steps */}
            {template.procedureSteps && template.procedureSteps.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Procedure Steps
                </h3>
                <div className="space-y-4">
                  {template.procedureSteps.map((step) => (
                    <div
                      key={step.id}
                      className="border border-gray-200 rounded-lg p-4 bg-white"
                    >
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-semibold text-blue-600">
                            {step.stepNumber}
                          </span>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-semibold text-gray-900 mb-2">
                            {step.description}
                          </h4>
                          {step.guidance && (
                            <p className="text-sm text-gray-600 mb-2">
                              <strong>Guidance:</strong> {step.guidance}
                            </p>
                          )}
                          {step.requiredEvidence && step.requiredEvidence.length > 0 && (
                            <div className="mb-2">
                              <p className="text-xs font-semibold text-gray-700 mb-1">
                                Required Evidence:
                              </p>
                              <ul className="list-disc list-inside text-xs text-gray-600 space-y-1">
                                {step.requiredEvidence.map((evidence, idx) => (
                                  <li key={idx}>{evidence}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {step.estimatedTime && (
                            <div className="flex items-center space-x-1 text-xs text-gray-500">
                              <Clock className="w-3 h-3" />
                              <span>Est. {step.estimatedTime} minutes</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Content (for memos/workpapers) */}
            {template.content && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Template Content
                </h3>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans">
                    {template.content}
                  </pre>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <div>
                Created by: {template.createdBy} • Last modified: {new Date(template.lastModified).toLocaleDateString()}
              </div>
              <div>
                Used {template.usageCount} times
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateViewer;
