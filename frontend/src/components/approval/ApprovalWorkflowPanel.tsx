import React, { useState } from 'react';
import {
  FileText,
  CheckCircle2,
  XCircle,
  MessageSquare,
  AlertTriangle,
  Clock,
  User,
  Calendar,
  TrendingUp,
  Send
} from 'lucide-react';
import { ApprovalAction, ApprovalDecision, ApprovalStage } from '../../types/approval';

interface ApprovalWorkflowPanelProps {
  stage: ApprovalStage;
  projectId: string;
  projectName: string;
  userRole: string;
  onApprovalAction: (action: ApprovalAction, comments: string) => void;
}

const ApprovalWorkflowPanel: React.FC<ApprovalWorkflowPanelProps> = ({
  stage,
  projectId,
  projectName,
  userRole,
  onApprovalAction
}) => {
  const [selectedAction, setSelectedAction] = useState<ApprovalAction | null>(null);
  const [comments, setComments] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const approvalActions = {
    draft: [
      { action: 'approve' as ApprovalAction, label: 'APPROVE DRAFT', icon: CheckCircle2, color: 'green', description: 'Moves to Planning Stage' },
      { action: 'request-revisions' as ApprovalAction, label: 'REQUEST CHANGES', icon: MessageSquare, color: 'yellow', description: 'Returns to Manager' },
      { action: 'reject' as ApprovalAction, label: 'REJECT', icon: XCircle, color: 'red', description: 'Project Cancelled' },
    ],
    planning: [
      { action: 'approve' as ApprovalAction, label: 'APPROVE PLAN', icon: CheckCircle2, color: 'green', description: 'Moves to Execution' },
      { action: 'request-revisions' as ApprovalAction, label: 'REQUEST REVISIONS', icon: MessageSquare, color: 'yellow', description: 'Returns to Manager' },
    ],
    review: [
      { action: 'approve' as ApprovalAction, label: 'APPROVE WORK', icon: CheckCircle2, color: 'green', description: 'Forward to Manager' },
      { action: 'request-revisions' as ApprovalAction, label: 'REQUEST REVISIONS', icon: MessageSquare, color: 'yellow', description: 'Return to Team Member' },
      { action: 'hold' as ApprovalAction, label: 'HOLD FOR DISCUSSION', icon: Clock, color: 'orange', description: 'Flag for Meeting' },
    ],
    approval: [
      { action: 'approve' as ApprovalAction, label: 'APPROVE FINAL', icon: CheckCircle2, color: 'green', description: 'Ready for Delivery' },
      { action: 'approve-with-comments' as ApprovalAction, label: 'APPROVE WITH COMMENTS', icon: MessageSquare, color: 'blue', description: 'Approved with Notes' },
      { action: 'approve-with-qualification' as ApprovalAction, label: 'APPROVE WITH QUALIFICATION', icon: AlertTriangle, color: 'yellow', description: 'Additional Disclosures Required' },
      { action: 'request-revisions' as ApprovalAction, label: 'REQUEST REVISIONS', icon: MessageSquare, color: 'orange', description: 'Returns to Manager' },
      { action: 'reject' as ApprovalAction, label: 'REJECT FINAL', icon: XCircle, color: 'red', description: 'Requires Complete Rework' },
    ],
  };

  const currentActions = approvalActions[stage as keyof typeof approvalActions] || [];

  const getColorClasses = (color: string) => {
    const colors = {
      green: 'bg-green-50 border-green-300 hover:bg-green-100 text-green-700',
      blue: 'bg-blue-50 border-blue-300 hover:bg-blue-100 text-blue-700',
      yellow: 'bg-yellow-50 border-yellow-300 hover:bg-yellow-100 text-yellow-700',
      orange: 'bg-orange-50 border-orange-300 hover:bg-orange-100 text-orange-700',
      red: 'bg-red-50 border-red-300 hover:bg-red-100 text-red-700',
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const handleActionSelect = (action: ApprovalAction) => {
    setSelectedAction(action);
    setShowConfirmation(true);
  };

  const handleSubmit = () => {
    if (selectedAction) {
      onApprovalAction(selectedAction, comments);
      setShowConfirmation(false);
      setSelectedAction(null);
      setComments('');
    }
  };

  const getStageLabel = (stage: ApprovalStage) => {
    const labels = {
      draft: 'Draft & Initiation',
      planning: 'Planning & Setup',
      execution: 'Execution & Fieldwork',
      review: 'Review & Validation',
      approval: 'Final Approval & Sign-Off',
      delivery: 'Delivery & Client Acceptance',
      archive: 'Archival & Follow-Up',
    };
    return labels[stage];
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      {/* Header */}
      <div className="border-b border-gray-200 pb-4 mb-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-gray-800">
            Approval Workflow
          </h2>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
            {getStageLabel(stage)}
          </span>
        </div>
        <p className="text-gray-600">{projectName}</p>
        <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <FileText className="w-4 h-4" />
            <span>Project ID: {projectId}</span>
          </div>
          <div className="flex items-center gap-1">
            <User className="w-4 h-4" />
            <span>Your Role: {userRole}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{new Date().toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      {/* Approval Actions */}
      {!showConfirmation ? (
        <>
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-3">
              Select Action:
            </h3>
          </div>

          <div className="grid gap-4 mb-6">
            {currentActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.action}
                  onClick={() => handleActionSelect(action.action)}
                  className={`
                    p-4 border-2 rounded-lg transition-all duration-200
                    ${getColorClasses(action.color)}
                    hover:scale-102 hover:shadow-md
                  `}
                >
                  <div className="flex items-start gap-3">
                    <Icon className="w-6 h-6 flex-shrink-0 mt-1" />
                    <div className="flex-1 text-left">
                      <div className="font-bold text-lg mb-1">
                        {action.label}
                      </div>
                      <div className="text-sm opacity-80">
                        {action.description}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Additional Information */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-800">
                <p className="font-semibold mb-1">Approval Guidelines:</p>
                <ul className="list-disc list-inside space-y-1 text-blue-700">
                  <li>Review all documents thoroughly before approving</li>
                  <li>Provide specific comments when requesting revisions</li>
                  <li>Approval actions are logged and timestamped</li>
                  <li>Digital signatures are legally binding</li>
                </ul>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Confirmation Panel */
        <div className="space-y-6">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Confirm Action: {currentActions.find(a => a.action === selectedAction)?.label}
            </h3>
            <p className="text-gray-600 text-sm">
              {currentActions.find(a => a.action === selectedAction)?.description}
            </p>
          </div>

          {/* Comments Section */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Comments / Notes {selectedAction === 'approve' ? '(Optional)' : '(Required)'}:
            </label>
            <textarea
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={5}
              placeholder="Enter your comments, feedback, or reasons for this decision..."
              required={selectedAction !== 'approve'}
            />
          </div>

          {/* Digital Signature Notice */}
          {selectedAction === 'approve' && stage === 'approval' && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-yellow-800">
                  <p className="font-semibold mb-1">⚠️ Digital Signature Required</p>
                  <p>By confirming this approval, you are digitally signing this document. Your signature will be:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Timestamped with date and time</li>
                    <li>Logged with your IP address</li>
                    <li>Embedded in all final documents</li>
                    <li>Legally binding</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleSubmit}
              disabled={!comments && selectedAction !== 'approve'}
              className={`
                flex-1 px-6 py-3 rounded-lg font-semibold text-white
                transition-all duration-200 flex items-center justify-center gap-2
                ${selectedAction === 'approve' || selectedAction === 'approve-with-comments' || selectedAction === 'approve-with-qualification'
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-blue-600 hover:bg-blue-700'
                }
                disabled:opacity-50 disabled:cursor-not-allowed
                hover:shadow-lg
              `}
            >
              <Send className="w-5 h-5" />
              Confirm & Submit
            </button>
            <button
              onClick={() => {
                setShowConfirmation(false);
                setSelectedAction(null);
                setComments('');
              }}
              className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-semibold transition-all duration-200"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApprovalWorkflowPanel;
