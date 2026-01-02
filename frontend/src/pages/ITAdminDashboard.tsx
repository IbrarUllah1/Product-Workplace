import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, CheckCircle, Clock, AlertCircle, Mail, Key, Shield, FileCheck, RefreshCw } from 'lucide-react';
import { AccountCreationWorkflow } from '../types/accountAccess';

type AdminAction = 'create-account' | 'verify-documents' | 'regenerate-password' | 'activate-account';

const ITAdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null);
  const [showActionDialog, setShowActionDialog] = useState(false);
  const [actionType, setActionType] = useState<AdminAction | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Mock pending requests - would come from API
  const pendingRequests: AccountCreationWorkflow[] = [
    {
      id: 'WF-001',
      newMemberRequest: {
        id: 'REQ-001',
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
        justification: 'Experienced auditor needed for new team',
        requestedAt: new Date('2024-01-20'),
        status: 'approved',
      },
      currentStep: 'partner-approval',
      completedSteps: ['manager-request', 'partner-approval'],
      createdAt: new Date('2024-01-20'),
      updatedAt: new Date('2024-01-21'),
    },
    {
      id: 'WF-002',
      newMemberRequest: {
        id: 'REQ-002',
        managerId: 'MGR-002',
        managerName: 'Emily Davis',
        fullName: 'Michael Chen',
        personalEmail: 'michael.chen@email.com',
        phoneNumber: '+1-555-0124',
        expectedStartDate: new Date('2024-02-05'),
        position: 'auditor',
        department: 'tax',
        accessLevel: 'standard',
        employmentType: 'permanent',
        justification: 'Tax compliance specialist',
        requestedAt: new Date('2024-01-22'),
        status: 'approved',
      },
      currentStep: 'profile-completion',
      completedSteps: ['manager-request', 'partner-approval', 'it-account-creation', 'first-login', 'profile-completion'],
      itAccountCreation: {
        employeeId: 'TM-00234',
        companyEmail: 'michael.chen@firm.com',
        temporaryPassword: 'Temp#1234',
        passwordExpiresAt: new Date('2024-01-27'),
        createdBy: 'ADM-001',
        createdAt: new Date('2024-01-22'),
      },
      profileCompletion: {
        personalInfo: {
          fullName: 'Michael Chen',
          dateOfBirth: new Date('1990-05-15'),
          gender: 'male',
          address: '123 Main St',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'USA',
        },
        educationalInfo: {
          highestDegree: "Master's",
          fieldOfStudy: 'Accounting',
          university: 'NYU',
          graduationYear: 2015,
          certifications: ['CPA'],
        },
        professionalInfo: {
          totalExperience: 8,
          previousEmployer: 'Big Four Firm',
          specializations: ['Tax Compliance'],
          skills: ['Tax Law', 'IRS Regulations'],
        },
        completedAt: new Date('2024-01-25'),
      },
      createdAt: new Date('2024-01-22'),
      updatedAt: new Date('2024-01-25'),
    },
  ];

  const handleAction = (action: AdminAction, requestId: string) => {
    setSelectedRequest(requestId);
    setActionType(action);
    setShowActionDialog(true);
  };

  const confirmAction = async () => {
    if (!selectedRequest || !actionType) return;

    setIsProcessing(true);
    
    try {
      // API call would go here
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('IT Admin Action:', { selectedRequest, actionType });
      
      let message = '';
      switch (actionType) {
        case 'create-account':
          message = '✅ Account created successfully!\n\nEmployee ID: TM-00235\nEmail: sarah.johnson@firm.com\nTemporary Password: Temp#5678\n\nCredentials sent to personal email.';
          break;
        case 'verify-documents':
          message = '✅ Documents verified successfully!\n\nProfile approved for manager review.';
          break;
        case 'regenerate-password':
          message = '✅ Temporary password regenerated!\n\nNew Password: Temp#9876\nExpiry: 24 hours\n\nCredentials sent to user.';
          break;
        case 'activate-account':
          message = '✅ Account activated successfully!\n\nUser now has full system access.';
          break;
      }
      
      alert(message);
      setShowActionDialog(false);
    } catch (error) {
      console.error('Error performing action:', error);
      alert('❌ Error performing action. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">IT Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Account Creation & Verification Management</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Pending Accounts</div>
                <div className="text-2xl font-bold text-orange-600">2</div>
              </div>
              <Clock className="w-8 h-8 text-orange-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Awaiting Verification</div>
                <div className="text-2xl font-bold text-blue-600">1</div>
              </div>
              <FileCheck className="w-8 h-8 text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Expired Passwords</div>
                <div className="text-2xl font-bold text-red-600">0</div>
              </div>
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Active This Month</div>
                <div className="text-2xl font-bold text-green-600">12</div>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </div>
        </div>

        {/* Pending Requests */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Pending Account Requests</h2>
          
          <div className="space-y-4">
            {pendingRequests.map((request) => (
              <div key={request.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                      {request.newMemberRequest.fullName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{request.newMemberRequest.fullName}</h3>
                      <p className="text-sm text-gray-600 capitalize">
                        {request.newMemberRequest.position} • {request.newMemberRequest.department}
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-sm text-gray-500">Current Step</div>
                    <div className="font-medium text-blue-600 capitalize">{request.currentStep.replace('-', ' ')}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4 text-sm">
                  <div>
                    <div className="text-gray-500">Email</div>
                    <div className="font-medium">{request.newMemberRequest.personalEmail}</div>
                  </div>
                  <div>
                    <div className="text-gray-500">Manager</div>
                    <div className="font-medium">{request.newMemberRequest.managerName}</div>
                  </div>
                  <div>
                    <div className="text-gray-500">Start Date</div>
                    <div className="font-medium">{request.newMemberRequest.expectedStartDate.toLocaleDateString()}</div>
                  </div>
                  <div>
                    <div className="text-gray-500">Progress</div>
                    <div className="font-medium">{request.completedSteps.length}/8 Steps</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {request.currentStep === 'it-account-creation' && (
                    <button
                      onClick={() => handleAction('create-account', request.id)}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Key className="w-4 h-4" />
                      Create Account
                    </button>
                  )}
                  
                  {request.currentStep === 'it-verification' && (
                    <button
                      onClick={() => handleAction('verify-documents', request.id)}
                      className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <FileCheck className="w-4 h-4" />
                      Verify Documents
                    </button>
                  )}

                  {request.itAccountCreation && (
                    <>
                      <button
                        onClick={() => handleAction('regenerate-password', request.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                      >
                        <RefreshCw className="w-4 h-4" />
                        Regenerate Password
                      </button>
                      
                      <button
                        onClick={() => handleAction('activate-account', request.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                      >
                        <Shield className="w-4 h-4" />
                        Activate Account
                      </button>
                    </>
                  )}

                  <button
                    onClick={() => navigate(`/account-status/${request.id}`)}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    View Full Status
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-3 mb-3">
              <Mail className="w-6 h-6 text-blue-500" />
              <h3 className="font-bold text-gray-900">Email Templates</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">Manage automated email notifications</p>
            <button className="w-full py-2 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Configure
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-3 mb-3">
              <Shield className="w-6 h-6 text-green-500" />
              <h3 className="font-bold text-gray-900">Security Settings</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">Password policies and access rules</p>
            <button className="w-full py-2 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Manage
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-3 mb-3">
              <Users className="w-6 h-6 text-purple-500" />
              <h3 className="font-bold text-gray-900">Bulk Operations</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">Import or export user data</p>
            <button className="w-full py-2 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              Open
            </button>
          </div>
        </div>

        {/* Action Confirmation Dialog */}
        {showActionDialog && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Confirm Action</h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to{' '}
                <span className="font-bold">
                  {actionType?.replace('-', ' ')}
                </span>{' '}
                for this request?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={confirmAction}
                  disabled={isProcessing}
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 transition-colors"
                >
                  {isProcessing ? 'Processing...' : 'Confirm'}
                </button>
                <button
                  onClick={() => setShowActionDialog(false)}
                  disabled={isProcessing}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ITAdminDashboard;
