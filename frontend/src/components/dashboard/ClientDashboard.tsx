import React, { useState } from 'react';
import {
  Upload,
  FileText,
  MessageSquare,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  Calendar,
  Eye,
  Download
} from 'lucide-react';
import { useRole } from '../../contexts/RoleContext';

interface ClientDashboardProps {
  projectId?: string;
}

export const ClientDashboard: React.FC<ClientDashboardProps> = ({ projectId = 'proj-1' }) => {
  const { currentUser } = useRole();
  const [activeTab, setActiveTab] = useState<'documents' | 'progress' | 'findings' | 'messages'>('documents');

  // Mock data
  const auditProgress = {
    overall: 68,
    planning: 100,
    fieldwork: 75,
    review: 45,
    reporting: 20,
  };

  const requiredDocuments = [
    {
      id: '1',
      name: 'Bank Statements December 2025',
      status: 'submitted' as const,
      dueDate: new Date('2025-12-20'),
      submittedDate: new Date('2025-12-18'),
    },
    {
      id: '2',
      name: 'Accounts Receivable Aging',
      status: 'pending' as const,
      dueDate: new Date('2025-12-28'),
    },
    {
      id: '3',
      name: 'Board Meeting Minutes Q4',
      status: 'pending' as const,
      dueDate: new Date('2025-12-31'),
    },
  ];

  const findings = [
    {
      id: '1',
      number: '2025-001',
      title: 'Segregation of Duties - Cash Handling',
      severity: 'medium' as const,
      status: 'responded' as const,
      responseDate: new Date('2025-12-15'),
    },
    {
      id: '2',
      number: '2025-002',
      title: 'Fixed Asset Valuation',
      severity: 'low' as const,
      status: 'pending' as const,
    },
  ];

  const messages = [
    {
      id: '1',
      from: 'Mike Chen',
      role: 'Audit Manager',
      message: 'Please provide the updated AR aging report by EOD Friday.',
      timestamp: new Date('2025-12-23T10:30:00'),
      unread: true,
    },
    {
      id: '2',
      from: 'Sarah Johnson',
      role: 'Senior Auditor',
      message: 'Thank you for providing the bank statements. All documents are complete.',
      timestamp: new Date('2025-12-22T14:15:00'),
      unread: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Welcome, {currentUser?.name}
        </h1>
        <p className="text-gray-600">ABC Corporation - Q4 2025 Financial Audit</p>
      </div>

      {/* Audit Progress Card */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-6 mb-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold mb-1">Audit Progress</h2>
            <p className="text-blue-100 text-sm">Overall completion status</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{auditProgress.overall}%</div>
            <p className="text-blue-100 text-sm">Complete</p>
          </div>
        </div>
        <div className="w-full bg-blue-800 rounded-full h-3 mb-4">
          <div
            className="bg-white rounded-full h-3 transition-all duration-500"
            style={{ width: `${auditProgress.overall}%` }}
          />
        </div>
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Planning', value: auditProgress.planning },
            { label: 'Fieldwork', value: auditProgress.fieldwork },
            { label: 'Review', value: auditProgress.review },
            { label: 'Reporting', value: auditProgress.reporting },
          ].map((phase) => (
            <div key={phase.label} className="text-center">
              <div className="text-sm text-blue-100 mb-1">{phase.label}</div>
              <div className="text-lg font-semibold">{phase.value}%</div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <FileText className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">
              {requiredDocuments.filter(d => d.status === 'submitted').length}/{requiredDocuments.length}
            </span>
          </div>
          <p className="text-sm text-gray-600">Documents Submitted</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <AlertCircle className="w-8 h-8 text-orange-600" />
            <span className="text-2xl font-bold text-gray-900">
              {requiredDocuments.filter(d => d.status === 'pending').length}
            </span>
          </div>
          <p className="text-sm text-gray-600">Pending Actions</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-8 h-8 text-green-600" />
            <span className="text-2xl font-bold text-gray-900">
              {findings.filter(f => f.status === 'responded').length}
            </span>
          </div>
          <p className="text-sm text-gray-600">Findings Addressed</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <MessageSquare className="w-8 h-8 text-purple-600" />
            <span className="text-2xl font-bold text-gray-900">
              {messages.filter(m => m.unread).length}
            </span>
          </div>
          <p className="text-sm text-gray-600">Unread Messages</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="border-b border-gray-200">
          <div className="flex">
            {[
              { id: 'documents' as const, label: 'Documents', icon: FileText },
              { id: 'progress' as const, label: 'Progress', icon: TrendingUp },
              { id: 'findings' as const, label: 'Findings', icon: Eye },
              { id: 'messages' as const, label: 'Messages', icon: MessageSquare },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-6">
          {/* Documents Tab */}
          {activeTab === 'documents' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Required Documents</h3>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" />
                  Upload Document
                </button>
              </div>
              {requiredDocuments.map((doc) => (
                <div key={doc.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      {doc.status === 'submitted' ? (
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <Clock className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 mb-1">{doc.name}</h4>
                        {doc.status === 'submitted' ? (
                          <p className="text-sm text-green-600">
                            ✓ Submitted {doc.submittedDate?.toLocaleDateString()}
                          </p>
                        ) : (
                          <p className="text-sm text-orange-600">
                            Due: {doc.dueDate.toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    </div>
                    {doc.status === 'pending' && (
                      <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors">
                        Upload
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Progress Tab */}
          {activeTab === 'progress' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Audit Phase Progress</h3>
              {[
                { phase: 'Planning', progress: auditProgress.planning, color: 'blue' },
                { phase: 'Fieldwork', progress: auditProgress.fieldwork, color: 'yellow' },
                { phase: 'Review', progress: auditProgress.review, color: 'purple' },
                { phase: 'Reporting', progress: auditProgress.reporting, color: 'green' },
              ].map((item) => (
                <div key={item.phase}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{item.phase}</span>
                    <span className="text-sm text-gray-600">{item.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`bg-${item.color}-600 rounded-full h-2 transition-all duration-500`}
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Findings Tab */}
          {activeTab === 'findings' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Audit Findings</h3>
              {findings.map((finding) => (
                <div key={finding.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-gray-600">#{finding.number}</span>
                        <span className={`px-2 py-0.5 text-xs font-medium rounded ${
                          finding.severity === 'high' ? 'bg-red-100 text-red-700' :
                          finding.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {finding.severity}
                        </span>
                      </div>
                      <h4 className="font-medium text-gray-900 mb-2">{finding.title}</h4>
                      {finding.status === 'responded' ? (
                        <p className="text-sm text-green-600">
                          ✓ Response submitted {finding.responseDate?.toLocaleDateString()}
                        </p>
                      ) : (
                        <p className="text-sm text-orange-600">⏳ Response required</p>
                      )}
                    </div>
                    {finding.status === 'pending' && (
                      <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors">
                        Respond
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Messages Tab */}
          {activeTab === 'messages' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Messages from Audit Team</h3>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                  New Message
                </button>
              </div>
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`border rounded-lg p-4 ${
                    message.unread ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-medium text-gray-900">{message.from}</p>
                      <p className="text-xs text-gray-500">{message.role}</p>
                    </div>
                    <span className="text-xs text-gray-500">
                      {message.timestamp.toLocaleDateString()} {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-gray-700">{message.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
