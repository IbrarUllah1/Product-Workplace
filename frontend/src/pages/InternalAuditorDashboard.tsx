import React, { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import {
  Shield, FileText, CheckCircle, AlertCircle, Search, Award
} from 'lucide-react';
import { authService } from '../services/authService';
import type { InternalAuditorDashboardData } from '../types/rbac';
import { useNavigate } from 'react-router-dom';

const InternalAuditorDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState<InternalAuditorDashboardData | null>(null);
  const [activeView, setActiveView] = useState<'audits' | 'findings' | 'compliance' | 'trails'>('audits');

  useEffect(() => {
    const user = authService.getCurrentUser();
    if (!user) {
      navigate('/login');
      return;
    }
    setDashboardData(getMockInternalAuditorData());
  }, [navigate]);

  if (!dashboardData) return <Layout title="Loading..."><div className="flex justify-center p-8"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div></div></Layout>;

  return (
    <Layout title="Internal Auditor Dashboard">
      {/* Header */}
      <div className="mb-6 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <Shield size={36} />
          Internal Auditor Dashboard
        </h1>
        <p className="text-purple-100">{dashboardData.profile.name} • {dashboardData.auditProjects.length} Active Audits</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white p-5 rounded-lg shadow-sm border-2 border-purple-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
              <FileText className="text-purple-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">{dashboardData.auditProjects.length}</div>
              <div className="text-sm text-gray-600">Active Audits</div>
            </div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-lg shadow-sm border-2 border-red-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
              <AlertCircle className="text-red-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-600">{dashboardData.findings.filter(f => f.severity === 'critical' || f.severity === 'high').length}</div>
              <div className="text-sm text-gray-600">High/Critical Findings</div>
            </div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-lg shadow-sm border-2 border-green-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="text-green-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">{dashboardData.findings.filter(f => f.status === 'resolved').length}</div>
              <div className="text-sm text-gray-600">Resolved Findings</div>
            </div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-lg shadow-sm border-2 border-blue-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <Award className="text-blue-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">{dashboardData.complianceChecks.filter(c => c.status === 'pass').length}/{dashboardData.complianceChecks.length}</div>
              <div className="text-sm text-gray-600">Compliance Pass</div>
            </div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-lg shadow-sm border-2 border-orange-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
              <Search className="text-orange-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-600">{dashboardData.auditTrails.length}</div>
              <div className="text-sm text-gray-600">Audit Trails</div>
            </div>
          </div>
        </div>
      </div>

      {/* View Navigation */}
      <div className="mb-6 flex gap-2">
        <button onClick={() => setActiveView('audits')} className={`px-6 py-3 rounded-lg font-semibold ${activeView === 'audits' ? 'bg-purple-600 text-white' : 'bg-white text-gray-700 border-2 border-gray-200'}`}>
          Audit Projects
        </button>
        <button onClick={() => setActiveView('findings')} className={`px-6 py-3 rounded-lg font-semibold ${activeView === 'findings' ? 'bg-purple-600 text-white' : 'bg-white text-gray-700 border-2 border-gray-200'}`}>
          Findings ({dashboardData.findings.length})
        </button>
        <button onClick={() => setActiveView('compliance')} className={`px-6 py-3 rounded-lg font-semibold ${activeView === 'compliance' ? 'bg-purple-600 text-white' : 'bg-white text-gray-700 border-2 border-gray-200'}`}>
          Compliance Checks
        </button>
        <button onClick={() => setActiveView('trails')} className={`px-6 py-3 rounded-lg font-semibold ${activeView === 'trails' ? 'bg-purple-600 text-white' : 'bg-white text-gray-700 border-2 border-gray-200'}`}>
          Audit Trails
        </button>
      </div>

      {/* Audits View */}
      {activeView === 'audits' && (
        <div className="space-y-4">
          {dashboardData.auditProjects.map((audit) => (
            <div key={audit.id} className={`bg-white rounded-lg shadow-sm border-2 p-6 ${
              audit.priority === 'high' ? 'border-red-300 bg-red-50' :
              audit.priority === 'medium' ? 'border-orange-300 bg-orange-50' :
              'border-gray-200'
            }`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">{audit.name}</h3>
                  <p className="text-gray-600 mb-2">{audit.department}</p>
                  <p className="text-sm text-gray-500">Lead Auditor: {audit.leadAuditor}</p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    audit.status === 'completed' ? 'bg-green-100 text-green-700' :
                    audit.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                    audit.status === 'planning' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {audit.status.toUpperCase().replace('-', ' ')}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    audit.priority === 'high' ? 'bg-red-100 text-red-700' :
                    audit.priority === 'medium' ? 'bg-orange-100 text-orange-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {audit.priority.toUpperCase()} PRIORITY
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 mb-4">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Progress</div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div className={`h-full ${audit.progress > 75 ? 'bg-green-500' : audit.progress > 50 ? 'bg-blue-500' : 'bg-yellow-500'}`} style={{ width: `${audit.progress}%` }}></div>
                    </div>
                    <span className="text-sm font-semibold">{audit.progress}%</span>
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Scope</div>
                  <div className="font-semibold">{audit.scope}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Findings</div>
                  <div className="font-semibold text-red-600">{audit.findings} issues</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Due Date</div>
                  <div className="font-semibold">{new Date(audit.dueDate).toLocaleDateString()}</div>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 font-semibold">View Audit</button>
                <button className="flex-1 border-2 border-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-100 font-semibold">Add Finding</button>
                <button className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded hover:bg-gray-100 font-semibold">Generate Report</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Findings View */}
      {activeView === 'findings' && (
        <div className="space-y-4">
          {dashboardData.findings.map((finding) => (
            <div key={finding.id} className={`bg-white rounded-lg shadow-sm border-2 p-5 ${
              finding.severity === 'critical' ? 'border-red-400 bg-red-50' :
              finding.severity === 'high' ? 'border-orange-300 bg-orange-50' :
              finding.severity === 'medium' ? 'border-yellow-300 bg-yellow-50' :
              'border-gray-200'
            }`}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold">{finding.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      finding.severity === 'critical' ? 'bg-red-100 text-red-700' :
                      finding.severity === 'high' ? 'bg-orange-100 text-orange-700' :
                      finding.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {finding.severity.toUpperCase()}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      finding.status === 'resolved' ? 'bg-green-100 text-green-700' :
                      finding.status === 'in-remediation' ? 'bg-blue-100 text-blue-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {finding.status.toUpperCase().replace('-', ' ')}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-2">{finding.description}</p>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>Audit: {finding.auditProject}</p>
                    <p>Area: {finding.area}</p>
                    <p>Identified: {new Date(finding.identifiedDate).toLocaleDateString()}</p>
                  </div>
                  {finding.recommendation && (
                    <div className="mt-3 p-3 bg-white rounded border border-gray-200">
                      <p className="text-sm font-semibold text-gray-700">Recommendation:</p>
                      <p className="text-sm text-gray-600">{finding.recommendation}</p>
                    </div>
                  )}
                  {finding.remediation && (
                    <div className="mt-2 p-3 bg-blue-50 rounded border border-blue-200">
                      <p className="text-sm font-semibold text-blue-700">Remediation:</p>
                      <p className="text-sm text-gray-600">{finding.remediation}</p>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 font-semibold">Update Status</button>
                <button className="flex-1 border-2 border-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-100 font-semibold">View Details</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Compliance View */}
      {activeView === 'compliance' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Shield className="text-green-600" size={24} />
              Compliance Checks
            </h2>
            <div className="space-y-3">
              {dashboardData.complianceChecks.map((check) => (
                <div key={check.id} className={`p-4 border-2 rounded-lg ${
                  check.status === 'pass' ? 'border-green-300 bg-green-50' :
                  check.status === 'fail' ? 'border-red-300 bg-red-50' :
                  'border-yellow-300 bg-yellow-50'
                }`}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg mb-1">{check.regulation}</h3>
                      <p className="text-gray-700 text-sm mb-2">{check.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>Area: {check.area}</span>
                        <span>Checked: {new Date(check.lastChecked).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                      check.status === 'pass' ? 'bg-green-100 text-green-700' :
                      check.status === 'fail' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {check.status.toUpperCase()}
                    </span>
                  </div>
                  {check.issues && check.issues.length > 0 && (
                    <div className="mt-3 p-3 bg-white rounded border border-red-200">
                      <p className="text-sm font-semibold text-red-700 mb-1">Issues Found:</p>
                      <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                        {check.issues.map((issue, idx) => (
                          <li key={idx}>{issue}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Audit Trails View */}
      {activeView === 'trails' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Search className="text-blue-600" size={24} />
            Recent Audit Trails
          </h2>
          <div className="space-y-2">
            {dashboardData.auditTrails.map((trail) => (
              <div key={trail.id} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        trail.action === 'create' ? 'bg-green-100 text-green-700' :
                        trail.action === 'update' ? 'bg-blue-100 text-blue-700' :
                        trail.action === 'delete' ? 'bg-red-100 text-red-700' :
                        'bg-purple-100 text-purple-700'
                      }`}>
                        {trail.action.toUpperCase()}
                      </span>
                      <span className="font-semibold">{trail.user}</span>
                      <span className="text-gray-600">•</span>
                      <span className="text-sm text-gray-600">{trail.entity}</span>
                    </div>
                    <p className="text-gray-700 text-sm mb-1">{trail.description}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span>{new Date(trail.timestamp).toLocaleString()}</span>
                      {trail.ipAddress && <span>IP: {trail.ipAddress}</span>}
                    </div>
                    {trail.changes && (
                      <div className="mt-2 p-2 bg-gray-50 rounded text-xs text-gray-600 font-mono">
                        {trail.changes}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Layout>
  );
};

const getMockInternalAuditorData = (): InternalAuditorDashboardData => {
  const user = authService.getCurrentUser();
  if (!user) throw new Error('No user');

  return {
    profile: user,
    auditProjects: [
      {
        id: 'ia1',
        name: 'Annual Financial Controls Audit 2025',
        auditType: 'internal' as const,
        department: 'Finance',
        leadAuditor: user.name,
        status: 'in-progress' as const,
        progress: 65,
        scope: 'Financial Controls',
        findings: 4,
        findingsCount: 4,
        dueDate: new Date('2026-01-15'),
        startDate: new Date('2025-10-01'),
        auditee: 'Finance Department',
        priority: 'high' as const,
      },
      {
        id: 'ia2',
        name: 'IT Security Compliance Review',
        auditType: 'compliance' as const,
        department: 'Information Technology',
        leadAuditor: user.name,
        status: 'in-progress' as const,
        progress: 80,
        scope: 'Cybersecurity',
        findings: 2,
        findingsCount: 2,
        dueDate: new Date('2025-12-30'),
        startDate: new Date('2025-11-01'),
        auditee: 'IT Department',
        priority: 'high' as const,
      },
      {
        id: 'ia3',
        name: 'HR Policy Compliance Audit',
        auditType: 'compliance' as const,
        department: 'Human Resources',
        leadAuditor: user.name,
        status: 'planning' as const,
        progress: 25,
        scope: 'HR Policies',
        findings: 0,
        findingsCount: 0,
        dueDate: new Date('2026-02-15'),
        startDate: new Date('2025-12-01'),
        auditee: 'HR Department',
        priority: 'medium' as const,
      },
      {
        id: 'ia4',
        name: 'Operational Risk Assessment',
        auditType: 'internal' as const,
        department: 'Operations',
        leadAuditor: user.name,
        status: 'completed' as const,
        progress: 100,
        scope: 'Risk Management',
        findings: 6,
        findingsCount: 6,
        dueDate: new Date('2025-12-20'),
        startDate: new Date('2025-09-01'),
        completionDate: new Date('2025-12-18'),
        auditee: 'Operations Department',
        priority: 'medium' as const,
      },
    ],
    findings: [
      {
        id: 'f1',
        project: 'Annual Financial Controls Audit 2025',
        category: 'Controls',
        auditProject: 'Annual Financial Controls Audit 2025',
        title: 'Inadequate segregation of duties in AP',
        description: 'The same user has authorization to create vendors and approve payments, creating a control weakness.',
        severity: 'critical' as const,
        area: 'Accounts Payable',
        status: 'open' as const,
        identifiedDate: new Date('2025-12-18'),
        dueDate: new Date('2026-01-31'),
        assignedTo: user.name,
        recommendation: 'Implement segregation of duties by separating vendor creation and payment approval roles.',
      },
      {
        id: 'f2',
        project: 'IT Security Compliance Review',
        category: 'Security',
        auditProject: 'IT Security Compliance Review',
        title: 'Weak password policy implementation',
        description: 'Current password policy does not enforce complexity requirements and allows password reuse.',
        severity: 'high' as const,
        area: 'Information Security',
        status: 'in-remediation' as const,
        identifiedDate: new Date('2025-12-15'),
        dueDate: new Date('2026-01-05'),
        assignedTo: 'IT Security Team',
        recommendation: 'Update password policy to require 12+ characters with complexity and prevent reuse of last 10 passwords.',
        remediation: 'IT team updating policy to enforce new requirements by Jan 5, 2026.',
      },
      {
        id: 'f3',
        project: 'Annual Financial Controls Audit 2025',
        category: 'Controls',
        auditProject: 'Annual Financial Controls Audit 2025',
        title: 'Manual journal entry controls insufficient',
        description: 'Manual journal entries lack proper review and approval workflow.',
        severity: 'high' as const,
        area: 'General Ledger',
        status: 'open' as const,
        identifiedDate: new Date('2025-12-20'),
        dueDate: new Date('2026-02-15'),
        assignedTo: 'Finance Team',
        recommendation: 'Implement automated approval workflow for all manual journal entries.',
      },
      {
        id: 'f4',
        project: 'IT Security Compliance Review',
        category: 'Compliance',
        auditProject: 'IT Security Compliance Review',
        title: 'Outdated software versions in use',
        description: 'Several critical systems running unsupported software versions with known vulnerabilities.',
        severity: 'medium' as const,
        area: 'System Administration',
        status: 'in-remediation' as const,
        identifiedDate: new Date('2025-12-12'),
        dueDate: new Date('2026-01-12'),
        assignedTo: 'IT Infrastructure',
        recommendation: 'Upgrade all systems to supported versions within 30 days.',
        remediation: 'Upgrade plan approved, implementation in progress.',
      },
      {
        id: 'f5',
        project: 'Operational Risk Assessment',
        category: 'Risk Management',
        auditProject: 'Operational Risk Assessment',
        title: 'Incomplete disaster recovery testing',
        description: 'DR plan not tested in past 12 months, effectiveness unknown.',
        severity: 'medium' as const,
        area: 'Business Continuity',
        status: 'resolved' as const,
        identifiedDate: new Date('2025-11-10'),
        dueDate: new Date('2025-12-15'),
        assignedTo: 'Operations Team',
        recommendation: 'Conduct full DR test quarterly.',
        remediation: 'DR test completed successfully on Dec 15, 2025.',
      },
      {
        id: 'f6',
        project: 'Operational Risk Assessment',
        category: 'Documentation',
        auditProject: 'Operational Risk Assessment',
        title: 'Missing documentation for key processes',
        description: 'Critical operational processes lack formal documentation.',
        severity: 'low' as const,
        area: 'Process Documentation',
        status: 'resolved' as const,
        identifiedDate: new Date('2025-11-20'),
        dueDate: new Date('2025-12-20'),
        assignedTo: 'Operations Team',
        recommendation: 'Create comprehensive process documentation.',
        remediation: 'Documentation completed and approved.',
      },
    ],
    complianceChecks: [
      {
        id: 'cc1',
        regulation: 'SOX Section 404',
        description: 'Internal control over financial reporting assessment',
        requirement: 'Internal control assessment',
        area: 'Financial Controls',
        status: 'pass' as const,
        lastChecked: new Date('2025-12-15'),
        nextCheck: new Date('2026-12-15'),
        notes: 'All controls tested and operating effectively',
      },
      {
        id: 'cc2',
        regulation: 'GDPR Article 32',
        description: 'Security of processing personal data',
        requirement: 'Data security measures',
        area: 'Data Protection',
        status: 'fail' as const,
        lastChecked: new Date('2025-12-20'),
        nextCheck: new Date('2026-01-20'),
        notes: 'Requires immediate remediation',
        issues: ['Encryption not enabled for all PII', 'Access logs not retained for required 2 years'],
      },
      {
        id: 'cc3',
        regulation: 'ISO 27001',
        description: 'Information security management system',
        requirement: 'ISMS implementation',
        area: 'Information Security',
        status: 'partial' as const,
        lastChecked: new Date('2025-12-18'),
        nextCheck: new Date('2026-03-18'),
        notes: 'Some requirements not fully met',
        issues: ['Annual security awareness training completion at 85% (requires 95%)'],
      },
      {
        id: 'cc4',
        regulation: 'PCI DSS Requirement 8',
        description: 'Identify and authenticate access to system components',
        requirement: 'Access control implementation',
        area: 'Access Control',
        status: 'pass' as const,
        lastChecked: new Date('2025-12-10'),
        nextCheck: new Date('2026-03-10'),
        notes: 'All access controls in place and functioning',
      },
    ],
    auditTrails: [
      {
        id: 'at1',
        timestamp: new Date('2025-12-23T14:32:10'),
        user: 'john.davis@firm.com',
        action: 'update',
        details: 'Updated invoice amount',
        entity: 'Invoice #INV-2025-0432',
        description: 'Updated invoice amount from $12,500 to $13,200',
        ipAddress: '192.168.1.45',
        changes: 'amount: $12,500 → $13,200, updated_by: john.davis',
      },
      {
        id: 'at2',
        timestamp: new Date('2025-12-23T14:15:22'),
        user: 'emily.chen@firm.com',
        action: 'create',
        details: 'Created new vendor',
        entity: 'Vendor #VEN-2025-0089',
        description: 'Created new vendor record: TechSupply Inc',
        ipAddress: '192.168.1.67',
      },
      {
        id: 'at3',
        timestamp: new Date('2025-12-23T13:48:55'),
        user: 'michael.rodriguez@firm.com',
        action: 'approve',
        details: 'Approved payment',
        entity: 'Payment #PAY-2025-1234',
        description: 'Approved payment of $45,000 to ABC Supplies',
        ipAddress: '192.168.1.88',
      },
      {
        id: 'at4',
        timestamp: new Date('2025-12-23T12:20:33'),
        user: 'sarah.johnson@firm.com',
        action: 'delete',
        details: 'Deleted draft report',
        entity: 'Draft Report #RPT-2025-0056',
        description: 'Deleted draft report (replaced by final version)',
        ipAddress: '192.168.1.52',
      },
      {
        id: 'at5',
        timestamp: new Date('2025-12-23T11:05:18'),
        user: 'david.kim@firm.com',
        action: 'update',
        details: 'Updated user permissions',
        entity: 'User Permissions: sarah.johnson@firm.com',
        description: 'Added "Approve Payments" permission',
        ipAddress: '192.168.1.100',
        changes: 'permissions: [view_invoices, create_invoices] → [view_invoices, create_invoices, approve_payments]',
      },
    ],
    riskAssessments: [
      { 
        id: 'ra1',
        area: 'Financial Reporting',
        riskDescription: 'Risk of material misstatement in financial reports',
        inherentRisk: 'medium' as const,
        controlEffectiveness: 'effective' as const,
        residualRisk: 'low' as const,
        recommendation: 'Maintain current control environment',
      },
      { 
        id: 'ra2',
        area: 'Cybersecurity',
        riskDescription: 'Risk of security breaches and data loss',
        inherentRisk: 'high' as const,
        controlEffectiveness: 'partial' as const,
        residualRisk: 'medium' as const,
        recommendation: 'Strengthen access controls and implement continuous monitoring',
      },
      { 
        id: 'ra3',
        area: 'Regulatory Compliance',
        riskDescription: 'Risk of non-compliance with regulations',
        inherentRisk: 'low' as const,
        controlEffectiveness: 'effective' as const,
        residualRisk: 'low' as const,
        recommendation: 'Continue regular compliance reviews',
      },
    ],
  };
};

export default InternalAuditorDashboard;
