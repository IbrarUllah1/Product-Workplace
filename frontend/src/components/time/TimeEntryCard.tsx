import React from 'react';
import { Clock, Edit, Trash2, DollarSign, CheckCircle2, XCircle } from 'lucide-react';
import type { TimeEntry } from '../../data/timeTrackingMockData';
import { formatDuration, calculateBillableAmount, categoryColors } from '../../data/timeTrackingMockData';
import Badge from '../shared/Badge';

interface TimeEntryCardProps {
  entry: TimeEntry;
  onEdit?: (entry: TimeEntry) => void;
  onDelete?: (entry: TimeEntry) => void;
  compact?: boolean;
}

const TimeEntryCard: React.FC<TimeEntryCardProps> = ({
  entry,
  onEdit,
  onDelete,
  compact = false
}) => {
  const billableAmount = calculateBillableAmount(entry);

  const getCategoryBadge = () => {
    const color = categoryColors[entry.category];
    const variants: Record<string, 'success' | 'warning' | 'error' | 'info' | 'neutral'> = {
      blue: 'info',
      green: 'success',
      purple: 'info',
      orange: 'warning',
      pink: 'error',
      gray: 'neutral'
    };
    return variants[color] || 'neutral';
  };

  if (compact) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 flex-1 min-w-0">
            <div className={`w-1 h-12 bg-${categoryColors[entry.category]}-500 rounded-full`}></div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <h4 className="text-sm font-semibold text-gray-900 truncate">
                  {entry.taskName || entry.description}
                </h4>
                <Badge variant={getCategoryBadge()} size="sm">
                  {entry.category}
                </Badge>
              </div>
              <p className="text-xs text-gray-600 mt-1">
                {entry.projectName} • {entry.userName}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4 ml-4">
            <div className="text-right">
              <div className="text-sm font-semibold text-gray-900">
                {formatDuration(entry.duration)}
              </div>
              {entry.isBillable && (
                <div className="text-xs text-green-600 font-medium">
                  ${billableAmount.toFixed(2)}
                </div>
              )}
            </div>

            <div className="flex items-center space-x-1">
              {onEdit && (
                <button
                  onClick={() => onEdit(entry)}
                  className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
              )}
              {onDelete && (
                <button
                  onClick={() => onDelete(entry)}
                  className="p-1.5 text-gray-600 hover:bg-red-100 hover:text-red-600 rounded transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            <h3 className="text-base font-semibold text-gray-900">
              {entry.taskName || 'General Time'}
            </h3>
            <Badge variant={getCategoryBadge()} size="sm">
              {entry.category}
            </Badge>
            {entry.isApproved && (
              <Badge variant="success" size="sm">
                <CheckCircle2 className="w-3 h-3 inline mr-1" />
                Approved
              </Badge>
            )}
          </div>
          <p className="text-sm text-gray-600">{entry.projectName}</p>
        </div>

        <div className="flex items-center space-x-2">
          {onEdit && (
            <button
              onClick={() => onEdit(entry)}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              title="Edit"
            >
              <Edit className="w-4 h-4" />
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(entry)}
              className="p-2 text-gray-600 hover:bg-red-100 hover:text-red-600 rounded-lg transition-colors"
              title="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Description */}
      {entry.description && (
        <p className="text-sm text-gray-700 mb-3">{entry.description}</p>
      )}

      {/* Time Details */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{formatDuration(entry.duration)}</span>
          </div>
          
          <div>
            {new Date(entry.startTime).toLocaleTimeString('en-US', {
              hour: 'numeric',
              minute: '2-digit',
              hour12: true
            })}
            {entry.endTime && (
              <> - {new Date(entry.endTime).toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
                hour12: true
              })}</>
            )}
          </div>

          <div className="flex items-center space-x-1">
            <span className="text-xs text-gray-500">{entry.userName}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {entry.isBillable ? (
            <div className="flex items-center space-x-1 text-green-600 font-semibold">
              <DollarSign className="w-4 h-4" />
              <span>${billableAmount.toFixed(2)}</span>
            </div>
          ) : (
            <Badge variant="neutral" size="sm">
              Non-billable
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
};

export default TimeEntryCard;
