import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, AlertTriangle, MessageSquare, Clock, User, Briefcase } from 'lucide-react';
import type { AccountCreationWorkflow } from '../../types/accountAccess';

type ApprovalDecision = 'approve' | 'reject' | 'request-info';

export default function PartnerApprovalPage() {
  const { workflowId } = useParams<{ workflowId: string }>();
  const navigate = useNavigate();
  
  const [workflow, setWorkflow] = useState<AccountCreationWorkflow | null>(null);
  const [loading, setLoading] = useState(true);
  const [decision, setDecision] = useState<ApprovalDecision | null>(null);
  const [comments, setComments] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchWorkflowDetails();
  }, [workflowId]);

  const fetchWorkflowDetails = async () => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch(`/api/account-access/workflow/${workflowId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      if (!response.ok) throw new Error('Failed to fetch workflow');
      
      const data = await response.json();
      setWorkflow(data);
    } catch (error) {
      console.error('Error fetching workflow:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitDecision = async () => {
    if (!decision) return;
    
    if ((decision === 'reject' || decision === 'request-info') && !comments.trim()) {
      alert('Please provide comments for this decision');
      return;
    }

    setIsSubmitting(true);

    try {
      // TODO: Replace with actual API call
      const response = await fetch(`/api/account-access/partner-approval/${workflowId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          decision,
          comments,
          timestamp: new Date().toISOString()
        })
      });

      if (!response.ok) throw new Error('Failed to submit decision');

      // Redirect to dashboard
      navigate('/partner/dashboard', { 
        state: { message: `Request ${decision === 'approve' ? 'approved' : decision === 'reject' ? 'rejected' : 'sent back'} successfully` }
      });

    } catch (error) {
      alert('Error submitting decision. Please try again.');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading request details...</p>
        </div>
      </div>
    );
  }

  if (!workflow) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Request Not Found</h2>
          <p className="text-gray-600">The approval request could not be found.</p>
        </div>
      </div>
    );
  }

  const request = workflow.request;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Partner Approval Required
          </h1>
          <p className="text-gray-600">
            Review and approve the new team member request from Manager
          </p>
        </div>

        {/* Request Details Card */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{request?.fullName || 'N/A'}</h2>
              <p className="text-gray-600">{request?.position || 'N/A'} - {request?.department || 'N/A'}</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500">Request ID</div>
              <div className="font-mono text-sm">{workflow.requestId}</div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Basic Information */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <User className="w-4 h-4" />
                Basic Information
              </h3>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-gray-500">Email:</span>
                  <span className="ml-2 font-medium">{request?.personalEmail || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-gray-500">Phone:</span>
                  <span className="ml-2 font-medium">{request?.phone || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-gray-500">Expected Start:</span>
                  <span className="ml-2 font-medium">
                    {request?.expectedStartDate ? new Date(request.expectedStartDate).toLocaleDateString() : 'N/A'}
                  </span>
                </div>
              </div>
            </div>

            {/* Position Details */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                Position Details
              </h3>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-gray-500">Department:</span>
                  <span className="ml-2 font-medium capitalize">{request?.department || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-gray-500">Access Level:</span>
                  <span className="ml-2 font-medium capitalize">{request?.requiredAccessLevel || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-gray-500">Employment:</span>
                  <span className="ml-2 font-medium capitalize">{request?.employmentType || 'N/A'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Justification */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Manager's Justification</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700 whitespace-pre-wrap">{request?.justification || 'No justification provided'}</p>
            </div>
          </div>

          {/* Request Metadata */}
          <div className="mt-6 pt-6 border-t flex items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              Requested by: Manager
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              {request?.requestedAt ? new Date(request.requestedAt).toLocaleString() : 'N/A'}
            </div>
          </div>
        </div>

        {/* Decision Panel */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Your Decision</h3>

          {/* Decision Options */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <button
              onClick={() => setDecision('approve')}
              className={`p-4 rounded-lg border-2 transition-all ${
                decision === 'approve'
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 hover:border-green-300'
              }`}
            >
              <CheckCircle className={`w-8 h-8 mx-auto mb-2 ${
                decision === 'approve' ? 'text-green-600' : 'text-gray-400'
              }`} />
              <div className="font-semibold text-center">Approve</div>
              <div className="text-xs text-gray-500 text-center mt-1">
                Proceed to IT account creation
              </div>
            </button>

            <button
              onClick={() => setDecision('request-info')}
              className={`p-4 rounded-lg border-2 transition-all ${
                decision === 'request-info'
                  ? 'border-yellow-500 bg-yellow-50'
                  : 'border-gray-200 hover:border-yellow-300'
              }`}
            >
              <MessageSquare className={`w-8 h-8 mx-auto mb-2 ${
                decision === 'request-info' ? 'text-yellow-600' : 'text-gray-400'
              }`} />
              <div className="font-semibold text-center">Request Info</div>
              <div className="text-xs text-gray-500 text-center mt-1">
                Ask for more details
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
              <XCircle className={`w-8 h-8 mx-auto mb-2 ${
                decision === 'reject' ? 'text-red-600' : 'text-gray-400'
              }`} />
              <div className="font-semibold text-center">Reject</div>
              <div className="text-xs text-gray-500 text-center mt-1">
                Decline this request
              </div>
            </button>
          </div>

          {/* Comments */}
          {decision && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Comments {(decision === 'reject' || decision === 'request-info') && (
                  <span className="text-red-500">*</span>
                )}
              </label>
              <textarea
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder={
                  decision === 'approve' 
                    ? 'Optional: Add any notes or instructions...'
                    : decision === 'reject'
                    ? 'Required: Explain why this request is being rejected...'
                    : 'Required: Specify what additional information is needed...'
                }
              />
            </div>
          )}

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              onClick={handleSubmitDecision}
              disabled={!decision || isSubmitting}
              className="flex-1 bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Decision'}
            </button>
            <button
              onClick={() => navigate('/partner/dashboard')}
              className="px-6 py-3 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
