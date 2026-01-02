import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, ArrowLeft } from 'lucide-react';
import NewMemberRequestForm from '../components/accountAccess/NewMemberRequestForm';
import { NewMemberRequest } from '../types/accountAccess';

const ManagerRequestPage: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (request: Omit<NewMemberRequest, 'id' | 'requestedAt' | 'status'>) => {
    setIsSubmitting(true);
    
    try {
      // API call would go here
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulating API call
      
      // Create request object
      const newRequest: NewMemberRequest = {
        ...request,
        id: `REQ-${Date.now()}`,
        requestedAt: new Date(),
        status: 'pending',
      };
      
      console.log('New Member Request:', newRequest);
      
      alert('✅ Request submitted successfully!\n\nPartner will be notified for approval.');
      navigate('/dashboard/manager');
    } catch (error) {
      console.error('Error submitting request:', error);
      alert('❌ Error submitting request. Please try again.');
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
            onClick={() => navigate('/dashboard/manager')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold text-gray-900">New Team Member Request</h1>
          <p className="text-gray-600 mt-2">Step 1 of 8: Manager Initiates Request</p>
        </div>

        {/* Progress Indicator */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Workflow Progress</span>
            <span className="text-sm font-bold text-blue-600">Step 1/8</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-blue-500 h-2 rounded-full" style={{ width: '12.5%' }} />
          </div>
        </div>

        {/* Form */}
        <NewMemberRequestForm
          managerId="MGR-001" // This would come from auth context
          managerName="Current Manager" // This would come from auth context
          onSubmit={handleSubmit}
        />

        {isSubmitting && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 flex items-center gap-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600" />
              <span className="text-gray-700">Submitting request...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManagerRequestPage;
