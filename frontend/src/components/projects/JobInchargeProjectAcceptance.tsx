import React, { useState } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  MessageSquare, 
  Calendar, 
  DollarSign,
  FileText,
  User,
  AlertTriangle,
  Clock
} from 'lucide-react';
import type { ProjectAssignment } from '../../types/firmManagement';

interface JobInchargeProjectAcceptanceProps {
  jobInchargeId: string;
  jobInchargeName: string;
}

const JobInchargeProjectAcceptance: React.FC<JobInchargeProjectAcceptanceProps> = ({ 
  jobInchargeId,
  jobInchargeName 
}) => {
  const [pendingAssignments, setPendingAssignments] = useState<ProjectAssignment[]>([
    {
      id: 'PA-001',
      projectId: 'ABC-2026-Q1-AUD-001',
      projectName: 'ABC Corp Q1 2026 Audit',
      clientName: 'ABC Corporation',
      assignedBy: 'MGR-001',
      assignedTo: jobInchargeId,
      assignedAt: new Date('2025-12-22'),
      status: 'pending-acceptance',
      deadline: new Date('2026-03-31'),
      budget: 100000,
      specialInstructions: 'Focus on revenue recognition and inventory valuation. Client has new ERP system implemented this year.',
      tasksCreated: 0,
      tasksCompleted: 0,
      currentPhase: 'Pending Acceptance'
    },
    {
      id: 'PA-002',
      projectId: 'XYZ-2026-ANNUAL-AUD-002',
      projectName: 'XYZ Ltd Annual Audit 2025',
      clientName: 'XYZ Limited',
      assignedBy: 'MGR-002',
      assignedTo: jobInchargeId,
      assignedAt: new Date('2025-12-23'),
      status: 'pending-acceptance',
      deadline: new Date('2026-04-15'),
      budget: 150000,
      specialInstructions: 'High priority client. Partner will be involved in key discussions.',
      tasksCreated: 0,
      tasksCompleted: 0,
      currentPhase: 'Pending Acceptance'
    }
  ]);

  const [selectedProject, setSelectedProject] = useState<ProjectAssignment | null>(null);
  const [showDecisionModal, setShowDecisionModal] = useState(false);
  const [decision, setDecision] = useState<'accept' | 'decline' | 'changes'>('accept');
  const [responseNotes, setResponseNotes] = useState('');

  const handleDecision = () => {
    if (!selectedProject) return;

    if (decision === 'accept') {
      alert(`✅ Project Accepted!\n\n${selectedProject.projectName}\n\nYou can now:\n• Break down into tasks\n• Assign to team members\n• Track progress`);
      setPendingAssignments(prev => prev.filter(p => p.id !== selectedProject.id));
    } else if (decision === 'decline') {
      if (!responseNotes.trim()) {
        alert('Please provide a reason for declining');
        return;
      }
      alert(`❌ Project Declined\n\nManager will be notified with your reason:\n"${responseNotes}"`);
      setPendingAssignments(prev => prev.filter(p => p.id !== selectedProject.id));
    } else {
      if (!responseNotes.trim()) {
        alert('Please specify what changes you need');
        return;
      }
      alert(`🔄 Changes Requested\n\nManager will review your request:\n"${responseNotes}"`);
      setPendingAssignments(prev => prev.filter(p => p.id !== selectedProject.id));
    }

    setShowDecisionModal(false);
    setSelectedProject(null);
    setResponseNotes('');
  };

  const getDaysUntilDeadline = (deadline: Date) => {
    const days = Math.ceil((deadline.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return days;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <FileText size={28} />
          Project Assignment Requests
        </h1>
        <p className="text-indigo-100">Review and accept/decline project assignments from managers</p>
        <p className="text-sm text-indigo-200 mt-2">👤 {jobInchargeName}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pending Review</p>
              <p className="text-3xl font-bold text-orange-600">{pendingAssignments.length}</p>
            </div>
            <Clock className="text-orange-600" size={32} />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Projects</p>
              <p className="text-3xl font-bold text-blue-600">5</p>
            </div>
            <FileText className="text-blue-600" size={32} />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Completed</p>
              <p className="text-3xl font-bold text-green-600">12</p>
            </div>
            <CheckCircle className="text-green-600" size={32} />
          </div>
        </div>
      </div>

      {/* Pending Assignments */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <AlertTriangle className="text-orange-600" size={24} />
            Pending Your Decision
          </h2>
          <p className="text-sm text-gray-600 mt-1">Please review and respond to project assignments</p>
        </div>
        
        {pendingAssignments.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <CheckCircle size={48} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg">No pending project assignments</p>
            <p className="text-sm mt-2">All assignments have been reviewed</p>
          </div>
        ) : (
          <div className="divide-y">
            {pendingAssignments.map((assignment) => {
              const daysLeft = getDaysUntilDeadline(assignment.deadline);
              const isUrgent = daysLeft < 7;

              return (
                <div key={assignment.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-semibold">
                          PENDING ACCEPTANCE
                        </span>
                        <span className="text-xs text-gray-500">
                          Assigned {new Date(assignment.assignedAt).toLocaleDateString()}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{assignment.projectName}</h3>
                      <p className="text-gray-600 mb-3">Client: {assignment.clientName}</p>
                      <p className="text-sm font-mono text-gray-500">Project ID: {assignment.projectId}</p>
                    </div>
                  </div>

                  {/* Project Details Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                        <Calendar size={12} />
                        Deadline
                      </p>
                      <p className={`text-sm font-semibold ${isUrgent ? 'text-red-600' : 'text-gray-900'}`}>
                        {assignment.deadline.toLocaleDateString()}
                      </p>
                      <p className={`text-xs ${isUrgent ? 'text-red-600' : 'text-gray-500'}`}>
                        {daysLeft} days left
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                        <DollarSign size={12} />
                        Budget
                      </p>
                      <p className="text-sm font-semibold text-gray-900">
                        ${assignment.budget.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                        <User size={12} />
                        Assigned By
                      </p>
                      <p className="text-sm font-semibold text-gray-900">Manager</p>
                      <p className="text-xs text-gray-500">ID: {assignment.assignedBy}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Current Phase</p>
                      <p className="text-sm font-semibold text-orange-600">{assignment.currentPhase}</p>
                    </div>
                  </div>

                  {/* Special Instructions */}
                  {assignment.specialInstructions && (
                    <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-sm font-semibold text-blue-900 mb-1">📋 Special Instructions:</p>
                      <p className="text-sm text-blue-800">{assignment.specialInstructions}</p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setSelectedProject(assignment);
                        setDecision('accept');
                        setShowDecisionModal(true);
                      }}
                      className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2 font-medium"
                    >
                      <CheckCircle size={18} />
                      Accept Project
                    </button>
                    <button
                      onClick={() => {
                        setSelectedProject(assignment);
                        setDecision('changes');
                        setShowDecisionModal(true);
                      }}
                      className="flex-1 px-4 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 flex items-center justify-center gap-2 font-medium"
                    >
                      <MessageSquare size={18} />
                      Request Changes
                    </button>
                    <button
                      onClick={() => {
                        setSelectedProject(assignment);
                        setDecision('decline');
                        setShowDecisionModal(true);
                      }}
                      className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center gap-2 font-medium"
                    >
                      <XCircle size={18} />
                      Decline
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Decision Modal */}
      {showDecisionModal && selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full">
            <div className={`p-6 rounded-t-lg ${
              decision === 'accept' ? 'bg-green-600' :
              decision === 'decline' ? 'bg-red-600' :
              'bg-yellow-600'
            } text-white`}>
              <h3 className="text-xl font-bold flex items-center gap-2">
                {decision === 'accept' && <><CheckCircle size={24} /> Accept Project</>}
                {decision === 'decline' && <><XCircle size={24} /> Decline Project</>}
                {decision === 'changes' && <><MessageSquare size={24} /> Request Changes</>}
              </h3>
              <p className="text-sm opacity-90 mt-1">{selectedProject.projectName}</p>
            </div>

            <div className="p-6 space-y-4">
              {decision === 'accept' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-900 mb-2">✅ After accepting, you can:</h4>
                  <ul className="text-sm text-green-800 space-y-1">
                    <li>• Break down the project into specific tasks</li>
                    <li>• Assign tasks to available team members</li>
                    <li>• Set individual task deadlines and priorities</li>
                    <li>• Track overall project progress</li>
                    <li>• Review and approve team submissions</li>
                  </ul>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {decision === 'accept' ? 'Notes (Optional)' : 
                   decision === 'decline' ? 'Reason for Declining *' :
                   'Changes Needed *'}
                </label>
                <textarea
                  value={responseNotes}
                  onChange={(e) => setResponseNotes(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder={
                    decision === 'accept' ? 'Add any initial thoughts or approach...' :
                    decision === 'decline' ? 'Explain why you cannot take this project...' :
                    'Specify what changes or clarifications are needed...'
                  }
                />
              </div>
            </div>

            <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowDecisionModal(false);
                  setSelectedProject(null);
                  setResponseNotes('');
                }}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDecision}
                className={`px-6 py-2 rounded-md text-white ${
                  decision === 'accept' ? 'bg-green-600 hover:bg-green-700' :
                  decision === 'decline' ? 'bg-red-600 hover:bg-red-700' :
                  'bg-yellow-600 hover:bg-yellow-700'
                }`}
              >
                {decision === 'accept' && 'Accept & Start Planning'}
                {decision === 'decline' && 'Decline Project'}
                {decision === 'changes' && 'Submit Change Request'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobInchargeProjectAcceptance;
