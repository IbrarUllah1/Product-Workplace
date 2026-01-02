import React, { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import {
  Users, CheckCircle, Clock, TrendingUp, AlertCircle, DollarSign,
  Target, Award, BarChart3, FileText, Calendar, ChevronRight
} from 'lucide-react';
import { authService } from '../services/authService';
import type { ManagerDashboardData } from '../types/rbac';
import { useNavigate } from 'react-router-dom';

const ManagerDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState<ManagerDashboardData | null>(null);
  const [activeTab, setActiveTab] = useState<'team' | 'projects' | 'approvals'>('team');

  useEffect(() => {
    const user = authService.getCurrentUser();
    if (!user) {
      navigate('/login');
      return;
    }

    setDashboardData(getMockManagerData(user.employeeId, user.name));
  }, [navigate]);

  if (!dashboardData) {
    return (
      <Layout title="Manager Dashboard">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  const getUtilizationColor = (utilization: number) => {
    if (utilization < 60) return 'text-purple-600 bg-purple-100';
    if (utilization <= 85) return 'text-green-600 bg-green-100';
    if (utilization <= 95) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getProjectStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'active': return 'bg-blue-100 text-blue-700';
      case 'review': return 'bg-purple-100 text-purple-700';
      case 'planning': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <Layout title="Manager Dashboard">
      {/* Header */}
      <div className="mb-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Manager Dashboard</h1>
        <p className="text-purple-100">
          {dashboardData.profile.name} • {dashboardData.profile.employeeId}
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-5 rounded-lg shadow-sm border-2 border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <Users className="text-blue-600" size={24} />
            <span className="text-2xl font-bold text-blue-600">{dashboardData.teamMembers.length}</span>
          </div>
          <div className="text-sm text-gray-600">Team Members</div>
          <div className="text-xs text-gray-500 mt-1">
            Avg Utilization: {dashboardData.teamPerformance.averageUtilization}%
          </div>
        </div>

        <div className="bg-white p-5 rounded-lg shadow-sm border-2 border-green-200">
          <div className="flex items-center justify-between mb-2">
            <Target className="text-green-600" size={24} />
            <span className="text-2xl font-bold text-green-600">{dashboardData.projectOverview.length}</span>
          </div>
          <div className="text-sm text-gray-600">Active Projects</div>
          <div className="text-xs text-gray-500 mt-1">
            {dashboardData.projectOverview.filter(p => p.status === 'active').length} in progress
          </div>
        </div>

        <div className="bg-white p-5 rounded-lg shadow-sm border-2 border-orange-200">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="text-orange-600" size={24} />
            <span className="text-2xl font-bold text-orange-600">{dashboardData.pendingApprovals.length}</span>
          </div>
          <div className="text-sm text-gray-600">Pending Approvals</div>
          <div className="text-xs text-gray-500 mt-1">
            {dashboardData.pendingApprovals.filter(a => a.priority === 'high').length} high priority
          </div>
        </div>

        <div className="bg-white p-5 rounded-lg shadow-sm border-2 border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <Award className="text-purple-600" size={24} />
            <span className="text-2xl font-bold text-purple-600">{dashboardData.teamPerformance.qualityScore}%</span>
          </div>
          <div className="text-sm text-gray-600">Quality Score</div>
          <div className="text-xs text-gray-500 mt-1">
            {dashboardData.teamPerformance.tasksCompleted} tasks completed
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
        <div className="flex border-b border-gray-200">
          {[
            { id: 'team', label: 'Team Overview', icon: Users },
            { id: 'projects', label: 'Projects', icon: Target },
            { id: 'approvals', label: 'Approvals', icon: CheckCircle, badge: dashboardData.pendingApprovals.length },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 px-6 py-4 font-semibold text-sm flex items-center justify-center gap-2 ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <Icon size={18} />
                {tab.label}
                {tab.badge && tab.badge > 0 && (
                  <span className="px-2 py-0.5 bg-red-600 text-white rounded-full text-xs">{tab.badge}</span>
                )}
              </button>
            );
          })}
        </div>

        <div className="p-6">
          {activeTab === 'team' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Team Performance</h3>
                <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-semibold">
                  Assign Tasks
                </button>
              </div>

              {/* Team Members Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {dashboardData.teamMembers.map((member) => (
                  <div key={member.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-bold text-lg">{member.name}</h4>
                        <p className="text-sm text-gray-600">{member.role}</p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        member.availability === 'available' ? 'bg-green-100 text-green-700' :
                        member.availability === 'busy' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {member.availability.toUpperCase()}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-gray-600">Utilization</span>
                          <span className={`font-semibold px-2 py-0.5 rounded ${getUtilizationColor(member.utilization)}`}>
                            {member.utilization}%
                          </span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${
                              member.utilization < 60 ? 'bg-purple-500' :
                              member.utilization <= 85 ? 'bg-green-500' :
                              member.utilization <= 95 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${member.utilization}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center text-sm">
                        <div>
                          <div className="font-bold text-blue-600">{member.activeTasks}</div>
                          <div className="text-xs text-gray-600">Active</div>
                        </div>
                        <div>
                          <div className="font-bold text-green-600">{member.completedTasks}</div>
                          <div className="text-xs text-gray-600">Done</div>
                        </div>
                        <div>
                          <div className="font-bold text-purple-600">{member.performance}%</div>
                          <div className="text-xs text-gray-600">Score</div>
                        </div>
                      </div>
                    </div>

                    <button className="w-full mt-3 px-3 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 font-semibold text-sm">
                      View Details
                    </button>
                  </div>
                ))}
              </div>

              {/* Resource Allocation */}
              <div className="mt-6">
                <h4 className="font-bold text-lg mb-3">Resource Allocation</h4>
                <div className="space-y-3">
                  {dashboardData.resourceAllocation.map((resource, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">{resource.project}</span>
                        <span className="text-sm text-gray-600">{resource.teamMembers} members</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <span>Used: {resource.usedHours}h</span>
                        <span>Remaining: {resource.remainingHours}h</span>
                        <span className={`ml-auto font-semibold ${
                          resource.remainingHours < 10 ? 'text-red-600' : 'text-green-600'
                        }`}>
                          {Math.round((resource.usedHours / resource.allocatedHours) * 100)}%
                        </span>
                      </div>
                      <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500"
                          style={{ width: `${(resource.usedHours / resource.allocatedHours) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Project Overview</h3>
                <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-semibold">
                  New Project
                </button>
              </div>

              {dashboardData.projectOverview.map((project) => (
                <div
                  key={project.id}
                  className={`border-2 rounded-lg p-5 ${
                    project.riskLevel === 'high' ? 'border-red-300 bg-red-50' :
                    project.riskLevel === 'medium' ? 'border-yellow-300 bg-yellow-50' :
                    'border-green-300 bg-green-50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-bold text-lg">{project.name}</h4>
                      <p className="text-sm text-gray-600">{project.client}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded text-xs font-semibold ${getProjectStatusColor(project.status)}`}>
                        {project.status.toUpperCase()}
                      </span>
                      <span className={`px-3 py-1 rounded text-xs font-semibold ${
                        project.riskLevel === 'high' ? 'bg-red-600 text-white' :
                        project.riskLevel === 'medium' ? 'bg-yellow-600 text-white' :
                        'bg-green-600 text-white'
                      }`}>
                        {project.riskLevel.toUpperCase()} RISK
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-4 mb-3">
                    <div>
                      <div className="text-xs text-gray-600 mb-1">Progress</div>
                      <div className="font-bold text-blue-600">{project.progress}%</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-600 mb-1">Budget</div>
                      <div className="font-bold">${(project.budget / 1000).toFixed(0)}K</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-600 mb-1">Spent</div>
                      <div className={`font-bold ${project.spent > project.budget ? 'text-red-600' : 'text-green-600'}`}>
                        ${(project.spent / 1000).toFixed(0)}K
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-600 mb-1">Due Date</div>
                      <div className="font-bold text-sm">
                        {new Date(project.dueDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500"
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      Team: {project.team.join(', ')}
                    </div>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-semibold text-sm flex items-center gap-2">
                      Manage <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              ))}

              {/* Budget Summary */}
              <div className="mt-6 bg-white border border-gray-200 rounded-lg p-5">
                <h4 className="font-bold text-lg mb-4">Budget Summary</h4>
                <div className="space-y-3">
                  {dashboardData.budgetTracking.map((budget, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <span className="font-medium">{budget.project}</span>
                      <div className="flex items-center gap-4 text-sm">
                        <span>Budget: ${(budget.budgeted / 1000).toFixed(0)}K</span>
                        <span>Actual: ${(budget.actual / 1000).toFixed(0)}K</span>
                        <span className={`font-bold ${
                          budget.variance < 0 ? 'text-red-600' : 'text-green-600'
                        }`}>
                          {budget.variance > 0 ? '+' : ''}{budget.variancePercentage}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'approvals' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Pending Approvals ({dashboardData.pendingApprovals.length})</h3>
                <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 font-semibold">
                  Approve All
                </button>
              </div>

              {dashboardData.pendingApprovals.map((approval) => (
                <div
                  key={approval.id}
                  className={`border-2 rounded-lg p-4 ${
                    approval.priority === 'high' ? 'border-orange-300 bg-orange-50' : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-bold">{approval.type.replace('-', ' ').toUpperCase()}</h4>
                        {approval.priority === 'high' && (
                          <span className="px-2 py-0.5 bg-orange-600 text-white rounded text-xs font-semibold">
                            HIGH PRIORITY
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{approval.description}</p>
                      <div className="text-xs text-gray-600">
                        Requested by {approval.requestedBy} •{' '}
                        {new Date(approval.requestedAt).toLocaleDateString()}
                      </div>
                    </div>
                    {approval.amount && (
                      <div className="text-right">
                        <div className="text-xs text-gray-600">Amount</div>
                        <div className="text-lg font-bold text-green-600">
                          ${approval.amount.toFixed(2)}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 font-semibold">
                      ✓ Approve
                    </button>
                    <button className="flex-1 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 font-semibold">
                      ✗ Reject
                    </button>
                    <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 font-semibold">
                      Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

const getMockManagerData = (employeeId: string, name: string): ManagerDashboardData => {
  const user = authService.getCurrentUser();
  if (!user) throw new Error('No authenticated user');

  return {
    profile: user,
    teamMembers: [
      { id: 'tm-1', name: 'Alice Johnson', role: 'Senior Auditor', utilization: 87, activeTasks: 5, completedTasks: 23, performance: 92, availability: 'available' },
      { id: 'tm-2', name: 'Bob Smith', role: 'Junior Auditor', utilization: 65, activeTasks: 3, completedTasks: 18, performance: 85, availability: 'available' },
      { id: 'tm-3', name: 'Carol White', role: 'Audit Associate', utilization: 95, activeTasks: 7, completedTasks: 31, performance: 88, availability: 'busy' },
      { id: 'tm-4', name: 'David Brown', role: 'Junior Auditor', utilization: 45, activeTasks: 2, completedTasks: 12, performance: 78, availability: 'available' },
    ],
    projectOverview: [
      { id: 'proj-1', name: 'ABC Corp Q4 Audit', client: 'ABC Corporation', status: 'active', progress: 75, budget: 50000, spent: 42000, team: ['Alice', 'Bob'], dueDate: new Date('2025-12-31'), riskLevel: 'low' },
      { id: 'proj-2', name: 'XYZ Ltd Annual Review', client: 'XYZ Limited', status: 'active', progress: 45, budget: 75000, spent: 38000, team: ['Carol', 'David'], dueDate: new Date('2026-01-15'), riskLevel: 'medium' },
      { id: 'proj-3', name: 'TechStart Compliance', client: 'TechStart Inc', status: 'review', progress: 92, budget: 35000, spent: 36500, team: ['Alice'], dueDate: new Date('2025-12-28'), riskLevel: 'high' },
    ],
    pendingApprovals: [
      { id: 'app-1', type: 'timesheet', requestedBy: 'Alice Johnson', requestedAt: new Date('2025-12-23'), description: 'Weekly timesheet approval - 42 hours', priority: 'normal' },
      { id: 'app-2', type: 'expense', requestedBy: 'Carol White', requestedAt: new Date('2025-12-22'), description: 'Client meeting expenses', amount: 245.50, priority: 'high' },
      { id: 'app-3', type: 'leave', requestedBy: 'Bob Smith', requestedAt: new Date('2025-12-21'), description: 'Annual leave request: Jan 5-10, 2026', priority: 'normal' },
    ],
    teamPerformance: { averageUtilization: 73, tasksCompleted: 84, onTimeDelivery: 91, qualityScore: 88, clientSatisfaction: 4.5 },
    resourceAllocation: [
      { project: 'ABC Corp Q4 Audit', allocatedHours: 200, usedHours: 150, remainingHours: 50, teamMembers: 2 },
      { project: 'XYZ Ltd Annual Review', allocatedHours: 300, usedHours: 135, remainingHours: 165, teamMembers: 2 },
      { project: 'TechStart Compliance', allocatedHours: 150, usedHours: 142, remainingHours: 8, teamMembers: 1 },
    ],
    budgetTracking: [
      { project: 'ABC Corp Q4 Audit', budgeted: 50000, actual: 42000, variance: 8000, variancePercentage: 16 },
      { project: 'XYZ Ltd Annual Review', budgeted: 75000, actual: 38000, variance: 37000, variancePercentage: 49 },
      { project: 'TechStart Compliance', budgeted: 35000, actual: 36500, variance: -1500, variancePercentage: -4 },
    ],
  };
};

export default ManagerDashboard;
