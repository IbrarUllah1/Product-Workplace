import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle, Clock, AlertTriangle, User, Mail, Calendar, RefreshCw } from 'lucide-react';
import AccountCreationStatusBoard from '../../components/accountAccess/AccountCreationStatusBoard';
import type { AccountCreationWorkflow } from '../../types/accountAccess';

export default function StatusTracker() {
  const { workflowId } = useParams<{ workflowId?: string }>();
  const navigate = useNavigate();
  
  const [workflow, setWorkflow] = useState<AccountCreationWorkflow | null>(null);
  const [loading, setLoading] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);

  useEffect(() => {
    fetchWorkflowStatus();
    
    // Auto-refresh every 30 seconds if enabled
    let interval: NodeJS.Timeout;
    if (autoRefresh) {
      interval = setInterval(fetchWorkflowStatus, 30000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [workflowId, autoRefresh]);

  const fetchWorkflowStatus = async () => {
    try {
      // If no workflowId, get user's own workflow
      const url = workflowId 
        ? `/api/account-access/workflow/${workflowId}`
        : '/api/account-access/my-workflow';

      // TODO: Replace with actual API call
      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      if (!response.ok) throw new Error('Failed to fetch workflow status');
      
      const data = await response.json();
      setWorkflow(data);
    } catch (error) {
      console.error('Error fetching workflow:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    setLoading(true);
    fetchWorkflowStatus();
  };

  const getStepMessage = (step: string) => {
    const messages: Record<string, { icon: React.ReactNode; title: string; description: string }> = {
      'manager-request': {
        icon: <User className="w-6 h-6 text-blue-600" />,
        title: 'Request Submitted',
        description: 'Your manager has submitted a request to add you to the team.'
      },
      'partner-approval': {
        icon: <Clock className="w-6 h-6 text-yellow-600" />,
        title: 'Awaiting Partner Approval',
        description: 'The request is being reviewed by a partner for approval.'
      },
      'it-account-creation': {
        icon: <Clock className="w-6 h-6 text-yellow-600" />,
        title: 'IT Account Creation',
        description: 'IT Admin is creating your account credentials. You will receive an email and SMS with login instructions.'
      },
      'first-login': {
        icon: <Mail className="w-6 h-6 text-blue-600" />,
        title: 'Login Credentials Sent',
        description: 'Check your email and SMS for login instructions. Use the temporary password to login.'
      },
      'profile-completion': {
        icon: <Clock className="w-6 h-6 text-yellow-600" />,
        title: 'Complete Your Profile',
        description: 'Please login and complete your personal, educational, and professional information.'
      },
      'it-verification': {
        icon: <Clock className="w-6 h-6 text-yellow-600" />,
        title: 'Document Verification',
        description: 'IT Admin is verifying your uploaded documents and information.'
      },
      'manager-final-approval': {
        icon: <Clock className="w-6 h-6 text-yellow-600" />,
        title: 'Manager Final Review',
        description: 'Your manager is reviewing your completed profile for final approval.'
      },
      'account-activation': {
        icon: <CheckCircle className="w-6 h-6 text-green-600" />,
        title: 'Account Activated!',
        description: 'Congratulations! Your account is fully activated. Welcome to the team! 🎉'
      }
    };

    return messages[step] || {
      icon: <AlertTriangle className="w-6 h-6 text-gray-400" />,
      title: 'Unknown Status',
      description: 'Status information is not available.'
    };
  };

  if (loading && !workflow) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading status...</p>
        </div>
      </div>
    );
  }

  if (!workflow) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <AlertTriangle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No Workflow Found</h2>
          <p className="text-gray-600 mb-6">
            We couldn't find an account creation workflow for you. Please contact your manager or IT Admin.
          </p>
          <button
            onClick={() => navigate('/')}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  const currentStepInfo = getStepMessage(workflow.currentStep);
  const isCompleted = workflow.currentStep === 'account-activation';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Account Creation Status
            </h1>
            <p className="text-gray-600">
              Track the progress of your account setup
            </p>
          </div>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={autoRefresh}
                onChange={(e) => setAutoRefresh(e.target.checked)}
                className="rounded"
              />
              Auto-refresh
            </label>
            <button
              onClick={handleRefresh}
              disabled={loading}
              className="p-2 bg-white rounded-lg shadow hover:shadow-md transition-shadow disabled:opacity-50"
              title="Refresh status"
            >
              <RefreshCw className={`w-5 h-5 text-blue-600 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Candidate Info Card */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {workflow.request?.fullName}
              </h2>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <User className="w-4 h-4" />
                  <span>{workflow.request?.position}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span>{workflow.request?.personalEmail}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>Start: {workflow.request?.expectedStartDate ? new Date(workflow.request.expectedStartDate).toLocaleDateString() : 'TBD'}</span>
                </div>
              </div>
              {workflow.itAccountCreation && (
                <div className="mt-4 pt-4 border-t">
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Employee ID:</span>
                      <span className="ml-2 font-mono font-semibold text-blue-600">
                        {workflow.itAccountCreation.employeeId}
                      </span>
                    </div>
                    {workflow.itAccountCreation.officialEmail && (
                      <div>
                        <span className="text-gray-500">Work Email:</span>
                        <span className="ml-2 font-medium text-blue-600">
                          {workflow.itAccountCreation.officialEmail}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className="ml-6">
              {currentStepInfo.icon}
            </div>
          </div>
        </div>

        {/* Current Status Banner */}
        <div className={`mb-6 p-6 rounded-lg shadow ${
          isCompleted 
            ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
            : 'bg-white'
        }`}>
          <h3 className={`text-xl font-bold mb-2 ${isCompleted ? 'text-white' : 'text-gray-900'}`}>
            {currentStepInfo.title}
          </h3>
          <p className={isCompleted ? 'text-white' : 'text-gray-600'}>
            {currentStepInfo.description}
          </p>
        </div>

        {/* Status Board */}
        <div className="mb-6">
          <AccountCreationStatusBoard workflow={workflow} />
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Next Actions</h3>
          
          {workflow.currentStep === 'first-login' && (
            <button
              onClick={() => navigate(`/account-access/first-login?employeeId=${workflow.itAccountCreation?.employeeId}`)}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Login Now
            </button>
          )}

          {workflow.currentStep === 'profile-completion' && (
            <button
              onClick={() => navigate('/account-access/complete-profile')}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Complete Profile
            </button>
          )}

          {workflow.currentStep === 'account-activation' && (
            <button
              onClick={() => navigate('/account-access/change-password')}
              className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
            >
              Set Permanent Password
            </button>
          )}

          {isCompleted && (
            <button
              onClick={() => {
                const user = JSON.parse(localStorage.getItem('user') || '{}');
                navigate(`/${user.role}/dashboard`);
              }}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-lg font-semibold hover:from-green-700 hover:to-emerald-700 transition-colors"
            >
              Go to Dashboard
            </button>
          )}

          {!['first-login', 'profile-completion', 'password-change', 'account-activation'].includes(workflow.currentStep) && (
            <div className="text-center text-gray-500">
              <Clock className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Please wait while your request is being processed.</p>
              <p className="text-sm mt-2">You will be notified via email when action is required.</p>
            </div>
          )}
        </div>

        {/* Timeline Info */}
        <div className="mt-6 bg-white rounded-lg shadow p-6">
          <h4 className="font-semibold text-gray-900 mb-3">📅 Timeline</h4>
          <div className="space-y-2 text-sm text-gray-700">
            <div className="flex justify-between">
              <span>Request Submitted:</span>
              <span className="font-medium">{workflow.request?.requestedAt ? new Date(workflow.request.requestedAt).toLocaleString() : 'N/A'}</span>
            </div>
            {workflow.profile && (
              <div className="flex justify-between">
                <span>Profile Completed:</span>
                <span className="font-medium">Yes</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Estimated Completion:</span>
              <span className="font-medium">
                {workflow.estimatedCompletion 
                  ? new Date(workflow.estimatedCompletion).toLocaleDateString()
                  : '1-3 business days'
                }
              </span>
            </div>
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Need assistance?{' '}
            <a href="mailto:it-support@company.com" className="text-blue-600 hover:underline">
              Contact IT Support
            </a>
            {' or '}
            <a href="mailto:manager@auditfirm.com" className="text-blue-600 hover:underline">
              Contact Your Manager
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
