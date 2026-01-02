import React from 'react';
import { FileText, Clock, Users, TrendingUp, Copy, Edit, Star, CheckCircle2 } from 'lucide-react';
import type { AuditTemplate } from '../../data/templatesMockData';
import { getCategoryLabel, getTypeLabel, calculateProgress } from '../../data/templatesMockData';
import Badge from '../shared/Badge';

interface TemplateCardProps {
  template: AuditTemplate;
  onUse: (template: AuditTemplate) => void;
  onEdit?: (template: AuditTemplate) => void;
  onView: (template: AuditTemplate) => void;
}

const TemplateCard: React.FC<TemplateCardProps> = ({
  template,
  onUse,
  onEdit,
  onView
}) => {
  const progress = template.checklistItems ? calculateProgress(template.checklistItems) : null;

  const getTypeIcon = () => {
    switch (template.type) {
      case 'checklist':
        return '✅';
      case 'procedure':
        return '📋';
      case 'workpaper':
        return '📄';
      case 'memo':
        return '📝';
      default:
        return '📁';
    }
  };

  const getRiskColor = (): 'success' | 'warning' | 'error' => {
    switch (template.riskLevel) {
      case 'high':
        return 'error';
      case 'medium':
        return 'warning';
      case 'low':
        return 'success';
      default:
        return 'warning';
    }
  };

  return (
    <div
      onClick={() => onView(template)}
      className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all cursor-pointer group"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2 flex-1 min-w-0">
          <span className="text-2xl flex-shrink-0">{getTypeIcon()}</span>
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-semibold text-gray-900 line-clamp-2">
              {template.name}
            </h3>
            {template.isStandard && (
              <Badge variant="info" size="sm">
                <Star className="w-3 h-3 inline mr-1" />
                Standard
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
        {template.description}
      </p>

      {/* Badges */}
      <div className="flex flex-wrap gap-2 mb-3">
        <Badge variant="neutral" size="sm">
          {getTypeLabel(template.type)}
        </Badge>
        <Badge variant="neutral" size="sm">
          {getCategoryLabel(template.category)}
        </Badge>
        {template.riskLevel && (
          <Badge variant={getRiskColor()} size="sm">
            {template.riskLevel} risk
          </Badge>
        )}
      </div>

      {/* Progress (for checklists) */}
      {progress !== null && (
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
            <span>Completion</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Metadata */}
      <div className="flex items-center justify-between text-xs text-gray-600 mb-3">
        <div className="flex items-center space-x-3">
          {template.estimatedDuration && (
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{template.estimatedDuration}h</span>
            </div>
          )}
          <div className="flex items-center space-x-1">
            <TrendingUp className="w-3 h-3" />
            <span>{template.usageCount} uses</span>
          </div>
        </div>
      </div>

      {/* Tags */}
      {template.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {template.tags.slice(0, 3).map((tag, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded"
            >
              {tag}
            </span>
          ))}
          {template.tags.length > 3 && (
            <span className="text-xs text-gray-500">+{template.tags.length - 3}</span>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center space-x-2 pt-3 border-t border-gray-100">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onUse(template);
          }}
          className="flex-1 flex items-center justify-center space-x-2 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Copy className="w-4 h-4" />
          <span>Use Template</span>
        </button>
        {onEdit && !template.isStandard && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(template);
            }}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            title="Edit"
          >
            <Edit className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default TemplateCard;
