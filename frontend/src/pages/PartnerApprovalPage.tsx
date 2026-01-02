import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CheckCircle, XCircle, MessageCircle, AlertTriangle, ArrowLeft, User, Mail, Phone, Calendar, Briefcase } from 'lucide-react';
import { NewMemberRequest } from '../types/accountAccess';

type ApprovalDecision = 'approve' | 'approve-with-comments' | 'request-changes' | 'reject';

const PartnerApprovalPage: React.FC = () => {
  const navigate = useNavigate();
  const { requestId } = useParams<{ requestId: string }>();
  const [decision, setDecision] = useState<ApprovalDecision | null>(null);
  const [comments, setComments] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock request data - would come from API
  const request: NewMemberRequest = {
    id: requestId || 'REQ-001',
    managerId: 'MGR-001',
    managerName: 'John Smith',
    fullName: 'Sarah Johnson',
    personalEmail: 'sarah.johnson@email.com',
    phoneNumber: '+1-555-0123',
    expectedStartDate: new Date('2024-02-01'),
    position: 'senior',
    department: 'audit',
    accessLevel: 'standard',
    employmentType: 'permanent',
    justification: 'Experienced auditor with 5+ years of experience. Strong background in financial audits and regulatory compliance. Will lead the new manufacturing sector team.',
    requestedAt: new Date('2024-01-20'),
    status: 'pending',
  };

  const handleSubmit = async () => {
    if (!decision) {
      alert('Please select an approval decision');
      return;
    }

    if ((decision === 'request-changes' || decision === 'reject') && !comments.trim()) {
      alert('Please provide comments for this decision');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // API call would go here
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log('Partner Decision:', { requestId, decision, comments });
      
      if (decision === 'approve' || decision === 'approve-with-comments') {
        alert('✅ Request approved!\n\nIT Admin will be notified to create the account.');
        navigate('/dashboard/partner');
      } else if (decision === 'request-changes') {
        alert('📝 Changes requested.\n\nManager will be notified to revise the request.');
        navigate('/dashboard/partner');
      } else {
        alert('❌ Request rejected.\n\nManager will be notified.');
        navigate('/dashboard/partner');
      }
    } catch (error) {
      console.error('Error submitting decision:', error);
      alert('❌ Error submitting decision. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/dashboard/partner')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Partner Approval Required</h1>
          <p className="text-gray-600 mt-2">Step 2 of 8: Partner Reviews Request</p>
        </div>

        {/* Request Details */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Request Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-gray-400" />
              <div>
                <div className="text-sm text-gray-500">Candidate Name</div>
                <div className="font-medium">{request.fullName}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-400" />
              <div>
                <div className="text-sm text-gray-500">Email</div>
                <div className="font-medium">{request.personalEmail}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-gray-400" />
              <div>
                <div className="text-sm text-gray-500">Phone</div>
                <div className="font-medium">{request.phoneNumber}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-gray-400" />
              <div>
                <div className="text-sm text-gray-500">Expected Start Date</div>
                <div className="font-medium">{request.expectedStartDate.toLocaleDateString()}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Briefcase className="w-5 h-5 text-gray-400" />
              <div>
                <div className="text-sm text-gray-500">Position</div>
                <div className="font-medium capitalize">{request.position}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Briefcase className="w-5 h-5 text-gray-400" />
              <div>
                <div className="text-sm text-gray-500">Department</div>
                <div className="font-medium capitalize">{request.department}</div>
              </div>
            </div>
          </div>

          <div className="border-t pt-4">
            <div className="text-sm text-gray-500 mb-2">Manager's Justification</div>
            <div className="bg-gray-50 rounded p-4 text-gray-700">{request.justification}</div>
          </div>

          <div className="mt-4 pt-4 border-t">
            <div className="text-sm text-gray-500">Requested by</div>
            <div className="font-medium">{request.managerName} ({request.managerId})</div>
            <div className="text-sm text-gray-500 mt-1">
              {request.requestedAt.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Approval Decision */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Your Decision</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
            <button
              onClick={() => setDecision('approve')}
              className={`p-4 rounded-lg border-2 transition-all ${
                decision === 'approve'
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 hover:border-green-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <div className="text-left">
                  <div className="font-bold text-gray-900">Approve</div>
                  <div className="text-sm text-gray-600">Proceed to IT account creation</div>
                </div>
              </div>
            </button>

            <button
              onClick={() => setDecision('approve-with-comments')}
              className={`p-4 rounded-lg border-2 transition-all ${
                decision === 'approve-with-comments'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <MessageCircle className="w-6 h-6 text-blue-600" />
                <div className="text-left">
                  <div className="font-bold text-gray-900">Approve with Comments</div>
                  <div className="text-sm text-gray-600">Approve but add notes</div>
                </div>
              </div>
            </button>

            <button
              onClick={() => setDecision('request-changes')}
              className={`p-4 rounded-lg border-2 transition-all ${
                decision === 'request-changes'
                  ? 'border-yellow-500 bg-yellow-50'
                  : 'border-gray-200 hover:border-yellow-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-yellow-600" />
                <div className="text-left">
                  <div className="font-bold text-gray-900">Request Changes</div>
                  <div className="text-sm text-gray-600">Send back to manager</div>
                </div>
              </div>
            </button>

            <button
              onClick={() => setDecision('reject')}
              className={`p-4 rounded-lg border-2 transition-all ${
                decision === 'reject'
                  ? 'border-red-500 bg-red-50'
                  : 'border-gray-200 hover:border-red-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <XCircle className="w-6 h-6 text-red-600" />
                <div className="text-left">
                  <div className="font-bold text-gray-900">Reject</div>
                  <div className="text-sm text-gray-600">Decline this request</div>
                </div>
              </div>
            </button>
          </div>

          {decision && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Comments {(decision === 'request-changes' || decision === 'reject') && <span className="text-red-500">*</span>}
              </label>
              <textarea
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder={
                  decision === 'approve'
                    ? 'Optional comments for approval...'
                    : decision === 'approve-with-comments'
                    ? 'Add your comments or conditions...'
                    : decision === 'request-changes'
                    ? 'Specify what changes are needed...'
                    : 'Explain the reason for rejection...'
                }
              />
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={handleSubmit}
              disabled={!decision || isSubmitting}
              className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Decision'}
            </button>
            <button
              onClick={() => navigate('/dashboard/partner')}
              className="px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerApprovalPage;
