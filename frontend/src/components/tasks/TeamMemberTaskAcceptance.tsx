import React, { useState } from 'react';
import { CheckCircle, XCircle, HelpCircle, Clock, Target, AlertCircle, FileText, User } from 'lucide-react';
import type { TaskAssignment, TaskAcceptanceStatus } from '../../types/firmManagement';

interface TeamMemberTaskAcceptanceProps {
  teamMemberId: string;
  teamMemberName: string;
}

const TeamMemberTaskAcceptance: React.FC<TeamMemberTaskAcceptanceProps> = ({
  teamMemberId,
  teamMemberName
}) => {
  // Mock data - replace with actual data from context/API
  const [pendingTasks, setPendingTasks] = useState<TaskAssignment[]>([
    {
      id: 'TASK-2025-12-001',
      projectId: 'ABC-2025-Q4-AUD-001',
      projectName: 'ABC Corp Q4 2025 Financial Audit',
      taskName: 'Review Revenue Recognition Controls',
      description: 'Perform detailed testing of revenue recognition controls for Q4 transactions. Focus on cutoff testing, revenue classification, and compliance with IFRS 15. Sample 25 high-value transactions and document findings.',
      assignedBy: 'JI-001',
      assignedByName: 'David Martinez',
      assignedTo: teamMemberId,
      assignedToName: teamMemberName,
      assignedToRole: 'junior-auditor',
      assignedAt: new Date('2025-12-20'),
      deadline: new Date('2025-12-30'),
      priority: 'high',
      estimatedHours: 12,
      status: 'pending',
      specificInstructions: 'Please use the revenue testing template provided. Pay special attention to transactions dated December 31st. Document any unusual patterns or deviations from company policy.',
      referenceDocuments: ['Revenue_Testing_Template.xlsx', 'IFRS15_Guidelines.pdf', 'Q4_Transaction_List.csv']
    },
    {
      id: 'TASK-2025-12-002',
      projectId: 'XYZ-2025-Q4-AUD-002',
      projectName: 'XYZ Ltd Q4 2025 Audit',
      taskName: 'Inventory Count Observation',
      description: 'Attend physical inventory count at XYZ warehouse on December 28th. Verify count procedures, perform test counts, and document observations. Ensure compliance with ISA 501.',
      assignedBy: 'JI-002',
      assignedByName: 'Sarah Chen',
      assignedTo: teamMemberId,
      assignedToName: teamMemberName,
      assignedToRole: 'junior-auditor',
      assignedAt: new Date('2025-12-21'),
      deadline: new Date('2025-12-28'),
      priority: 'urgent',
      estimatedHours: 8,
      status: 'pending',
      specificInstructions: 'Arrive at warehouse by 8:00 AM. Bring the observation checklist and testing procedures. Coordinate with warehouse manager Mr. Johnson. Take photos if allowed.',
      referenceDocuments: ['Inventory_Observation_Checklist.pdf', 'ISA501_Requirements.pdf']
    }
  ]);

  const [decisionModal, setDecisionModal] = useState<{
    isOpen: boolean;
    task: TaskAssignment | null;
    action: 'accept' | 'decline' | 'clarification' | null;
  }>({
    isOpen: false,
    task: null,
    action: null
  });

  const [decisionReason, setDecisionReason] = useState('');

  const handleOpenDecisionModal = (task: TaskAssignment, action: 'accept' | 'decline' | 'clarification') => {
    setDecisionModal({
      isOpen: true,
      task,
      action
    });
    setDecisionReason('');
  };

  const handleCloseDecisionModal = () => {
    setDecisionModal({
      isOpen: false,
      task: null,
      action: null
    });
    setDecisionReason('');
  };

  const handleConfirmDecision = () => {
    if (!decisionModal.task) return;

    if (decisionModal.action === 'decline' && !decisionReason.trim()) {
      alert('Please provide a reason for declining this task');
      return;
    }

    if (decisionModal.action === 'clarification' && !decisionReason.trim()) {
      alert('Please specify what clarifications you need');
      return;
    }

    // Remove task from pending list
    setPendingTasks(prev => prev.filter(t => t.id !== decisionModal.task?.id));

    // Show success message
    const messages = {
      accept: `✅ Task accepted! You can now start working on "${decisionModal.task.taskName}". It will appear in your active tasks.`,
      decline: `Task declined. A notification has been sent to ${decisionModal.task.assignedByName} with your reason.`,
      clarification: `Clarification request sent to ${decisionModal.task.assignedByName}. You'll be notified when they respond.`
    };

    alert(messages[decisionModal.action as keyof typeof messages]);
    handleCloseDecisionModal();
  };

  const getDaysUntilDeadline = (deadline: Date): number => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const deadlineDate = new Date(deadline);
    deadlineDate.setHours(0, 0, 0, 0);
    const diffTime = deadlineDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const getPriorityBadge = (priority: string) => {
    const configs = {
      urgent: { bg: 'bg-red-100', text: 'text-red-800', label: 'URGENT' },
      high: { bg: 'bg-orange-100', text: 'text-orange-800', label: 'HIGH' },
      medium: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'MEDIUM' },
      low: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'LOW' }
    };
    const config = configs[priority as keyof typeof configs];
    return (
      <span className={`px-2 py-1 ${config.bg} ${config.text} text-xs font-semibold rounded`}>
        {config.label} PRIORITY
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Target size={28} />
          My Task Assignments
        </h1>
        <p className="text-purple-100">Review and respond to tasks assigned to you</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pending Review</p>
              <p className="text-3xl font-bold text-purple-600">{pendingTasks.length}</p>
            </div>
            <HelpCircle className="text-purple-600" size={32} />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Tasks</p>
              <p className="text-3xl font-bold text-blue-600">4</p>
            </div>
            <Target className="text-blue-600" size={32} />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Completed</p>
              <p className="text-3xl font-bold text-green-600">15</p>
            </div>
            <CheckCircle className="text-green-600" size={32} />
          </div>
        </div>
      </div>

      {/* Pending Tasks List */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Tasks Requiring Your Response</h2>
        
        {pendingTasks.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <CheckCircle className="mx-auto text-green-600 mb-4" size={64} />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">All Caught Up!</h3>
            <p className="text-gray-600">No pending task assignments at this time.</p>
          </div>
        ) : (
          pendingTasks.map((task) => {
            const daysLeft = getDaysUntilDeadline(task.deadline);
            const isUrgent = daysLeft <= 3;
            
            return (
              <div key={task.id} className="bg-white rounded-lg shadow-sm border-l-4 border-l-purple-600 overflow-hidden">
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs font-semibold rounded">
                          PENDING RESPONSE
                        </span>
                        {getPriorityBadge(task.priority)}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {task.taskName}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {task.projectName}
                      </p>
                      <p className="text-xs text-gray-500 font-mono mt-1">
                        Task ID: {task.id} • Project: {task.projectId}
                      </p>
                    </div>
                  </div>

                  {/* Task Description */}
                  <div className="mb-4">
                    <p className="text-gray-700">{task.description}</p>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Deadline</p>
                      <p className={`font-semibold ${isUrgent ? 'text-red-600' : 'text-gray-900'}`}>
                        {task.deadline.toLocaleDateString()}
                      </p>
                      <p className={`text-xs ${isUrgent ? 'text-red-600' : 'text-gray-500'}`}>
                        {daysLeft > 0 ? `${daysLeft} days left` : daysLeft === 0 ? 'Due today' : 'Overdue'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Estimated Hours</p>
                      <p className="font-semibold text-gray-900">{task.estimatedHours} hours</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Assigned By</p>
                      <p className="font-semibold text-gray-900">{task.assignedByName}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Assigned On</p>
                      <p className="font-semibold text-gray-900">
                        {task.assignedAt.toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {/* Specific Instructions */}
                  {task.specificInstructions && (
                    <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-sm font-semibold text-blue-900 mb-2">
                        📋 Specific Instructions:
                      </p>
                      <p className="text-sm text-blue-800">{task.specificInstructions}</p>
                    </div>
                  )}

                  {/* Reference Documents */}
                  {task.referenceDocuments && task.referenceDocuments.length > 0 && (
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                        <FileText size={16} />
                        Reference Documents:
                      </p>
                      <div className="space-y-1">
                        {task.referenceDocuments.map((doc, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm text-blue-600 hover:underline cursor-pointer">
                            <FileText size={14} />
                            {doc}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleOpenDecisionModal(task, 'accept')}
                      className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium flex items-center justify-center gap-2"
                    >
                      <CheckCircle size={20} />
                      Accept Task
                    </button>
                    <button
                      onClick={() => handleOpenDecisionModal(task, 'clarification')}
                      className="flex-1 px-4 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 font-medium flex items-center justify-center gap-2"
                    >
                      <HelpCircle size={20} />
                      Request Clarification
                    </button>
                    <button
                      onClick={() => handleOpenDecisionModal(task, 'decline')}
                      className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium flex items-center justify-center gap-2"
                    >
                      <XCircle size={20} />
                      Decline Task
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Decision Modal */}
      {decisionModal.isOpen && decisionModal.task && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full">
            <div className={`p-6 rounded-t-lg ${
              decisionModal.action === 'accept' ? 'bg-green-600' :
              decisionModal.action === 'decline' ? 'bg-red-600' : 'bg-yellow-600'
            } text-white`}>
              <h2 className="text-2xl font-bold flex items-center gap-2">
                {decisionModal.action === 'accept' && <CheckCircle size={28} />}
                {decisionModal.action === 'decline' && <XCircle size={28} />}
                {decisionModal.action === 'clarification' && <HelpCircle size={28} />}
                {decisionModal.action === 'accept' && 'Accept Task'}
                {decisionModal.action === 'decline' && 'Decline Task'}
                {decisionModal.action === 'clarification' && 'Request Clarification'}
              </h2>
              <p className="text-sm opacity-90 mt-1">{decisionModal.task.taskName}</p>
            </div>

            <div className="p-6">
              {decisionModal.action === 'accept' && (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-green-900 font-semibold mb-2">
                      ✅ You're about to accept this task
                    </p>
                    <p className="text-sm text-green-800 mb-3">
                      Once accepted, this task will be added to your active tasks list. You can:
                    </p>
                    <ul className="text-sm text-green-800 space-y-1 ml-4">
                      <li>• Start working on it immediately</li>
                      <li>• Track your time spent</li>
                      <li>• Upload work papers and documents</li>
                      <li>• Submit for review when complete</li>
                      <li>• Communicate with {decisionModal.task.assignedByName} if needed</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Deadline:</span>
                        <span className="font-semibold text-gray-900 ml-2">
                          {decisionModal.task.deadline.toLocaleDateString()}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">Est. Hours:</span>
                        <span className="font-semibold text-gray-900 ml-2">
                          {decisionModal.task.estimatedHours}h
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {decisionModal.action === 'decline' && (
                <div className="space-y-4">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-900 font-semibold mb-2">
                      ⚠️ Please provide a reason for declining
                    </p>
                    <p className="text-sm text-red-800">
                      Your reason will be sent to {decisionModal.task.assignedByName} so they can reassign the task or adjust requirements.
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Reason for Declining *
                    </label>
                    <textarea
                      value={decisionReason}
                      onChange={(e) => setDecisionReason(e.target.value)}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="e.g., Insufficient time due to other commitments, lack of expertise in this area, etc."
                    />
                  </div>
                </div>
              )}

              {decisionModal.action === 'clarification' && (
                <div className="space-y-4">
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-yellow-900 font-semibold mb-2">
                      💬 Request Clarification
                    </p>
                    <p className="text-sm text-yellow-800">
                      Specify what information or clarification you need from {decisionModal.task.assignedByName}. They will respond and you can then decide whether to accept the task.
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      What clarifications do you need? *
                    </label>
                    <textarea
                      value={decisionReason}
                      onChange={(e) => setDecisionReason(e.target.value)}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      placeholder="e.g., Need more details about testing scope, unclear about deliverable format, access to required systems, etc."
                    />
                  </div>
                </div>
              )}

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleCloseDecisionModal}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmDecision}
                  className={`flex-1 px-6 py-3 text-white rounded-lg font-medium ${
                    decisionModal.action === 'accept' ? 'bg-green-600 hover:bg-green-700' :
                    decisionModal.action === 'decline' ? 'bg-red-600 hover:bg-red-700' :
                    'bg-yellow-600 hover:bg-yellow-700'
                  }`}
                >
                  {decisionModal.action === 'accept' && 'Confirm & Accept Task'}
                  {decisionModal.action === 'decline' && 'Confirm & Decline'}
                  {decisionModal.action === 'clarification' && 'Send Clarification Request'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamMemberTaskAcceptance;
