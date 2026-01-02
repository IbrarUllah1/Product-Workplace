import React, { useState } from 'react';
import { Settings, Users, Shield, CreditCard, FileText, AlertCircle, CheckCircle, Calendar, Award, Key } from 'lucide-react';
import { Administration } from '../../types/partnerDashboard';

interface AdministrationPanelProps {
  administration: Administration;
  onUpdateFirmSettings: (settings: any) => void;
  onApproveUser: (userId: string) => void;
  onRunComplianceCheck: () => void;
  onUpdateSubscription: () => void;
}

export const AdministrationPanel: React.FC<AdministrationPanelProps> = ({
  administration,
  onUpdateFirmSettings,
  onApproveUser,
  onRunComplianceCheck,
  onUpdateSubscription,
}) => {
  const [selectedTab, setSelectedTab] = useState<'settings' | 'users' | 'compliance' | 'billing'>('settings');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-700 border-red-300';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'low': return 'bg-blue-100 text-blue-700 border-blue-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getLicenseStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-50';
      case 'expiring': return 'text-yellow-600 bg-yellow-50';
      case 'expired': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Settings className="w-7 h-7 text-primary-600" />
            Firm Administration
          </h2>
          <p className="text-gray-600 mt-1">Manage firm settings, users, compliance, and subscription</p>
        </div>

        <button
          onClick={onRunComplianceCheck}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
        >
          <Shield className="w-5 h-5" />
          Run Compliance Check
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b-2 border-gray-200">
        <button
          onClick={() => setSelectedTab('settings')}
          className={`px-6 py-3 font-semibold transition-colors flex items-center gap-2 ${
            selectedTab === 'settings'
              ? 'border-b-4 border-primary-600 text-primary-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Settings className="w-5 h-5" />
          Firm Settings
        </button>
        <button
          onClick={() => setSelectedTab('users')}
          className={`px-6 py-3 font-semibold transition-colors flex items-center gap-2 ${
            selectedTab === 'users'
              ? 'border-b-4 border-primary-600 text-primary-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Users className="w-5 h-5" />
          User Management
          {administration.userManagement.pendingApprovals > 0 && (
            <span className="px-2 py-1 bg-red-500 text-white rounded-full text-xs font-bold">
              {administration.userManagement.pendingApprovals}
            </span>
          )}
        </button>
        <button
          onClick={() => setSelectedTab('compliance')}
          className={`px-6 py-3 font-semibold transition-colors flex items-center gap-2 ${
            selectedTab === 'compliance'
              ? 'border-b-4 border-primary-600 text-primary-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Shield className="w-5 h-5" />
          Compliance & Legal
          {!administration.complianceStatus.regulatory.compliant && (
            <span className="px-2 py-1 bg-yellow-500 text-white rounded-full text-xs font-bold">!</span>
          )}
        </button>
        <button
          onClick={() => setSelectedTab('billing')}
          className={`px-6 py-3 font-semibold transition-colors flex items-center gap-2 ${
            selectedTab === 'billing'
              ? 'border-b-4 border-primary-600 text-primary-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <CreditCard className="w-5 h-5" />
          Subscription & Billing
        </button>
      </div>

      {/* Firm Settings Tab */}
      {selectedTab === 'settings' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Firm Profile</h3>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Firm Name</label>
                <input
                  type="text"
                  value={administration.firmSettings.firmName}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">License Number</label>
                <input
                  type="text"
                  value={administration.firmSettings.licenseNumber}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={administration.firmSettings.email}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                <input
                  type="tel"
                  value={administration.firmSettings.phone}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                <textarea
                  value={administration.firmSettings.address}
                  rows={3}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
                <input
                  type="url"
                  value={administration.firmSettings.website}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tax ID</label>
                <input
                  type="text"
                  value={administration.firmSettings.taxId}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="font-semibold text-blue-900 mb-2">Partners</div>
              <div className="flex flex-wrap gap-2">
                {administration.firmSettings.partners.map((partner, idx) => (
                  <span key={idx} className="px-3 py-1 bg-blue-600 text-white rounded-lg font-semibold">
                    {partner}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-semibold">
                Save Changes
              </button>
              <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold">
                Cancel
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary-600" />
                Audit Standards Library
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Library Version:</span>
                  <span className="font-semibold">{administration.complianceStatus.standards.libraryVersion}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Last Updated:</span>
                  <span className="font-semibold">
                    {new Date(administration.complianceStatus.standards.lastUpdated).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Standards:</span>
                  <span className="font-semibold">{administration.complianceStatus.standards.applicableStandards.length}</span>
                </div>
              </div>
              <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
                Update Standards Library
              </button>
            </div>

            <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary-600" />
                Template Management
              </h3>
              <div className="space-y-2 text-sm mb-4">
                <div>• Audit Report Templates</div>
                <div>• Workpaper Templates</div>
                <div>• Management Letter Templates</div>
                <div>• Engagement Letter Templates</div>
              </div>
              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
                Manage Templates
              </button>
            </div>
          </div>
        </div>
      )}

      {/* User Management Tab */}
      {selectedTab === 'users' && (
        <div className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border-2 border-blue-200 p-6">
              <div className="text-blue-700 mb-1">Active Users</div>
              <div className="text-4xl font-bold text-blue-900">{administration.userManagement.activeUsers}</div>
              <div className="text-sm text-blue-600 mt-1">of {administration.userManagement.totalUsers} total</div>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl border-2 border-yellow-200 p-6">
              <div className="text-yellow-700 mb-1">Pending Approvals</div>
              <div className="text-4xl font-bold text-yellow-900">{administration.userManagement.pendingApprovals}</div>
              <div className="text-sm text-yellow-600 mt-1">New hire requests</div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border-2 border-purple-200 p-6">
              <div className="text-purple-700 mb-1">User Roles</div>
              <div className="text-4xl font-bold text-purple-900">{administration.userManagement.roles.length}</div>
              <div className="text-sm text-purple-600 mt-1">Configured roles</div>
            </div>
          </div>

          {/* Pending Approvals */}
          {administration.pendingApprovals.filter(a => a.type === 'user').length > 0 && (
            <div className="bg-white rounded-xl border-2 border-yellow-300 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <AlertCircle className="w-6 h-6 text-yellow-600" />
                Pending User Approvals ({administration.pendingApprovals.filter(a => a.type === 'user').length})
              </h3>

              <div className="space-y-3">
                {administration.pendingApprovals.filter(a => a.type === 'user').map((approval) => (
                  <div key={approval.id} className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-bold text-gray-900">{approval.description}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            approval.priority === 'high' ? 'bg-red-100 text-red-700' :
                            approval.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {approval.priority.toUpperCase()}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600">
                          Requested by: <strong>{approval.requestedBy}</strong> on{' '}
                          {new Date(approval.requestDate).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => onApproveUser(approval.id)}
                          className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold"
                        >
                          Approve
                        </button>
                        <button className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold">
                          Reject
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recent Activity */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Recent User Activity</h3>

            <div className="space-y-2">
              {administration.userManagement.recentActivity.slice(0, 10).map((activity, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <Users className="w-4 h-4 text-primary-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{activity.userName}</div>
                      <div className="text-sm text-gray-600">{activity.action}</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">
                    {new Date(activity.timestamp).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Role Management */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Key className="w-6 h-6 text-primary-600" />
              Role Definitions & Permissions
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              {administration.userManagement.roles.map((role) => (
                <div key={role.roleId} className="p-4 border-2 border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="font-bold text-gray-900">{role.roleName}</div>
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold">
                      {role.userCount} users
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">{role.permissions.length} permissions</div>
                  <button className="w-full px-3 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 text-sm font-semibold">
                    Edit Permissions
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Compliance Tab */}
      {selectedTab === 'compliance' && (
        <div className="space-y-4">
          {/* Compliance Status Overview */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Shield className="w-6 h-6 text-purple-600" />
              Compliance Status Overview
            </h3>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
                <div className="text-green-700 mb-1">Valid Licenses</div>
                <div className="text-4xl font-bold text-green-900">{administration.complianceStatus.licenses.valid}</div>
                <div className="text-sm text-green-600 mt-1">All active</div>
              </div>

              <div className="p-4 bg-yellow-50 rounded-lg border-2 border-yellow-200">
                <div className="text-yellow-700 mb-1">Expiring Soon</div>
                <div className="text-4xl font-bold text-yellow-900">{administration.complianceStatus.licenses.expiring}</div>
                <div className="text-sm text-yellow-600 mt-1">Renewal needed</div>
              </div>

              <div className={`p-4 rounded-lg border-2 ${
                administration.complianceStatus.regulatory.compliant
                  ? 'bg-green-50 border-green-200'
                  : 'bg-red-50 border-red-200'
              }`}>
                <div className={administration.complianceStatus.regulatory.compliant ? 'text-green-700' : 'text-red-700'}>
                  Regulatory Status
                </div>
                <div className={`text-4xl font-bold ${
                  administration.complianceStatus.regulatory.compliant ? 'text-green-900' : 'text-red-900'
                }`}>
                  {administration.complianceStatus.regulatory.compliant ? '✓' : '✗'}
                </div>
                <div className={`text-sm mt-1 ${
                  administration.complianceStatus.regulatory.compliant ? 'text-green-600' : 'text-red-600'
                }`}>
                  {administration.complianceStatus.regulatory.compliant ? 'Compliant' : 'Issues found'}
                </div>
              </div>
            </div>
          </div>

          {/* License Management */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Award className="w-6 h-6 text-blue-600" />
              License Management
            </h3>

            <div className="space-y-3">
              {administration.complianceStatus.licenses.expiringDetails.map((license) => (
                <div
                  key={license.number}
                  className={`p-4 rounded-lg border-2 ${getLicenseStatusColor(license.status)}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-bold text-gray-900">{license.type}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getLicenseStatusColor(license.status)}`}>
                          {license.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="text-sm space-y-1">
                        <div>Holder: <strong>{license.holder}</strong></div>
                        <div>License #: <strong>{license.number}</strong></div>
                        <div>Expires: <strong>{new Date(license.expiryDate).toLocaleDateString()}</strong></div>
                      </div>
                    </div>
                    {license.status === 'expiring' && (
                      <button className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 font-semibold">
                        Renew License
                      </button>
                    )}
                    {license.status === 'expired' && (
                      <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold">
                        Urgent: Renew
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Insurance Tracking */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Professional Liability Insurance</h3>

            <div className={`p-4 rounded-lg border-2 ${
              administration.complianceStatus.insurance.valid ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
            }`}>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-gray-600">Provider</div>
                  <div className="font-semibold">{administration.complianceStatus.insurance.provider}</div>
                </div>
                <div>
                  <div className="text-gray-600">Policy Number</div>
                  <div className="font-semibold">{administration.complianceStatus.insurance.policyNumber}</div>
                </div>
                <div>
                  <div className="text-gray-600">Coverage Amount</div>
                  <div className="font-semibold">${administration.complianceStatus.insurance.coverage.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-gray-600">Expiry Date</div>
                  <div className="font-semibold">
                    {new Date(administration.complianceStatus.insurance.expiry).toLocaleDateString()}
                  </div>
                </div>
              </div>
              <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold">
                View Policy Details
              </button>
            </div>
          </div>

          {/* Regulatory Compliance */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Regulatory Compliance</h3>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div>
                <div className="text-sm text-gray-600">Last Audit</div>
                <div className="font-semibold">
                  {new Date(administration.complianceStatus.regulatory.lastAudit).toLocaleDateString()}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Next Audit</div>
                <div className="font-semibold">
                  {new Date(administration.complianceStatus.regulatory.nextAudit).toLocaleDateString()}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Issues</div>
                <div className="font-semibold">{administration.complianceStatus.regulatory.issues.length}</div>
              </div>
            </div>

            {administration.complianceStatus.regulatory.issues.length > 0 && (
              <div className="space-y-3">
                {administration.complianceStatus.regulatory.issues.map((issue) => (
                  <div key={issue.id} className={`p-4 rounded-lg border-2 ${getSeverityColor(issue.severity)}`}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="font-bold text-gray-900 mb-1">{issue.description}</div>
                        <div className="text-sm space-y-1">
                          <div>Deadline: <strong>{new Date(issue.deadline).toLocaleDateString()}</strong></div>
                          <div>Assigned To: <strong>{issue.assignedTo}</strong></div>
                          <div>Status: <strong>{issue.status.toUpperCase()}</strong></div>
                        </div>
                      </div>
                      <button className="px-3 py-1 bg-gray-700 text-white rounded-lg hover:bg-gray-800 text-sm font-semibold">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Billing Tab */}
      {selectedTab === 'billing' && (
        <div className="space-y-4">
          {/* Subscription Overview */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <CreditCard className="w-6 h-6 text-green-600" />
              Subscription Overview
            </h3>

            <div className="grid md:grid-cols-4 gap-4">
              <div className="p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
                <div className="text-purple-700 mb-1">Current Plan</div>
                <div className="text-2xl font-bold text-purple-900">{administration.subscription.plan}</div>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                <div className="text-blue-700 mb-1">Active Users</div>
                <div className="text-2xl font-bold text-blue-900">
                  {administration.subscription.users}/{administration.subscription.maxUsers}
                </div>
              </div>

              <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
                <div className="text-green-700 mb-1">Next Billing</div>
                <div className="text-lg font-bold text-green-900">
                  {new Date(administration.subscription.nextBilling).toLocaleDateString()}
                </div>
              </div>

              <div className="p-4 bg-orange-50 rounded-lg border-2 border-orange-200">
                <div className="text-orange-700 mb-1">Amount</div>
                <div className="text-2xl font-bold text-orange-900">
                  ${administration.subscription.amount}
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="font-semibold text-blue-900 mb-2">Payment Method</div>
              <div className="text-blue-700">{administration.subscription.paymentMethod}</div>
            </div>
          </div>

          {/* Usage Metrics */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Usage Analytics</h3>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-700 font-medium">Storage</span>
                  <span className="text-gray-600">
                    {administration.subscription.usage.storage.used} GB / {administration.subscription.usage.storage.limit} GB
                  </span>
                </div>
                <div className="bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-blue-500 h-full rounded-full"
                    style={{ width: `${(administration.subscription.usage.storage.used / administration.subscription.usage.storage.limit) * 100}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-700 font-medium">Projects</span>
                  <span className="text-gray-600">
                    {administration.subscription.usage.projects.count} / {administration.subscription.usage.projects.limit}
                  </span>
                </div>
                <div className="bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-green-500 h-full rounded-full"
                    style={{ width: `${(administration.subscription.usage.projects.count / administration.subscription.usage.projects.limit) * 100}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-700 font-medium">API Calls</span>
                  <span className="text-gray-600">
                    {administration.subscription.usage.apiCalls.count.toLocaleString()} / {administration.subscription.usage.apiCalls.limit.toLocaleString()}
                  </span>
                </div>
                <div className="bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-purple-500 h-full rounded-full"
                    style={{ width: `${(administration.subscription.usage.apiCalls.count / administration.subscription.usage.apiCalls.limit) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Invoice History */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Invoice History</h3>

            <div className="space-y-2">
              {administration.subscription.invoiceHistory.map((invoice) => (
                <div key={invoice.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                  <div className="flex items-center gap-4">
                    <FileText className="w-5 h-5 text-gray-600" />
                    <div>
                      <div className="font-semibold text-gray-900">
                        Invoice #{invoice.id}
                      </div>
                      <div className="text-sm text-gray-600">
                        {new Date(invoice.date).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="font-bold text-gray-900">${invoice.amount}</div>
                      <div className={`text-sm font-semibold ${
                        invoice.status === 'paid' ? 'text-green-600' :
                        invoice.status === 'pending' ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {invoice.status.toUpperCase()}
                      </div>
                    </div>
                    <button className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-semibold">
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onUpdateSubscription}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-semibold"
            >
              Upgrade Plan
            </button>
            <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold">
              Update Payment Method
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
