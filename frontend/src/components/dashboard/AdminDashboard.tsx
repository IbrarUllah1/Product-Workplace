import React, { useState } from 'react';
import {
  Users,
  Settings,
  Shield,
  DollarSign,
  FileText,
  AlertCircle,
  Link,
  UserPlus
} from 'lucide-react';
import { useRole } from '../../contexts/RoleContext';
import AccountCreationStatusBoard from '../accountAccess/AccountCreationStatusBoard';
import { AccountCreationWorkflow } from '../../types/accountAccess';

export const AdminDashboard: React.FC = () => {
  const { currentUser } = useRole();
  const [activeTab, setActiveTab] = useState<'overview' | 'accounts'>('overview');

  // Mock data for account creation workflow
  const mockAccountWorkflow: AccountCreationWorkflow = {
    requestId: 'REQ-2025-003',
    newMemberName: 'Sarah Johnson',
    currentStep: 'it-account-creation',
    overallStatus: 'in-progress',
    steps: {
      'manager-request': {
        status: 'completed',
        startedAt: new Date('2025-12-25T09:00:00'),
        completedAt: new Date('2025-12-25T09:30:00'),
        assignedTo: 'Mike Chen',
        timeElapsed: '0.5 hours',
      },
      'partner-approval': {
        status: 'completed',
        startedAt: new Date('2025-12-25T09:30:00'),
        completedAt: new Date('2025-12-25T11:30:00'),
        assignedTo: 'Emily Davis',
        timeElapsed: '2.0 hours',
      },
      'it-account-creation': {
        status: 'in-progress',
        startedAt: new Date('2025-12-25T11:30:00'),
        assignedTo: 'IT Admin',
        timeElapsed: '1.0 hour',
      },
      'first-login': { status: 'pending' },
      'profile-completion': { status: 'pending' },
      'it-verification': { status: 'pending' },
      'manager-final-approval': { status: 'pending' },
      'account-activation': { status: 'pending' },
    },
    timeline: [],
    estimatedCompletion: '1-3 days',
  };

  const stats = {
    totalUsers: 45,
    pendingRequests: 3,
    activeProjects: 12,
    systemHealth: 98,
  };

  const pendingAccountRequests = [
    {
      id: 'REQ-2025-001',
      name: 'John Smith',
      position: 'Junior Auditor',
      requestedBy: 'Mike Chen',
      status: 'partner-approval',
      daysElapsed: 1,
    },
    {
      id: 'REQ-2025-002',
      name: 'Emma Wilson',
      position: 'Senior Auditor',
      requestedBy: 'Sarah Lee',
      status: 'it-verification',
      daysElapsed: 2,
    },
    {
      id: 'REQ-2025-003',
      name: 'Sarah Johnson',
      position: 'Auditor',
      requestedBy: 'Mike Chen',
      status: 'it-account-creation',
      daysElapsed: 0,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Welcome, {currentUser?.name}
        </h1>
        <p className="text-gray-600">Admin/Operations Dashboard</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">{stats.totalUsers}</span>
          </div>
          <p className="text-sm text-gray-600">Total Users</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <UserPlus className="w-8 h-8 text-orange-600" />
            <span className="text-2xl font-bold text-gray-900">{stats.pendingRequests}</span>
          </div>
          <p className="text-sm text-gray-600">Pending Requests</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <FileText className="w-8 h-8 text-green-600" />
            <span className="text-2xl font-bold text-gray-900">{stats.activeProjects}</span>
          </div>
          <p className="text-sm text-gray-600">Active Projects</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <Shield className="w-8 h-8 text-purple-600" />
            <span className="text-2xl font-bold text-gray-900">{stats.systemHealth}%</span>
          </div>
          <p className="text-sm text-gray-600">System Health</p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg shadow-sm mb-6">
        <div className="border-b border-gray-200">
          <div className="flex">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-2 px-6 py-3 border-b-2 transition-colors ${
                activeTab === 'overview'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <Users className="w-4 h-4" />
              Overview
            </button>
            <button
              onClick={() => setActiveTab('accounts')}
              className={`flex items-center gap-2 px-6 py-3 border-b-2 transition-colors ${
                activeTab === 'accounts'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              Account Creation
            </button>
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'accounts' && (
            <div className="space-y-6">
              <AccountCreationStatusBoard workflow={mockAccountWorkflow} />
              
              {/* Quick Actions for IT Admin */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-3">IT Admin Actions</h3>
                <div className="flex gap-3">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Create Account
                  </button>
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                    Verify Documents
                  </button>
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                    Activate Account
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'overview' && (
            <>
              {/* Pending Account Requests */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Pending Account Requests
                </h2>
                <div className="space-y-3">
                  {pendingAccountRequests.map((request) => (
                    <div
                      key={request.id}
                      className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-medium text-gray-900">{request.name}</h3>
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded">
                              {request.position}
                            </span>
                            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded">
                              {request.status.replace(/-/g, ' ').toUpperCase()}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span>Request ID: {request.id}</span>
                            <span>Requested by: {request.requestedBy}</span>
                            <span>{request.daysElapsed} day(s) elapsed</span>
                          </div>
                        </div>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* System Management Grid */}
              <div className="grid grid-cols-2 gap-6">
                {/* Quick Access Cards */}
                <div className="bg-white rounded-lg border border-gray-200 p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Settings className="w-6 h-6 text-blue-600" />
                    <h3 className="font-semibold text-gray-900">System Configuration</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Manage system settings and configurations
                  </p>
                  <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                    Configure →
                  </button>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <DollarSign className="w-6 h-6 text-green-600" />
                    <h3 className="font-semibold text-gray-900">Billing & Subscriptions</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Manage billing and subscription details
                  </p>
                  <button className="text-sm text-green-600 hover:text-green-700 font-medium">
                    View Billing →
                  </button>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <AlertCircle className="w-6 h-6 text-red-600" />
                    <h3 className="font-semibold text-gray-900">Security Monitoring</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Monitor security alerts and system logs
                  </p>
                  <button className="text-sm text-red-600 hover:text-red-700 font-medium">
                    View Security →
                  </button>
                </div>

                <div className="bg-white rounded-lg border border-gray-200 p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Link className="w-6 h-6 text-purple-600" />
                    <h3 className="font-semibold text-gray-900">Integration Management</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Manage third-party integrations
                  </p>
                  <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">
                    Manage Integrations →
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* System Status */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-green-600" />
          <p className="text-sm text-green-800">
            <strong>System Status:</strong> All systems operational. Last backup: 2 hours ago.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
