import React, { useState } from 'react';
import { 
  UserPlus, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Mail, 
  Phone, 
  Calendar,
  Briefcase,
  Shield,
  Eye,
  MessageSquare
} from 'lucide-react';
import { generateEmployeeId, generateTemporaryPassword } from '../../utils/idGenerator';
import type { TeamMemberRequest } from '../../types/firmManagement';

interface PartnerApprovalDashboardProps {
  partnerId: string;
}

const PartnerApprovalDashboard: React.FC<PartnerApprovalDashboardProps> = ({ partnerId }) => {
  const [pendingRequests, setPendingRequests] = useState<TeamMemberRequest[]>([
    {
      id: 'REQ-001',
      requestedBy: 'MGR-001',
      requestedAt: new Date('2025-12-20'),
      status: 'pending',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@firm.com',
      phone: '+1 (555) 123-4567',
      role: 'senior-auditor',
      department: 'audit',
      expectedStartDate: new Date('2026-01-15'),
      accessLevel: 'full'
    },
    {
      id: 'REQ-002',
      requestedBy: 'MGR-002',
      requestedAt: new Date('2025-12-22'),
      status: 'pending',
      name: 'Michael Chen',
      email: 'michael.chen@firm.com',
      phone: '+1 (555) 987-6543',
      role: 'junior-auditor',
      department: 'audit',
      expectedStartDate: new Date('2026-01-10'),
      accessLevel: 'limited'
    }
  ]);

  const [selectedRequest, setSelectedRequest] = useState<TeamMemberRequest | null>(null);
  const [reviewNotes, setReviewNotes] = useState('');
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewAction, setReviewAction] = useState<'approve' | 'reject' | 'changes'>('approve');

  const handleReview = (action: 'approve' | 'reject' | 'changes') => {
    if (!selectedRequest) return;

    if (action === 'approve') {
      // Generate employee credentials
      const employeeId = generateEmployeeId(selectedRequest.department);
      const tempPassword = generateTemporaryPassword();

      const updatedRequest: TeamMemberRequest = {
        ...selectedRequest,
        status: 'approved',
        reviewedBy: partnerId,
        reviewedAt: new Date(),
        reviewNotes,
        employeeId,
        temporaryPassword: tempPassword
      };

      // Send welcome email (simulated)
      console.log('Welcome email sent to:', selectedRequest.email);
      console.log('Employee ID:', employeeId);
      console.log('Temp Password:', tempPassword);

      alert(`✅ Approved!\n\nEmployee ID: ${employeeId}\nTemporary Password: ${tempPassword}\n\nWelcome email sent to ${selectedRequest.email}`);
    } else if (action === 'reject') {
      const updatedRequest: TeamMemberRequest = {
        ...selectedRequest,
        status: 'rejected',
        reviewedBy: partnerId,
        reviewedAt: new Date(),
        reviewNotes
      };
      alert('❌ Request rejected. Manager will be notified.');
    } else {
      const updatedRequest: TeamMemberRequest = {
        ...selectedRequest,
        status: 'changes-requested',
        reviewedBy: partnerId,
        reviewedAt: new Date(),
        reviewNotes
      };
      alert('🔄 Changes requested. Manager will be notified.');
    }

    // Remove from pending list
    setPendingRequests(prev => prev.filter(r => r.id !== selectedRequest.id));
    setShowReviewModal(false);
    setSelectedRequest(null);
    setReviewNotes('');
  };

  const getRoleBadge = (role: string) => {
    const badges: Record<string, string> = {
      'senior-auditor': 'bg-purple-100 text-purple-800',
      'junior-auditor': 'bg-blue-100 text-blue-800',
      'intern': 'bg-green-100 text-green-800',
      'specialist': 'bg-yellow-100 text-yellow-800'
    };
    return badges[role] || 'bg-gray-100 text-gray-800';
  };

  const getDepartmentBadge = (dept: string) => {
    const badges: Record<string, string> = {
      'audit': 'bg-indigo-100 text-indigo-800',
      'tax': 'bg-red-100 text-red-800',
      'advisory': 'bg-orange-100 text-orange-800',
      'quality-control': 'bg-teal-100 text-teal-800'
    };
    return badges[dept] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <UserPlus size={28} />
          Team Member Approval Requests
        </h1>
        <p className="text-purple-100">Review and approve new team member requests from managers</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pending Approval</p>
              <p className="text-3xl font-bold text-orange-600">{pendingRequests.length}</p>
            </div>
            <AlertCircle className="text-orange-600" size={32} />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Approved This Month</p>
              <p className="text-3xl font-bold text-green-600">8</p>
            </div>
            <CheckCircle className="text-green-600" size={32} />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg. Review Time</p>
              <p className="text-3xl font-bold text-blue-600">2.5h</p>
            </div>
            <Calendar className="text-blue-600" size={32} />
          </div>
        </div>
      </div>

      {/* Pending Requests */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold">Pending Requests</h2>
        </div>
        
        {pendingRequests.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <CheckCircle size={48} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg">No pending approval requests</p>
            <p className="text-sm mt-2">All team member requests have been reviewed</p>
          </div>
        ) : (
          <div className="divide-y">
            {pendingRequests.map((request) => (
              <div key={request.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {request.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{request.name}</h3>
                        <p className="text-sm text-gray-600">Requested by Manager • {new Date(request.requestedAt).toLocaleDateString()}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Role</p>
                        <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${getRoleBadge(request.role)}`}>
                          {request.role.replace('-', ' ').toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Department</p>
                        <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${getDepartmentBadge(request.department)}`}>
                          {request.department.toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">
                          <Mail className="inline w-3 h-3" /> Email
                        </p>
                        <p className="text-sm font-medium">{request.email}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">
                          <Phone className="inline w-3 h-3" /> Phone
                        </p>
                        <p className="text-sm font-medium">{request.phone}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>Start: {new Date(request.expectedStartDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Shield size={14} />
                        <span>Access: {request.accessLevel}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setSelectedRequest(request);
                        setReviewAction('approve');
                        setShowReviewModal(true);
                      }}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
                    >
                      <CheckCircle size={16} />
                      Approve
                    </button>
                    <button
                      onClick={() => {
                        setSelectedRequest(request);
                        setReviewAction('changes');
                        setShowReviewModal(true);
                      }}
                      className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 flex items-center gap-2"
                    >
                      <MessageSquare size={16} />
                      Changes
                    </button>
                    <button
                      onClick={() => {
                        setSelectedRequest(request);
                        setReviewAction('reject');
                        setShowReviewModal(true);
                      }}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2"
                    >
                      <XCircle size={16} />
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Review Modal */}
      {showReviewModal && selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full">
            <div className={`p-6 rounded-t-lg ${
              reviewAction === 'approve' ? 'bg-green-600' :
              reviewAction === 'reject' ? 'bg-red-600' :
              'bg-yellow-600'
            } text-white`}>
              <h3 className="text-xl font-bold flex items-center gap-2">
                {reviewAction === 'approve' && <><CheckCircle size={24} /> Approve Team Member</>}
                {reviewAction === 'reject' && <><XCircle size={24} /> Reject Request</>}
                {reviewAction === 'changes' && <><MessageSquare size={24} /> Request Changes</>}
              </h3>
              <p className="text-sm opacity-90 mt-1">{selectedRequest.name}</p>
            </div>

            <div className="p-6 space-y-4">
              {reviewAction === 'approve' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-900 mb-2">✅ System will automatically:</h4>
                  <ul className="text-sm text-green-800 space-y-1">
                    <li>• Generate unique Employee ID (e.g., AUD-2026-{String(Math.floor(Math.random() * 999) + 1).padStart(3, '0')})</li>
                    <li>• Create temporary password for first login</li>
                    <li>• Send welcome email with login instructions</li>
                    <li>• Create onboarding checklist for new member</li>
                    <li>• Grant role-based permissions automatically</li>
                  </ul>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {reviewAction === 'approve' ? 'Approval Notes (Optional)' : 'Review Notes *'}
                </label>
                <textarea
                  value={reviewNotes}
                  onChange={(e) => setReviewNotes(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder={
                    reviewAction === 'approve' ? 'Welcome message or special instructions...' :
                    reviewAction === 'reject' ? 'Reason for rejection...' :
                    'What changes are needed...'
                  }
                />
              </div>
            </div>

            <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowReviewModal(false);
                  setSelectedRequest(null);
                  setReviewNotes('');
                }}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => handleReview(reviewAction)}
                className={`px-6 py-2 rounded-md text-white ${
                  reviewAction === 'approve' ? 'bg-green-600 hover:bg-green-700' :
                  reviewAction === 'reject' ? 'bg-red-600 hover:bg-red-700' :
                  'bg-yellow-600 hover:bg-yellow-700'
                }`}
              >
                {reviewAction === 'approve' && 'Approve & Send Credentials'}
                {reviewAction === 'reject' && 'Reject Request'}
                {reviewAction === 'changes' && 'Request Changes'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PartnerApprovalDashboard;
