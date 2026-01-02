import React, { useState } from 'react';
import {
  Calendar,
  User,
  FileText,
  MessageSquare,
  AlertCircle,
  Clock,
  CheckCircle2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import Card from '../shared/Card';
import Badge from '../shared/Badge';
import type { AuditTask, TaskStatus } from '../../data/taskBoardMockData';
import { auditAreaLabels, riskRatingLabels } from '../../data/taskBoardMockData';

interface TaskCardProps {
  task: AuditTask;
  onDragStart: (e: React.DragEvent, task: AuditTask) => void;
  onTaskClick: (task: AuditTask) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onDragStart, onTaskClick }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const riskColors = {
    high: 'error' as const,
    medium: 'warning' as const,
    low: 'success' as const
  };

  const getDaysUntilDue = () => {
    const due = new Date(task.dueDate);
    const today = new Date();
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return { text: `${Math.abs(diffDays)}d overdue`, color: 'text-red-600' };
    if (diffDays === 0) return { text: 'Due today', color: 'text-orange-600' };
    if (diffDays === 1) return { text: 'Due tomorrow', color: 'text-orange-600' };
    return { text: `${diffDays}d left`, color: 'text-gray-600' };
  };

  const dueStatus = getDaysUntilDue();

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task)}
      className="bg-white rounded-lg border border-gray-200 p-4 mb-3 cursor-move 
                 hover:shadow-md hover:border-blue-300 transition-all duration-200"
      onClick={() => onTaskClick(task)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-2">
        <h4 className="font-semibold text-gray-900 text-sm flex-1 pr-2">
          {task.title}
        </h4>
        <Badge variant={riskColors[task.riskRating]} size="sm">
          {riskRatingLabels[task.riskRating]}
        </Badge>
      </div>

      {/* Audit Area */}
      <p className="text-xs text-gray-500 mb-3">
        {auditAreaLabels[task.auditArea]}
      </p>

      {/* Metadata */}
      <div className="space-y-2 mb-3">
        <div className="flex items-center text-xs text-gray-600">
          <User className="w-3 h-3 mr-1" />
          <span>{task.assignee.name}</span>
        </div>
        
        <div className={`flex items-center text-xs ${dueStatus.color}`}>
          <Calendar className="w-3 h-3 mr-1" />
          <span>{task.dueDate} • {dueStatus.text}</span>
        </div>

        {task.sampleSize && (
          <div className="flex items-center text-xs text-gray-600">
            <FileText className="w-3 h-3 mr-1" />
            <span>Sample: {task.sampleSize} items</span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <div className="flex items-center space-x-3 text-xs text-gray-500">
          {task.attachedDocuments.length > 0 && (
            <div className="flex items-center">
              <FileText className="w-3 h-3 mr-1" />
              <span>{task.attachedDocuments.length}</span>
            </div>
          )}
          {task.comments.length > 0 && (
            <div className="flex items-center">
              <MessageSquare className="w-3 h-3 mr-1" />
              <span>{task.comments.length}</span>
            </div>
          )}
        </div>
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsExpanded(!isExpanded);
          }}
          className="text-gray-400 hover:text-gray-600"
        >
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="mt-3 pt-3 border-t border-gray-100 space-y-2">
          <p className="text-xs text-gray-700">{task.description}</p>
          
          {task.attachedDocuments.length > 0 && (
            <div>
              <p className="text-xs font-medium text-gray-700 mb-1">Attached Documents:</p>
              {task.attachedDocuments.map((doc, idx) => (
                <div key={idx} className="text-xs text-blue-600 hover:underline cursor-pointer">
                  • {doc}
                </div>
              ))}
            </div>
          )}

          {task.completedDate && (
            <div className="flex items-center text-xs text-green-600">
              <CheckCircle2 className="w-3 h-3 mr-1" />
              <span>Completed: {task.completedDate}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TaskCard;
