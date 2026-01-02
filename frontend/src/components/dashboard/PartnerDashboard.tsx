import React, { useState } from 'react';
import {
  Building2,
  TrendingUp,
  DollarSign,
  AlertTriangle,
  Users,
  CheckCircle,
  BarChart3,
  Target,
  Shield,
  FileCheck
} from 'lucide-react';
import { useRole } from '../../contexts/RoleContext';
import ApprovalStatusBoard from '../approval/ApprovalStatusBoard';
import ApprovalWorkflowPanel from '../approval/ApprovalWorkflowPanel';
import { ProjectApproval, ApprovalAction } from '../../types/approval';

export const PartnerDashboard: React.FC = () => {
  const { currentUser } = useRole();
  const [activeView, setActiveView] = useState<'overview' | 'profitability' | 'risk' | 'approvals'>('overview');

  // Mock approval data
  const mockProjectApproval: ProjectApproval = {
    projectId: 'PRJ-2025-001',
    currentStage: 'approval',
    status: 'pending',
    progress: 85,
    stages: {
      draft: { status: 'completed', completedDate: new Date('2025-12-01'), decisions: [] },
      planning: { status: 'completed', completedDate: new Date('2025-12-05'), decisions: [] },
      execution: { status: 'completed', completedDate: new Date('2025-12-20'), decisions: [] },
      review: { status: 'completed', completedDate: new Date('2025-12-23'), decisions: [] },
      approval: { status: 'in-progress', dueDate: new Date('2025-12-28'), decisions: [] },
      delivery: { status: 'pending', dueDate: new Date('2025-12-31'), decisions: [] },
      archive: { status: 'pending', dueDate: new Date('2026-01-07'), decisions: [] },
    },
    timeline: [],
  };

  const handleApprovalAction = (action: ApprovalAction, comments: string) => {
    console.log('Approval action:', action, 'Comments:', comments);
    // API call would go here
  };

  const firmMetrics = {
    totalProjects: 28,
    activeProjects: 12,
    totalRevenue: 2450000,
    profitMargin: 32,
    utilizationRate: 87,
    clientSatisfaction: 94,
  };

  const projectPortfolio = [
    {
      id: '1',
      client: 'ABC Corporation',
      type: 'Financial Audit',
      revenue: 125000,
      margin: 35,
      progress: 68,
      risk: 'low' as const,
      partner: 'Emily Davis',
      manager: 'Mike Chen',
      teamSize: 5,
    },
    {
      id: '2',
      client: 'XYZ Industries',
      type: 'SOC 2 Audit',
      revenue: 85000,
      margin: 28,
      progress: 45,
      risk: 'medium' as const,
      partner: 'Emily Davis',
      manager: 'Mike Chen',
      teamSize: 3,
    },
    {
      id: '3',
      client: 'Global Tech Inc',
      type: 'Financial Audit',
      revenue: 250000,
      margin: 40,
      progress: 25,
      risk: 'high' as const,
      partner: 'John Parker',
      manager: 'Sarah Wilson',
      teamSize: 8,
    },
  ];

  const riskAssessments = [
    {
      id: '1',
      project: 'Global Tech Inc - Financial Audit',
      riskLevel: 'high' as const,
      factors: ['Complex transactions', 'First-year client', 'Tight deadline'],
      mitigation: 'Assigned senior team, additional partner oversight',
    },
    {
      id: '2',
      project: 'XYZ Industries - SOC 2',
      riskLevel: 'medium' as const,
      factors: ['New IT systems', 'Limited documentation'],
      mitigation: 'IT audit specialist assigned',
    },
  ];

  const teamUtilization = [
    { department: 'Financial Audit', utilization: 92, capacity: 85, variance: 7 },
    { department: 'IT Audit', utilization: 78, capacity: 80, variance: -2 },
    { department: 'Tax Services', utilization: 85, capacity: 80, variance: 5 },
    { department: 'Advisory', utilization: 68, capacity: 75, variance: -7 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Welcome, {currentUser?.name}
        </h1>
        <p className="text-gray-600">Executive Dashboard - Firm-Wide Overview</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-6 gap-4 mb-6">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <Building2 className="w-6 h-6 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{firmMetrics.activeProjects}</p>
          <p className="text-xs text-gray-600">Active Projects</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <DollarSign className="w-6 h-6 text-green-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">
            ${(firmMetrics.totalRevenue / 1000000).toFixed(1)}M
          </p>
          <p className="text-xs text-gray-600">Total Revenue</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-6 h-6 text-purple-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{firmMetrics.profitMargin}%</p>
          <p className="text-xs text-gray-600">Profit Margin</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-6 h-6 text-orange-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{firmMetrics.utilizationRate}%</p>
          <p className="text-xs text-gray-600">Utilization</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-6 h-6 text-teal-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{firmMetrics.clientSatisfaction}%</p>
          <p className="text-xs text-gray-600">Client Sat.</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <Shield className="w-6 h-6 text-red-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {riskAssessments.filter(r => r.riskLevel === 'high').length}
          </p>
          <p className="text-xs text-gray-600">High Risk</p>
        </div>
      </div>

      {/* View Tabs */}
      <div className="bg-white rounded-lg shadow-sm mb-6">
        <div className="border-b border-gray-200">
          <div className="flex">
            {[
              { id: 'overview' as const, label: 'Portfolio Overview', icon: BarChart3 },
              { id: 'approvals' as const, label: 'Approval Requests', icon: FileCheck },
              { id: 'profitability' as const, label: 'Profitability', icon: DollarSign },
              { id: 'risk' as const, label: 'Risk Assessment', icon: Shield },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveView(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 border-b-2 transition-colors ${
                    activeView === tab.id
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
          {/* Approval Requests Tab */}
          {activeView === 'approvals' && (
            <div className="space-y-6">
              <ApprovalStatusBoard
                projectApproval={mockProjectApproval}
                projectName="ABC Corp - Q4 2025 Financial Audit"
                projectDate="Q4 2025"
              />
              
              <ApprovalWorkflowPanel
                stage="approval"
                projectId="PRJ-2025-001"
                projectName="ABC Corp - Q4 2025 Financial Audit"
                userRole="partner"
                onApprovalAction={handleApprovalAction}
              />
            </div>
          )}

          {/* Portfolio Overview */}
          {activeView === 'overview' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Portfolio</h3>
              {projectPortfolio.map((project) => (
                <div key={project.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-gray-900">{project.client}</h4>
                        <span className={`px-2 py-0.5 text-xs font-medium rounded ${
                          project.risk === 'high' ? 'bg-red-100 text-red-700' :
                          project.risk === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {project.risk} risk
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{project.type}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>Partner: {project.partner}</span>
                        <span>Manager: {project.manager}</span>
                        <span>Team: {project.teamSize}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">
                        ${(project.revenue / 1000).toFixed(0)}K
                      </p>
                      <p className="text-xs text-gray-600">{project.margin}% margin</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 rounded-full h-2"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Profitability View */}
          {activeView === 'profitability' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Department Utilization</h3>
              <div className="space-y-4">
                {teamUtilization.map((dept) => (
                  <div key={dept.department} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-900">{dept.department}</h4>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-gray-600">
                          Utilization: <span className="font-semibold">{dept.utilization}%</span>
                        </span>
                        <span className="text-gray-600">
                          Target: <span className="font-semibold">{dept.capacity}%</span>
                        </span>
                        <span className={`font-semibold ${
                          dept.variance > 0 ? 'text-red-600' : 'text-green-600'
                        }`}>
                          {dept.variance > 0 ? '+' : ''}{dept.variance}%
                        </span>
                      </div>
                    </div>
                    <div className="relative w-full bg-gray-200 rounded-full h-3">
                      {/* Capacity line */}
                      <div
                        className="absolute h-3 w-0.5 bg-blue-600"
                        style={{ left: `${dept.capacity}%` }}
                      />
                      {/* Utilization bar */}
                      <div
                        className={`rounded-full h-3 ${
                          dept.utilization > dept.capacity ? 'bg-red-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${dept.utilization}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Target className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-green-900 mb-1">Profitability Insights</h4>
                    <ul className="text-sm text-green-800 space-y-1">
                      <li>• Financial Audit team is over capacity - consider hiring or rebalancing</li>
                      <li>• Advisory team has capacity for 2-3 more projects</li>
                      <li>• Overall firm utilization is strong at {firmMetrics.utilizationRate}%</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Risk Assessment */}
          {activeView === 'risk' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">High-Risk Projects</h3>
              {riskAssessments.map((assessment) => (
                <div key={assessment.id} className="border-l-4 border-red-500 bg-red-50 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 mb-2">{assessment.project}</h4>
                      <div className="mb-3">
                        <p className="text-sm font-medium text-gray-700 mb-1">Risk Factors:</p>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {assessment.factors.map((factor, idx) => (
                            <li key={idx}>• {factor}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-white border border-red-200 rounded p-3">
                        <p className="text-sm font-medium text-gray-700 mb-1">Mitigation Strategy:</p>
                        <p className="text-sm text-gray-600">{assessment.mitigation}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 text-xs font-medium rounded ${
                      assessment.riskLevel === 'high' ? 'bg-red-100 text-red-700' :
                      assessment.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {assessment.riskLevel.toUpperCase()} RISK
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Executive Actions */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-6 text-white">
        <h3 className="text-lg font-semibold mb-4">Partner Actions</h3>
        <div className="grid grid-cols-5 gap-3">
          <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-sm font-medium">
            Final Approvals
          </button>
          <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-sm font-medium">
            Quality Review
          </button>
          <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-sm font-medium">
            Client Meetings
          </button>
          <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-sm font-medium">
            Firm Analytics
          </button>
          <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-sm font-medium">
            Administration
          </button>
        </div>
      </div>
    </div>
  );
};
