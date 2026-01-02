import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle } from 'lucide-react';
import NewMemberRequestForm from '../../components/accountAccess/NewMemberRequestForm';
import type { NewMemberRequest } from '../../types/accountAccess';

export default function ManagerRequestPage() {
  const navigate = useNavigate();
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (requestData: Omit<NewMemberRequest, 'id' | 'requestedAt' | 'status'>) => {
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      // TODO: Replace with actual API call
      const response = await fetch('/api/account-access/manager-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(requestData)
      });

      if (!response.ok) {
        throw new Error('Failed to submit request');
      }

      const result = await response.json();
      
      setSubmitStatus('success');
      
      // Redirect to status page after 2 seconds
      setTimeout(() => {
        navigate(`/account-access/status/${result.workflowId}`);
      }, 2000);

    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'An error occurred');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            New Team Member Request
          </h1>
          <p className="text-gray-600">
            Submit a request to add a new team member. This will initiate the 8-step account creation workflow.
          </p>
        </div>

        {/* Status Messages */}
        {submitStatus === 'success' && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium text-green-900">Request Submitted Successfully!</p>
              <p className="text-sm text-green-700 mt-1">
                Your request has been forwarded to the Partner for approval. Redirecting to status tracker...
              </p>
            </div>
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium text-red-900">Submission Failed</p>
              <p className="text-sm text-red-700 mt-1">{errorMessage}</p>
            </div>
          </div>
        )}

        {/* Workflow Steps Info */}
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-2">What happens next?</h3>
          <ol className="text-sm text-blue-800 space-y-1 list-decimal list-inside">
            <li>Partner reviews and approves your request</li>
            <li>IT Admin creates account credentials</li>
            <li>New member receives login instructions</li>
            <li>New member completes their profile</li>
            <li>IT Admin verifies documents</li>
            <li>You provide final approval</li>
            <li>New member sets permanent password</li>
            <li>Account is fully activated</li>
          </ol>
          <p className="text-xs text-blue-600 mt-3">
            ⏱️ Estimated completion time: 1-3 business days
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <NewMemberRequestForm 
            managerId="current-manager-id"
            managerName="Current Manager"
            onSubmit={handleSubmit}
          />
        </div>

        {/* Guidelines */}
        <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">📋 Submission Guidelines</h4>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Ensure all required fields are filled accurately</li>
            <li>• Use the candidate's personal email (work email will be created automatically)</li>
            <li>• Provide a clear justification for the hire</li>
            <li>• Expected start date should be at least 5 business days from today</li>
            <li>• You'll be notified at each step of the workflow</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
