import React, { useState } from 'react';
import { CheckCircle, XCircle, AlertTriangle, FileText, TrendingUp, Users, Clock, MessageSquare } from 'lucide-react';
import { PendingApproval, ApprovalAction } from '../../types/partnerDashboard';

interface FinalApprovalsDashboardProps {
  approvals: PendingApproval[];
  onApprove: (action: ApprovalAction) => void;
  onRequestChanges: (action: ApprovalAction) => void;
  onEscalate: (projectId: string) => void;
}

export const FinalApprovalsDashboard: React.FC<FinalApprovalsDashboardProps> = ({
  approvals,
  onApprove,
  onRequestChanges,
  onEscalate,
}) => {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [showActionModal, setShowActionModal] = useState(false);
  const [actionType, setActionType] = useState<'approve' | 'request-changes' | 'escalate'>('approve');
  const [comments, setComments] = useState('');
  const [changesRequired, setChangesRequired] = useState<string[]>([]);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'low': return <CheckCircle className="w-4 h-4" />;
      case 'medium': return <AlertTriangle className="w-4 h-4" />;
      case 'high': return <XCircle className="w-4 h-4" />;
      default: return null;
    }
  };

  const handleAction = (project: PendingApproval, type: 'approve' | 'request-changes' | 'escalate') => {
    setSelectedProject(project.projectId);
    setActionType(type);
    setShowActionModal(true);
  };

  const submitAction = () => {
    if (!selectedProject) return;

    const action: ApprovalAction = {
      type: actionType,
      projectId: selectedProject,
      comments,
      changesRequired: changesRequired.length > 0 ? changesRequired : undefined,
      approvedBy: 'Current Partner', // In real app, get from auth context
      approvedDate: new Date(),
    };

    if (actionType === 'approve') {
      onApprove(action);
    } else if (actionType === 'request-changes') {
      onRequestChanges(action);
    } else if (actionType === 'escalate') {
      onEscalate(selectedProject);
    }

    // Reset form
    setShowActionModal(false);
    setSelectedProject(null);
    setComments('');
    setChangesRequired([]);
  };

  const addChangeRequirement = () => {
    const newChange = prompt('Enter change requirement:');
    if (newChange) {
      setChangesRequired([...changesRequired, newChange]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <CheckCircle className="w-7 h-7 text-primary-600" />
            Final Approvals Awaiting ({approvals.length})
          </h2>
          <p className="text-gray-600 mt-1">Projects needing final partner sign-off</p>
        </div>

        {approvals.length > 0 && (
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              Approve All
            </button>
            <button className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors">
              Request Revisions
            </button>
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
              Escalate to Committee
            </button>
          </div>
        )}
      </div>

      {/* Approvals List */}
      <div className="space-y-4">
        {approvals.length === 0 ? (
          <div className="bg-white rounded-xl border-2 border-gray-200 p-12 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">All Caught Up!</h3>
            <p className="text-gray-600">No projects awaiting final approval at this time.</p>
          </div>
        ) : (
          approvals.map((approval, index) => (
            <div
              key={approval.projectId}
              className="bg-white rounded-xl border-2 border-gray-200 hover:border-primary-300 transition-all p-6"
            >
              {/* Project Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">
                      {index + 1}. {approval.clientName} - {approval.projectName}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border flex items-center gap-1 ${getRiskColor(approval.riskLevel)}`}>
                      {getRiskIcon(approval.riskLevel)}
                      {approval.riskLevel.toUpperCase()} RISK
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      Manager: <strong>{approval.manager}</strong>
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      Job Incharge: <strong>{approval.jobIncharge}</strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* Status Indicators */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center gap-2 text-gray-600 text-xs mb-1">
                    <CheckCircle className="w-4 h-4" />
                    Team Work
                  </div>
                  <div className="font-semibold text-green-600">Completed ✓</div>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center gap-2 text-gray-600 text-xs mb-1">
                    <TrendingUp className="w-4 h-4" />
                    Quality Score
                  </div>
                  <div className="font-semibold text-blue-600">{approval.qualityScore}%</div>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center gap-2 text-gray-600 text-xs mb-1">
                    <TrendingUp className="w-4 h-4" />
                    Budget Variance
                  </div>
                  <div className={`font-semibold ${approval.budgetVariance < 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {approval.budgetVariance > 0 ? '+' : ''}{approval.budgetVariance}%
                    {approval.budgetVariance < 0 ? ' (Under)' : ' (Over)'}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center gap-2 text-gray-600 text-xs mb-1">
                    <Users className="w-4 h-4" />
                    Client Satisfaction
                  </div>
                  <div className="font-semibold text-purple-600">{approval.clientSatisfaction}/5 ⭐</div>
                </div>
              </div>

              {/* Approval Status */}
              <div className="flex items-center gap-4 mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm">
                  <strong>Manager:</strong> Approved ✓
                </span>
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm">
                  <strong>Job Incharge:</strong> Approved ✓
                </span>
                {approval.readyForApproval && (
                  <>
                    <AlertTriangle className="w-5 h-5 text-yellow-600" />
                    <span className="text-sm font-semibold text-yellow-700">
                      Ready for partner review
                    </span>
                  </>
                )}
              </div>

              {/* Findings (if high risk) */}
              {approval.findings.length > 0 && (
                <div className="mb-4 p-3 bg-red-50 rounded-lg border border-red-200">
                  <div className="flex items-center gap-2 text-red-700 font-semibold mb-2">
                    <XCircle className="w-5 h-5" />
                    Key Findings ({approval.findings.length})
                  </div>
                  <ul className="list-disc list-inside text-sm text-red-600 space-y-1">
                    {approval.findings.map((finding, idx) => (
                      <li key={idx}>{finding}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Documents */}
              <div className="mb-4">
                <div className="flex items-center gap-2 text-gray-700 font-semibold mb-2">
                  <FileText className="w-5 h-5" />
                  Documents ({approval.documents.length})
                </div>
                <div className="flex flex-wrap gap-2">
                  {approval.documents.map((doc) => (
                    <button
                      key={doc.id}
                      className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 text-sm flex items-center gap-1"
                    >
                      <FileText className="w-4 h-4" />
                      {doc.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                  onClick={() => handleAction(approval, 'approve')}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  Approve Final
                </button>
                <button
                  onClick={() => handleAction(approval, 'request-changes')}
                  className="flex-1 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors font-semibold flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-5 h-5" />
                  Request Changes
                </button>
                {approval.riskLevel === 'high' && (
                  <button
                    onClick={() => handleAction(approval, 'escalate')}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold flex items-center justify-center gap-2"
                  >
                    <AlertTriangle className="w-5 h-5" />
                    Escalate
                  </button>
                )}
                <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-semibold">
                  Review Documents
                </button>
                <button className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors font-semibold">
                  Schedule Client Meeting
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Action Modal */}
      {showActionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {actionType === 'approve' && 'Approve Final Sign-Off'}
              {actionType === 'request-changes' && 'Request Changes'}
              {actionType === 'escalate' && 'Escalate to Committee'}
            </h3>

            <div className="space-y-4">
              {actionType === 'approve' && (
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-green-700">
                    You are about to give final partner approval for this project. This will:
                  </p>
                  <ul className="list-disc list-inside text-green-600 mt-2 space-y-1">
                    <li>Mark project as complete</li>
                    <li>Allow final report delivery to client</li>
                    <li>Close out project billing</li>
                    <li>Archive project documentation</li>
                  </ul>
                </div>
              )}

              {actionType === 'request-changes' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Changes Required
                  </label>
                  <div className="space-y-2">
                    {changesRequired.map((change, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={change}
                          onChange={(e) => {
                            const newChanges = [...changesRequired];
                            newChanges[idx] = e.target.value;
                            setChangesRequired(newChanges);
                          }}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg"
                        />
                        <button
                          onClick={() => setChangesRequired(changesRequired.filter((_, i) => i !== idx))}
                          className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={addChangeRequirement}
                      className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200"
                    >
                      + Add Change Requirement
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Comments
                </label>
                <textarea
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Add your comments here..."
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={submitAction}
                  className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold"
                >
                  Confirm {actionType === 'approve' ? 'Approval' : actionType === 'request-changes' ? 'Changes' : 'Escalation'}
                </button>
                <button
                  onClick={() => setShowActionModal(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
