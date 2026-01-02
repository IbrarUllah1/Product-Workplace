import React, { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import {
  Target, AlertTriangle, DollarSign, Calendar, Award
} from 'lucide-react';
import { authService } from '../services/authService';
import type { JobInchargeDashboardData } from '../types/rbac';
import { useNavigate } from 'react-router-dom';

const JobInchargeDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState<JobInchargeDashboardData | null>(null);
  const [activeView, setActiveView] = useState<'projects' | 'quality' | 'budget' | 'risks'>('projects');

  useEffect(() => {
    const user = authService.getCurrentUser();
    if (!user) {
      navigate('/login');
      return;
    }
    setDashboardData(getMockJobInchargeData());
  }, [navigate]);

  if (!dashboardData) return <Layout title="Loading..."><div className="flex justify-center p-8"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div></Layout>;

  return (
    <Layout title="Job Incharge Dashboard">
      {/* Header */}
      <div className="mb-6 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Job Incharge Dashboard</h1>
        <p className="text-blue-100">{dashboardData.profile.name} • Supervising {dashboardData.supervisedProjects.length} Projects</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-5 rounded-lg shadow-sm border-2 border-blue-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <Target className="text-blue-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">{dashboardData.supervisedProjects.length}</div>
              <div className="text-sm text-gray-600">Active Projects</div>
            </div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-lg shadow-sm border-2 border-green-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <Award className="text-green-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">{dashboardData.qualityMetrics.averageScore}%</div>
              <div className="text-sm text-gray-600">Quality Score</div>
            </div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-lg shadow-sm border-2 border-purple-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
              <DollarSign className="text-purple-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">${(dashboardData.budgetControl.totalBudget / 1000).toFixed(0)}K</div>
              <div className="text-sm text-gray-600">Total Budget</div>
            </div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-lg shadow-sm border-2 border-red-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
              <AlertTriangle className="text-red-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-600">{dashboardData.risks.filter(r => r.severity === 'high').length}</div>
              <div className="text-sm text-gray-600">High Risks</div>
            </div>
          </div>
        </div>
      </div>

      {/* View Navigation */}
      <div className="mb-6 flex gap-2">
        <button onClick={() => setActiveView('projects')} className={`px-6 py-3 rounded-lg font-semibold ${activeView === 'projects' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 border-2 border-gray-200'}`}>
          Projects
        </button>
        <button onClick={() => setActiveView('quality')} className={`px-6 py-3 rounded-lg font-semibold ${activeView === 'quality' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 border-2 border-gray-200'}`}>
          Quality Metrics
        </button>
        <button onClick={() => setActiveView('budget')} className={`px-6 py-3 rounded-lg font-semibold ${activeView === 'budget' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 border-2 border-gray-200'}`}>
          Budget Control
        </button>
        <button onClick={() => setActiveView('risks')} className={`px-6 py-3 rounded-lg font-semibold ${activeView === 'risks' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 border-2 border-gray-200'}`}>
          Risk Register ({dashboardData.risks.length})
        </button>
      </div>

      {/* Projects View */}
      {activeView === 'projects' && (
        <div className="space-y-4">
          {dashboardData.supervisedProjects.map((project) => (
            <div key={project.id} className={`bg-white rounded-lg shadow-sm border-2 p-6 ${
              project.status === 'at-risk' ? 'border-red-300 bg-red-50' :
              project.status === 'delayed' ? 'border-orange-300 bg-orange-50' :
              'border-gray-200'
            }`}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold">{project.name}</h3>
                  <p className="text-gray-600">{project.client}</p>
                  <p className="text-sm text-gray-500 mt-1">Job Incharge: {project.jobIncharge}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  project.status === 'on-track' ? 'bg-green-100 text-green-700' :
                  project.status === 'at-risk' ? 'bg-red-100 text-red-700' :
                  project.status === 'delayed' ? 'bg-orange-100 text-orange-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {project.status.toUpperCase().replace('-', ' ')}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-4 mb-4">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Progress</div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div className={`h-full ${project.completion > 75 ? 'bg-green-500' : project.completion > 50 ? 'bg-blue-500' : 'bg-yellow-500'}`} style={{ width: `${project.completion}%` }}></div>
                    </div>
                    <span className="text-sm font-semibold">{project.completion}%</span>
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Budget</div>
                  <div className="font-semibold">${(project.budget / 1000).toFixed(0)}K</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Utilized</div>
                  <div className={`font-semibold ${project.budgetUtilized > project.budget ? 'text-red-600' : 'text-green-600'}`}>
                    ${(project.budgetUtilized / 1000).toFixed(0)}K
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Team</div>
                  <div className="font-semibold">{project.team.length} members</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Quality</div>
                  <div className={`font-semibold ${project.qualityScore < 70 ? 'text-red-600' : project.qualityScore < 85 ? 'text-yellow-600' : 'text-green-600'}`}>
                    {project.qualityScore}%
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <Calendar className="text-gray-500" size={16} />
                <span className="text-sm text-gray-600">
                  Due: {new Date(project.deadline).toLocaleDateString()}
                </span>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 font-semibold">Review Project</button>
                <button className="flex-1 border-2 border-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-100 font-semibold">Update Status</button>
                {project.status === 'at-risk' && (
                  <button className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 font-semibold">Escalate</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quality Metrics View */}
      {activeView === 'quality' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Award className="text-green-600" size={24} />
              Quality Overview
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                <span className="font-semibold">Average Quality Score</span>
                <span className="text-3xl font-bold text-green-600">{dashboardData.qualityMetrics.averageScore}%</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <span className="font-semibold">Reviews Completed</span>
                <span className="text-3xl font-bold text-blue-600">{dashboardData.qualityMetrics.reviewsCompleted}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                <span className="font-semibold">Issues Identified</span>
                <span className="text-3xl font-bold text-purple-600">{dashboardData.qualityMetrics.issuesIdentified}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                <span className="font-semibold">Issues Resolved</span>
                <span className="text-3xl font-bold text-green-600">{dashboardData.qualityMetrics.issuesResolved}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold mb-4">Quality by Project</h2>
            <div className="space-y-3">
              {dashboardData.supervisedProjects.map((project) => (
                <div key={project.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">{project.name}</span>
                    <span className={`text-lg font-bold ${
                      project.qualityScore < 70 ? 'text-red-600' :
                      project.qualityScore < 85 ? 'text-yellow-600' : 'text-green-600'
                    }`}>
                      {project.qualityScore}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className={`h-full ${
                      project.qualityScore < 70 ? 'bg-red-500' :
                      project.qualityScore < 85 ? 'bg-yellow-500' : 'bg-green-500'
                    }`} style={{ width: `${project.qualityScore}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Budget Control View */}
      {activeView === 'budget' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-6 rounded-lg shadow-sm border-2 border-purple-200">
              <div className="text-sm text-gray-600 mb-2">Total Budget</div>
              <div className="text-3xl font-bold text-purple-600">${(dashboardData.budgetControl.totalBudget / 1000).toFixed(0)}K</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border-2 border-blue-200">
              <div className="text-sm text-gray-600 mb-2">Total Spent</div>
              <div className="text-3xl font-bold text-blue-600">${(dashboardData.budgetControl.totalSpent / 1000).toFixed(0)}K</div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border-2 border-green-200">
              <div className="text-sm text-gray-600 mb-2">Remaining</div>
              <div className="text-3xl font-bold text-green-600">${(dashboardData.budgetControl.totalRemaining / 1000).toFixed(0)}K</div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold mb-4">Budget by Project</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Project</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Budget</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Spent</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Remaining</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Utilization</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {dashboardData.supervisedProjects.map((project) => {
                    const utilization = (project.budgetUtilized / project.budget) * 100;
                    const remaining = project.budget - project.budgetUtilized;
                    return (
                      <tr key={project.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm font-medium">{project.name}</td>
                        <td className="px-4 py-3 text-sm text-right">${project.budget.toLocaleString()}</td>
                        <td className="px-4 py-3 text-sm text-right">${project.budgetUtilized.toLocaleString()}</td>
                        <td className="px-4 py-3 text-sm text-right">${remaining.toLocaleString()}</td>
                        <td className="px-4 py-3 text-sm text-right">
                          <span className={`font-semibold ${
                            utilization > 100 ? 'text-red-600' :
                            utilization > 90 ? 'text-orange-600' :
                            utilization > 75 ? 'text-yellow-600' : 'text-green-600'
                          }`}>
                            {utilization.toFixed(0)}%
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            utilization > 100 ? 'bg-red-100 text-red-700' :
                            utilization > 90 ? 'bg-orange-100 text-orange-700' :
                            utilization > 75 ? 'bg-yellow-100 text-yellow-700' :
                            'bg-green-100 text-green-700'
                          }`}>
                            {utilization > 100 ? 'OVER' : utilization > 90 ? 'WARNING' : 'GOOD'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Risks View */}
      {activeView === 'risks' && (
        <div className="space-y-4">
          {dashboardData.risks.map((risk) => (
            <div key={risk.id} className={`bg-white rounded-lg shadow-sm border-2 p-5 ${
              risk.severity === 'high' ? 'border-red-300 bg-red-50' :
              risk.severity === 'medium' ? 'border-orange-300 bg-orange-50' :
              'border-yellow-300 bg-yellow-50'
            }`}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold">{risk.description}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      risk.severity === 'high' ? 'bg-red-100 text-red-700' :
                      risk.severity === 'medium' ? 'bg-orange-100 text-orange-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {risk.severity.toUpperCase()}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      risk.status === 'open' ? 'bg-blue-100 text-blue-700' :
                      risk.status === 'mitigating' ? 'bg-purple-100 text-purple-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {risk.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-2">Project: {risk.project}</p>
                  <p className="text-sm text-gray-600">Impact: {risk.impact}</p>
                  {risk.mitigation && (
                    <div className="mt-2 p-3 bg-white rounded border border-gray-200">
                      <p className="text-sm font-semibold text-gray-700">Mitigation:</p>
                      <p className="text-sm text-gray-600">{risk.mitigation}</p>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 font-semibold">Update Status</button>
                <button className="flex-1 border-2 border-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-100 font-semibold">Add Mitigation</button>
                {risk.severity === 'high' && risk.status === 'open' && (
                  <button className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 font-semibold">Escalate Now</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
};

const getMockJobInchargeData = (): JobInchargeDashboardData => {
  const user = authService.getCurrentUser();
  if (!user) throw new Error('No user');

  return {
    profile: user,
    supervisedProjects: [
      {
        id: 'jp1',
        name: 'ABC Corp Q4 2025 Audit',
        client: 'ABC Corporation',
        jobIncharge: user.name,
        status: 'on-track',
        phase: 'Fieldwork',
        completion: 75,
        overallProgress: 75,
        budget: 150000,
        budgetUtilized: 112000,
        budgetHealth: 'good',
        team: ['John Davis', 'Emily Chen', 'Sarah Johnson'],
        teamSize: 3,
        nextMilestone: 'Final Review',
        deadline: new Date('2025-12-31'),
        dueDate: new Date('2025-12-31'),
        qualityScore: 92,
      },
      {
        id: 'jp2',
        name: 'XYZ Ltd Annual Audit',
        client: 'XYZ Limited',
        jobIncharge: user.name,
        status: 'at-risk',
        phase: 'Testing',
        completion: 45,
        overallProgress: 45,
        budget: 200000,
        budgetUtilized: 105000,
        budgetHealth: 'warning',
        team: ['David Kim', 'Michael Rodriguez'],
        teamSize: 2,
        nextMilestone: 'Interim Report',
        deadline: new Date('2026-01-15'),
        dueDate: new Date('2026-01-15'),
        qualityScore: 78,
      },
      {
        id: 'jp3',
        name: 'TechStart Inc Review',
        client: 'TechStart Inc',
        jobIncharge: user.name,
        status: 'delayed',
        phase: 'Reporting',
        completion: 62,
        overallProgress: 62,
        budget: 80000,
        budgetUtilized: 76000,
        budgetHealth: 'critical',
        team: ['John Davis', 'David Kim'],
        teamSize: 2,
        nextMilestone: 'Client Review',
        deadline: new Date('2025-12-28'),
        dueDate: new Date('2025-12-28'),
        qualityScore: 85,
      },
      {
        id: 'jp4',
        name: 'GlobalTech Compliance',
        client: 'GlobalTech Solutions',
        jobIncharge: user.name,
        status: 'on-track',
        phase: 'Wrap-up',
        completion: 88,
        overallProgress: 88,
        budget: 120000,
        budgetUtilized: 98000,
        budgetHealth: 'good',
        team: ['Emily Chen', 'Sarah Johnson', 'Michael Rodriguez'],
        teamSize: 3,
        nextMilestone: 'Final Sign-off',
        deadline: new Date('2025-12-30'),
        dueDate: new Date('2025-12-30'),
        qualityScore: 94,
      },
    ],
    qualityMetrics: {
      averageScore: 87,
      reviewsCompleted: 24,
      issuesIdentified: 18,
      issuesResolved: 15,
      complianceRate: 96,
    },
    budgetControl: {
      totalBudget: 550000,
      totalSpent: 391000,
      totalRemaining: 159000,
      utilizationRate: 71,
    },
    teamWorkload: [
      { member: 'John Davis', currentLoad: 85, capacity: 100, projects: ['ABC Corp Q4', 'TechStart Inc'], status: 'optimal' },
      { member: 'Emily Chen', currentLoad: 95, capacity: 100, projects: ['ABC Corp Q4', 'GlobalTech'], status: 'optimal' },
      { member: 'Sarah Johnson', currentLoad: 72, capacity: 100, projects: ['ABC Corp Q4', 'GlobalTech'], status: 'optimal' },
      { member: 'David Kim', currentLoad: 88, capacity: 100, projects: ['XYZ Ltd', 'TechStart Inc'], status: 'optimal' },
      { member: 'Michael Rodriguez', currentLoad: 78, capacity: 100, projects: ['XYZ Ltd', 'GlobalTech'], status: 'optimal' },
    ],
    milestones: [
      { id: 'm1', project: 'ABC Corp Q4', milestone: 'Final Review', name: 'Final Review', dueDate: new Date('2025-12-28'), status: 'in-progress', progress: 80, dependencies: [] },
      { id: 'm2', project: 'XYZ Ltd Annual', milestone: 'Testing Phase', name: 'Testing Phase', dueDate: new Date('2026-01-05'), status: 'delayed', progress: 40, dependencies: [] },
      { id: 'm3', project: 'TechStart Inc', milestone: 'Report Draft', name: 'Report Draft', dueDate: new Date('2025-12-26'), status: 'delayed', progress: 55, dependencies: [] },
    ],
    risks: [
      {
        id: 'r1',
        project: 'XYZ Ltd Annual Audit',
        description: 'Client data delivery delayed by 2 weeks',
        severity: 'high',
        impact: 'Project timeline at risk, may miss deadline',
        status: 'open',
        probability: 'likely',
        identifiedDate: new Date('2025-12-20'),
      },
      {
        id: 'r2',
        project: 'TechStart Inc Review',
        description: 'Key team member unavailable next week',
        severity: 'medium',
        impact: 'Resource allocation needs adjustment',
        status: 'mitigating',
        probability: 'possible',
        mitigation: 'Reallocating work to David Kim',
        identifiedDate: new Date('2025-12-22'),
      },
      {
        id: 'r3',
        project: 'ABC Corp Q4 Audit',
        description: 'Complex transaction requiring additional review',
        severity: 'medium',
        impact: 'May require additional hours',
        status: 'mitigating',
        probability: 'possible',
        mitigation: 'Partner review scheduled for Dec 26',
        identifiedDate: new Date('2025-12-23'),
      },
      {
        id: 'r4',
        project: 'XYZ Ltd Annual Audit',
        description: 'Budget overrun on testing phase',
        severity: 'high',
        impact: 'Project budget exceeded by 5%',
        status: 'open',
        probability: 'likely',
        identifiedDate: new Date('2025-12-21'),
      },
    ],
  };
};

export default JobInchargeDashboard;
