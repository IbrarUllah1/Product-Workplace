// 📋 REVIEW WORKFLOW COMPONENT - 5-Level Review System
// Complete workflow visualization and management

import React, { useState } from 'react';
import {
  CheckCircle, Clock, XCircle, ArrowRight,
  User, Users, Briefcase, Building2, Shield, FileText,
  TrendingUp, Calendar, MessageCircle, Flag, RotateCcw
} from 'lucide-react';
import {
  ReviewTask,
  ReviewLevel,
  ReviewStatus,
  RiskLevel,
} from '../types/reviewSystem';
import ReviewService from '../services/ReviewService';

interface ReviewWorkflowProps {
  task: ReviewTask;
}

const ReviewWorkflow: React.FC<ReviewWorkflowProps> = ({ task }) => {
  const [selectedLevel, setSelectedLevel] = useState<ReviewLevel | null>(null);

  // Get required review levels based on risk
  const requiredLevels = ReviewService.Risk.getRequiredReviewLevels(task.riskLevel);

  // Define review level configuration
  const reviewLevelConfig: Record<ReviewLevel, {
    title: string;
    icon: React.ElementType;
    color: string;
    bgColor: string;
    borderColor: string;
    description: string;
  }> = {
    'self-review': {
      title: 'Level 1: Self-Review',
      icon: User,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      description: 'Preparer self-check before submission',
    },
    'peer-review': {
      title: 'Level 2: Peer Review',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      description: 'Same level colleague review',
    },
    'supervisor-review': {
      title: 'Level 3: Supervisor Review',
      icon: Briefcase,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
      description: 'Job Incharge quality control',
    },
    'manager-review': {
      title: 'Level 4: Manager Review',
      icon: Building2,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50',
      borderColor: 'border-cyan-200',
      description: 'Manager strategic oversight',
    },
    'partner-review': {
      title: 'Level 5: Partner Review',
      icon: Shield,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      description: 'Partner final authority',
    },
  };

  // Get status for each level
  const getLevelStatus = (level: ReviewLevel): 'completed' | 'in-progress' | 'pending' | 'not-required' => {
    if (!requiredLevels.includes(level)) return 'not-required';

    const levelIndex = requiredLevels.indexOf(level);
    const currentIndex = requiredLevels.indexOf(task.currentReviewLevel);

    if (levelIndex < currentIndex) return 'completed';
    if (levelIndex === currentIndex) return 'in-progress';
    return 'pending';
  };

  // Render status badge
  const StatusBadge: React.FC<{ status: ReviewStatus }> = ({ status }) => {
    const statusConfig: Record<ReviewStatus, { label: string; color: string; icon: React.ElementType }> = {
      'draft': { label: 'Draft', color: 'bg-gray-100 text-gray-700', icon: FileText },
      'self-review-complete': { label: 'Self-Review Complete', color: 'bg-blue-100 text-blue-700', icon: CheckCircle },
      'pending-peer-review': { label: 'Pending Peer Review', color: 'bg-purple-100 text-purple-700', icon: Clock },
      'peer-review-in-progress': { label: 'Peer Review In Progress', color: 'bg-purple-100 text-purple-700', icon: TrendingUp },
      'pending-supervisor-review': { label: 'Pending Supervisor', color: 'bg-indigo-100 text-indigo-700', icon: Clock },
      'supervisor-review-in-progress': { label: 'Supervisor Reviewing', color: 'bg-indigo-100 text-indigo-700', icon: TrendingUp },
      'pending-manager-review': { label: 'Pending Manager', color: 'bg-cyan-100 text-cyan-700', icon: Clock },
      'manager-review-in-progress': { label: 'Manager Reviewing', color: 'bg-cyan-100 text-cyan-700', icon: TrendingUp },
      'pending-partner-review': { label: 'Pending Partner', color: 'bg-emerald-100 text-emerald-700', icon: Clock },
      'partner-review-in-progress': { label: 'Partner Reviewing', color: 'bg-emerald-100 text-emerald-700', icon: TrendingUp },
      'returned-for-corrections': { label: 'Returned for Corrections', color: 'bg-orange-100 text-orange-700', icon: RotateCcw },
      'approved': { label: 'Approved', color: 'bg-green-100 text-green-700', icon: CheckCircle },
      'rejected': { label: 'Rejected', color: 'bg-red-100 text-red-700', icon: XCircle },
      'escalated': { label: 'Escalated', color: 'bg-red-100 text-red-700', icon: Flag },
    };

    const config = statusConfig[status];
    const Icon = config.icon;

    return (
      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${config.color}`}>
        <Icon className="w-4 h-4" />
        {config.label}
      </div>
    );
  };

  // Risk level badge
  const RiskBadge: React.FC<{ risk: RiskLevel }> = ({ risk }) => {
    const riskConfig: Record<RiskLevel, { label: string; color: string; zone: string }> = {
      'low': { label: 'Low Risk', color: 'bg-green-100 text-green-700 border-green-200', zone: 'Green Zone' },
      'moderate': { label: 'Moderate Risk', color: 'bg-yellow-100 text-yellow-700 border-yellow-200', zone: 'Yellow Zone' },
      'high': { label: 'High Risk', color: 'bg-orange-100 text-orange-700 border-orange-200', zone: 'Red Zone' },
      'critical': { label: 'Critical Risk', color: 'bg-red-100 text-red-700 border-red-200', zone: 'Black Zone' },
    };

    const config = riskConfig[risk];
    const intensity = ReviewService.Risk.getReviewIntensity(risk);

    return (
      <div className={`inline-flex flex-col border-2 rounded-lg p-3 ${config.color}`}>
        <span className="font-bold text-lg">{config.label}</span>
        <span className="text-sm">{config.zone} • {intensity.samplePercentage}% Review</span>
        <span className="text-xs mt-1">{intensity.minimumReviewLevels} levels required</span>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-white rounded-lg border-2 border-gray-200 p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{task.taskName}</h2>
            <p className="text-gray-600 mt-1">Task #{task.taskNumber} • {task.projectName}</p>
          </div>
          <StatusBadge status={task.currentStatus} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
          <div>
            <span className="text-sm text-gray-600">Preparer</span>
            <p className="font-medium text-gray-900">{task.preparerName}</p>
          </div>
          <div>
            <span className="text-sm text-gray-600">Audit Area</span>
            <p className="font-medium text-gray-900">{task.auditArea.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}</p>
          </div>
          <div>
            <span className="text-sm text-gray-600">Complexity</span>
            <p className="font-medium text-gray-900 capitalize">{task.complexity}</p>
          </div>
          <div>
            <RiskBadge risk={task.riskLevel} />
          </div>
        </div>
      </div>

      {/* 5-Level Workflow Visualization */}
      <div className="bg-white rounded-lg border-2 border-gray-200 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">
          📋 Review Workflow Progress
        </h3>

        <div className="space-y-4">
          {requiredLevels.map((level, index) => {
            const config = reviewLevelConfig[level];
            const status = getLevelStatus(level);
            const Icon = config.icon;
            const isLast = index === requiredLevels.length - 1;

            return (
              <div key={level}>
                <div
                  className={`
                    border-2 rounded-lg p-4 transition-all cursor-pointer
                    ${status === 'completed' ? 'bg-green-50 border-green-300' : ''}
                    ${status === 'in-progress' ? `${config.bgColor} ${config.borderColor} border-4` : ''}
                    ${status === 'pending' ? 'bg-gray-50 border-gray-200' : ''}
                    ${status === 'not-required' ? 'bg-gray-100 border-gray-300 opacity-50' : ''}
                    hover:shadow-md
                  `}
                  onClick={() => setSelectedLevel(selectedLevel === level ? null : level)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`
                        w-12 h-12 rounded-full flex items-center justify-center
                        ${status === 'completed' ? 'bg-green-100' : config.bgColor}
                      `}>
                        <Icon className={`w-6 h-6 ${status === 'completed' ? 'text-green-600' : config.color}`} />
                      </div>
                      
                      <div>
                        <h4 className="font-bold text-gray-900">{config.title}</h4>
                        <p className="text-sm text-gray-600">{config.description}</p>
                      </div>
                    </div>

                    {/* Status indicator */}
                    <div className="flex items-center gap-3">
                      {status === 'completed' && (
                        <div className="flex items-center gap-2 text-green-600">
                          <CheckCircle className="w-6 h-6" />
                          <span className="font-medium">Complete</span>
                        </div>
                      )}
                      {status === 'in-progress' && (
                        <div className="flex items-center gap-2 text-blue-600 animate-pulse">
                          <TrendingUp className="w-6 h-6" />
                          <span className="font-medium">In Progress</span>
                        </div>
                      )}
                      {status === 'pending' && (
                        <div className="flex items-center gap-2 text-gray-400">
                          <Clock className="w-6 h-6" />
                          <span className="font-medium">Pending</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Expanded details */}
                  {selectedLevel === level && (
                    <div className="mt-4 pt-4 border-t-2 border-gray-200">
                      <ReviewLevelDetails task={task} level={level} />
                    </div>
                  )}
                </div>

                {/* Connector arrow */}
                {!isLast && (
                  <div className="flex justify-center my-2">
                    <ArrowRight className={`w-6 h-6 ${
                      status === 'completed' ? 'text-green-500' : 'text-gray-300'
                    }`} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Review Comments Section */}
      {task.reviewComments.length > 0 && (
        <div className="bg-white rounded-lg border-2 border-gray-200 p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <MessageCircle className="w-6 h-6" />
            Review Comments ({task.reviewComments.length})
          </h3>
          
          <div className="space-y-3">
            {task.reviewComments.map((comment) => (
              <div key={comment.id} className={`
                border-l-4 p-4 rounded-r-lg
                ${comment.severity === 'critical' ? 'border-red-500 bg-red-50' : ''}
                ${comment.severity === 'major' ? 'border-orange-500 bg-orange-50' : ''}
                ${comment.severity === 'moderate' ? 'border-yellow-500 bg-yellow-50' : ''}
                ${comment.severity === 'minor' ? 'border-blue-500 bg-blue-50' : ''}
              `}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <span className="font-medium text-gray-900">{comment.reviewerName}</span>
                    <span className="text-gray-600 text-sm ml-2">
                      {comment.commentNumber} • Ref: {comment.referenceNumber}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(comment.timestamp).toLocaleString()}
                  </span>
                </div>
                <p className="text-gray-800 mb-2">{comment.commentText}</p>
                <div className="flex items-center gap-3 text-sm">
                  <span className={`
                    px-2 py-1 rounded capitalize
                    ${comment.severity === 'critical' ? 'bg-red-100 text-red-700' : ''}
                    ${comment.severity === 'major' ? 'bg-orange-100 text-orange-700' : ''}
                    ${comment.severity === 'moderate' ? 'bg-yellow-100 text-yellow-700' : ''}
                    ${comment.severity === 'minor' ? 'bg-blue-100 text-blue-700' : ''}
                  `}>
                    {comment.severity}
                  </span>
                  <span className="text-gray-600 capitalize">
                    {comment.actionRequired.replace(/-/g, ' ')}
                  </span>
                  <span className={`
                    px-2 py-1 rounded capitalize
                    ${comment.disposition === 'open' ? 'bg-gray-100 text-gray-700' : 'bg-green-100 text-green-700'}
                  `}>
                    {comment.disposition}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Timeline & Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border-2 border-gray-200 p-4">
          <Calendar className="w-8 h-8 text-blue-600 mb-2" />
          <h4 className="font-medium text-gray-600 text-sm">Created</h4>
          <p className="text-lg font-bold text-gray-900">
            {new Date(task.createdDate).toLocaleDateString()}
          </p>
        </div>

        <div className="bg-white rounded-lg border-2 border-gray-200 p-4">
          <Clock className="w-8 h-8 text-orange-600 mb-2" />
          <h4 className="font-medium text-gray-600 text-sm">Total Review Time</h4>
          <p className="text-lg font-bold text-gray-900">
            {task.totalReviewTime} hours
          </p>
        </div>

        <div className="bg-white rounded-lg border-2 border-gray-200 p-4">
          <TrendingUp className="w-8 h-8 text-green-600 mb-2" />
          <h4 className="font-medium text-gray-600 text-sm">Returns</h4>
          <p className="text-lg font-bold text-gray-900">
            {task.returns.length}
          </p>
        </div>
      </div>
    </div>
  );
};

// Review Level Details Component
const ReviewLevelDetails: React.FC<{ task: ReviewTask; level: ReviewLevel }> = ({ task, level }) => {
  const getReviewData = () => {
    switch (level) {
      case 'self-review':
        return task.selfReview;
      case 'peer-review':
        return task.peerReview;
      case 'supervisor-review':
        return task.supervisorReview;
      case 'manager-review':
        return task.managerReview;
      case 'partner-review':
        return task.partnerReview;
      default:
        return null;
    }
  };

  const reviewData = getReviewData();

  if (!reviewData) {
    return (
      <div className="text-center py-4 text-gray-500">
        <Clock className="w-12 h-12 mx-auto mb-2 text-gray-400" />
        <p>Review not yet started</p>
      </div>
    );
  }

  // Type guard to check if reviewData has reviewerName and reviewDate
  const hasReviewerInfo = (data: any): data is { reviewerName: string; reviewDate: Date } => {
    return 'reviewerName' in data && 'reviewDate' in data;
  };

  if (!hasReviewerInfo(reviewData)) {
    return (
      <div className="text-center py-4 text-gray-500">
        <p>Review information not available</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="text-gray-600">Reviewer:</span>
          <span className="font-medium text-gray-900 ml-2">{reviewData.reviewerName}</span>
        </div>
        <div>
          <span className="text-gray-600">Review Date:</span>
          <span className="font-medium text-gray-900 ml-2">
            {new Date(reviewData.reviewDate).toLocaleDateString()}
          </span>
        </div>
      </div>
      
      {level === 'peer-review' && 'overallScore' in reviewData && (
        <div className="bg-blue-50 rounded p-3">
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-700">Overall Score:</span>
            <span className="text-2xl font-bold text-blue-600">{reviewData.overallScore.toFixed(2)}/5.0</span>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2 text-xs">
            <div>
              <span className="text-gray-600">Technical:</span>
              <span className="font-medium ml-1">{reviewData.technicalAccuracy.score.toFixed(1)}</span>
            </div>
            <div>
              <span className="text-gray-600">Documentation:</span>
              <span className="font-medium ml-1">{reviewData.documentationQuality.score.toFixed(1)}</span>
            </div>
            <div>
              <span className="text-gray-600">Risk:</span>
              <span className="font-medium ml-1">{reviewData.riskAssessment.score.toFixed(1)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewWorkflow;
