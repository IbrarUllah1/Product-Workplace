import React, { useState } from 'react';
import { useWorkflow } from '../../contexts/WorkflowContext';
import { useAuth } from '../../contexts/AuthContext';
import { WorkflowTask } from '../../types/workflow';
import { 
  X, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Clock,
  User,
  FileText,
  ArrowRight,
  MessageSquare
} from 'lucide-react';

interface ReviewTaskModalProps {
  task: WorkflowTask;
  level: 'job-incharge' | 'manager' | 'partner';
  onClose: () => void;
}

const ReviewTaskModal: React.FC<ReviewTaskModalProps> = ({ task, level, onClose }) => {
  const { reviewTask, submitToManager, submitToPartner } = useWorkflow();
  const { user } = useAuth();
  
  const [reviewNotes, setReviewNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const levelNames = {
    'job-incharge': 'Job Incharge',
    'manager': 'Manager',
    'partner': 'Partner'
  };

  const nextLevel = {
    'job-incharge': 'Manager',
    'manager': 'Partner',
    'partner': 'Final Approval'
  };

  const handleApprove = async () => {
    if (!reviewNotes.trim()) {
      alert('Please provide review notes');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Review and forward to next level
      if (level === 'job-incharge') {
        submitToManager(task.id, reviewNotes);
      } else if (level === 'manager') {
        submitToPartner(task.id, reviewNotes);
      } else {
        // Partner final approval
        reviewTask(task.id, true, reviewNotes, 'partner');
      }
      
      alert(`Task approved and forwarded to ${nextLevel[level]}`);
      onClose();
    } catch (error) {
      alert('Error approving task');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReject = () => {
    if (!reviewNotes.trim()) {
      alert('Please provide reason for rejection');
      return;
    }

    setIsSubmitting(true);
    
    try {
      reviewTask(task.id, false, reviewNotes, level);
      alert('Task sent back for revision');
      onClose();
    } catch (error) {
      alert('Error rejecting task');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getReviewLevelColor = (reviewLevel: string) => {
    const colors: Record<string, string> = {
      'team-member': 'bg-blue-100 text-blue-800',
      'job-incharge': 'bg-purple-100 text-purple-800',
      'manager': 'bg-indigo-100 text-indigo-800',
      'partner': 'bg-green-100 text-green-800'
    };
    return colors[reviewLevel] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-600" />;
      case 'revision-requested':
        return <AlertCircle className="w-4 h-4 text-yellow-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center mb-2">
              <FileText className="w-6 h-6 mr-2" />
              <h2 className="text-xl font-bold">Task Review - {levelNames[level]}</h2>
            </div>
            <h3 className="text-lg text-indigo-100">{task.title}</h3>
          </div>
          <button 
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Task Details */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-800 mb-3">Task Details</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Assigned To:</span>
                <span className="font-medium">{task.assignedTo.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Assigned By:</span>
                <span className="font-medium">{task.assignedBy.name}</span>
              </div>
              {task.jobIncharge && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Job Incharge:</span>
                  <span className="font-medium">{task.jobIncharge.name}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-600">Due Date:</span>
                <span className="font-medium">{task.dueDate.toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Priority:</span>
                <span className={`font-semibold ${
                  task.priority === 'high' ? 'text-red-600' :
                  task.priority === 'medium' ? 'text-yellow-600' :
                  'text-green-600'
                }`}>
                  {task.priority.toUpperCase()}
                </span>
              </div>
              {task.estimatedTime && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Estimated Time:</span>
                  <span className="font-medium">{task.estimatedTime} hours</span>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Description</h4>
            <p className="text-gray-700 text-sm">{task.description}</p>
          </div>

          {/* Scope (if available) */}
          {task.scope && (
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Scope of Work</h4>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-gray-700 text-sm whitespace-pre-wrap">{task.scope}</p>
              </div>
            </div>
          )}

          {/* Attachments */}
          {task.attachments && task.attachments.length > 0 && (
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Attachments ({task.attachments.length})</h4>
              <div className="space-y-2">
                {task.attachments.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <FileText className="w-4 h-4 text-gray-500 mr-2" />
                      <span className="text-sm font-medium">{doc.name}</span>
                    </div>
                    <span className="text-xs text-gray-500">{(doc.size / 1024).toFixed(1)} KB</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Review History */}
          {task.reviewChain && task.reviewChain.length > 0 && (
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Review History</h4>
              <div className="space-y-3">
                {task.reviewChain.map((review, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center">
                        {getStatusIcon(review.status)}
                        <span className={`ml-2 px-2 py-1 rounded-full text-xs font-semibold ${getReviewLevelColor(review.level)}`}>
                          {review.level.replace(/-/g, ' ').toUpperCase()}
                        </span>
                      </div>
                      {review.reviewedAt && (
                        <span className="text-xs text-gray-500">
                          {new Date(review.reviewedAt).toLocaleString()}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-700 mb-2">
                      <User className="w-4 h-4 mr-2" />
                      <span className="font-medium">{review.reviewer.name}</span>
                      <span className="ml-2 text-gray-500">({review.reviewer.role})</span>
                    </div>
                    
                    {review.notes && (
                      <div className="flex items-start text-sm mt-2">
                        <MessageSquare className="w-4 h-4 text-gray-400 mr-2 mt-0.5" />
                        <p className="text-gray-700 flex-1">{review.notes}</p>
                      </div>
                    )}
                    
                    {review.timeSpent && (
                      <div className="flex items-center text-xs text-gray-500 mt-2">
                        <Clock className="w-3 h-3 mr-1" />
                        <span>Time spent: {review.timeSpent} hours</span>
                      </div>
                    )}

                    {/* Show arrow to next level if approved */}
                    {review.status === 'approved' && index < task.reviewChain!.length - 1 && (
                      <div className="flex justify-center mt-3">
                        <ArrowRight className="w-5 h-5 text-gray-400" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Comments */}
          {task.comments.length > 0 && (
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Comments</h4>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {task.comments.map((comment) => (
                  <div key={comment.id} className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-sm">{comment.author.name}</span>
                      <span className="text-xs text-gray-500">
                        {new Date(comment.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700">{comment.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Review Notes Input */}
          <div>
            <label className="block font-semibold text-gray-800 mb-2">
              Your Review Notes *
            </label>
            <textarea
              value={reviewNotes}
              onChange={(e) => setReviewNotes(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder={`Provide your ${levelNames[level]} review notes...`}
            />
            <p className="text-xs text-gray-500 mt-1">
              {level === 'partner' 
                ? 'Final approval comments' 
                : `This task will be forwarded to ${nextLevel[level]} for review`}
            </p>
          </div>

          {/* Next Reviewer Info */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
            <div className="flex items-center">
              <ArrowRight className="w-5 h-5 text-indigo-600 mr-2" />
              <div>
                <p className="text-sm font-medium text-indigo-900">
                  {level === 'partner' ? 'Final Approval Stage' : `Next Review Level: ${nextLevel[level]}`}
                </p>
                <p className="text-xs text-indigo-700 mt-1">
                  {level === 'partner' 
                    ? 'Your approval will complete the review chain' 
                    : `Task will be forwarded to ${nextLevel[level]} upon approval`}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-3">
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleReject}
            disabled={isSubmitting || !reviewNotes.trim()}
            className="flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <XCircle className="w-4 h-4 mr-2" />
            Request Revision
          </button>
          <button
            onClick={handleApprove}
            disabled={isSubmitting || !reviewNotes.trim()}
            className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            {level === 'partner' ? 'Approve Task' : `Approve & Forward to ${nextLevel[level]}`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewTaskModal;
