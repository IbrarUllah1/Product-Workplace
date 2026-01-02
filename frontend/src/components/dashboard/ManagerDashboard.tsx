import React, { useState } from 'react';
import { Users, TrendingUp, Clock, CheckCircle, AlertTriangle, User, FileCheck, UserPlus } from 'lucide-react';
import { useRole } from '../../contexts/RoleContext';
import ApprovalStatusBoard from '../approval/ApprovalStatusBoard';
import NewMemberRequestForm from '../accountAccess/NewMemberRequestForm';
import { ProjectApproval } from '../../types/approval';
import { NewMemberRequest } from '../../types/accountAccess';

export const ManagerDashboard: React.FC = () => {
  const { currentUser } = useRole();
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'add-member'>('overview');

  const handleNewMemberRequest = (request: Omit<NewMemberRequest, 'id' | 'requestedAt' | 'status'>) => {
    console.log('New member request:', request);
    // API call would go here
    alert('Request submitted successfully! Partner will be notified for approval.');
  };

  // Mock approval data for manager view
  const mockProjectApproval: ProjectApproval = {
    projectId: 'PRJ-2025-002',
    currentStage: 'execution',
    status: 'in-progress',
    progress: 65,
    stages: {
      draft: { status: 'completed', completedDate: new Date('2025-12-10'), decisions: [] },
      planning: { status: 'completed', completedDate: new Date('2025-12-12'), decisions: [] },
      execution: { status: 'in-progress', dueDate: new Date('2025-12-28'), decisions: [] },
      review: { status: 'pending', dueDate: new Date('2025-12-30'), decisions: [] },
      approval: { status: 'pending', decisions: [] },
      delivery: { status: 'pending', decisions: [] },
      archive: { status: 'pending', decisions: [] },
    },
    timeline: [],
  };

  const teamMembers = [
    {
      id: '1',
      name: 'Sarah Johnson',
      role: 'Senior Auditor',
      avatar: 'SJ',
      activeTasks: 3,
      completedTasks: 12,
      hoursToday: 6.5,
      workload: 85,
      status: 'active' as const,
    },
    {
      id: '2',
      name: 'James Wilson',
      role: 'Auditor',
      avatar: 'JW',
      activeTasks: 2,
      completedTasks: 8,
      hoursToday: 5,
      workload: 65,
      status: 'active' as const,
    },
    {
      id: '3',
      name: 'Emily Davis',
      role: 'Junior Auditor',
      avatar: 'ED',
      activeTasks: 4,
      completedTasks: 5,
      hoursToday: 4,
      workload: 120,
      status: 'overloaded' as const,
    },
  ];

  const pendingReviews = [
    {
      id: '1',
      title: 'Cash Testing Workpapers',
      submittedBy: 'Sarah Johnson',
      submittedAt: new Date('2025-12-23T11:00:00'),
      priority: 'high' as const,
    },
    {
      id: '2',
      title: 'Inventory Observation Notes',
      submittedBy: 'James Wilson',
      submittedAt: new Date('2025-12-23T09:30:00'),
      priority: 'medium' as const,
    },
  ];

  const projectOverview = [
    { project: 'ABC Corp Q4 2025', progress: 68, onTrack: true, teamSize: 3 },
    { project: 'XYZ Industries Q4 2025', progress: 45, onTrack: true, teamSize: 2 },
    { project: 'DEF Company Q3 2025', progress: 92, onTrack: false, teamSize: 2 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Welcome, {currentUser?.name}
        </h1>
        <p className="text-gray-600">Team Management Dashboard</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">{teamMembers.length}</span>
          </div>
          <p className="text-sm text-gray-600">Team Members</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <AlertTriangle className="w-8 h-8 text-orange-600" />
            <span className="text-2xl font-bold text-gray-900">{pendingReviews.length}</span>
          </div>
          <p className="text-sm text-gray-600">Pending Reviews</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-green-600" />
            <span className="text-2xl font-bold text-gray-900">{projectOverview.length}</span>
          </div>
          <p className="text-sm text-gray-600">Active Projects</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-8 h-8 text-purple-600" />
            <span className="text-2xl font-bold text-gray-900">
              {teamMembers.reduce((sum, m) => sum + m.completedTasks, 0)}
            </span>
          </div>
          <p className="text-sm text-gray-600">Tasks Completed</p>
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
              Team Overview
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`flex items-center gap-2 px-6 py-3 border-b-2 transition-colors ${
                activeTab === 'projects'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <FileCheck className="w-4 h-4" />
              Project Status
            </button>
            <button
              onClick={() => setActiveTab('add-member')}
              className={`flex items-center gap-2 px-6 py-3 border-b-2 transition-colors ${
                activeTab === 'add-member'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              Add New Member
            </button>
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'add-member' && (
            <NewMemberRequestForm
              managerId={currentUser?.id || 'MGR-001'}
              managerName={currentUser?.name || 'Manager'}
              onSubmit={handleNewMemberRequest}
            />
          )}

          {activeTab === 'projects' && (
            <div className="space-y-6">
              <ApprovalStatusBoard
                projectApproval={mockProjectApproval}
                projectName="XYZ Industries - Q4 2025 Compliance Audit"
                projectDate="Q4 2025"
              />
            </div>
          )}

          {activeTab === 'overview' && (
            <>
              {/* Team Workload Section */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Team Workload & Performance</h2>
                <div className="space-y-4">{teamMembers.map((member) => (
            <div key={member.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-medium">
                    {member.avatar}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{member.name}</h3>
                    <p className="text-sm text-gray-600">{member.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {member.status === 'overloaded' && (
                    <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded">
                      ⚠️ Overloaded
                    </span>
                  )}
                  <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors">
                    Assign Task
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 mb-3">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">{member.activeTasks}</p>
                  <p className="text-xs text-gray-600">Active Tasks</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">{member.completedTasks}</p>
                  <p className="text-xs text-gray-600">Completed</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">{member.hoursToday}h</p>
                  <p className="text-xs text-gray-600">Today</p>
                </div>
                <div className="text-center">
                  <p className={`text-2xl font-bold ${
                    member.workload > 100 ? 'text-red-600' :
                    member.workload > 80 ? 'text-yellow-600' :
                    'text-green-600'
                  }`}>
                    {member.workload}%
                  </p>
                  <p className="text-xs text-gray-600">Capacity</p>
                </div>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`rounded-full h-2 ${
                    member.workload > 100 ? 'bg-red-600' :
                    member.workload > 80 ? 'bg-yellow-500' :
                    'bg-green-600'
                  }`}
                  style={{ width: `${Math.min(member.workload, 100)}%` }}
                />
              </div>
            </div>
          ))}
                </div>
              </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Pending Reviews */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Pending Reviews</h2>
          </div>
          <div className="p-6 space-y-3">
            {pendingReviews.map((review) => (
              <div key={review.id} className="border border-gray-200 rounded-lg p-4 hover:border-purple-300 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 mb-1">{review.title}</h3>
                    <p className="text-sm text-gray-600">
                      Submitted by {review.submittedBy}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {review.submittedAt.toLocaleDateString()} at{' '}
                      {review.submittedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded ${
                    review.priority === 'high' ? 'bg-red-100 text-red-700' :
                    review.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {review.priority}
                  </span>
                </div>
                <div className="flex gap-2 mt-3">
                  <button className="flex-1 px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors">
                    Approve
                  </button>
                  <button className="flex-1 px-3 py-1 bg-yellow-600 text-white rounded text-sm hover:bg-yellow-700 transition-colors">
                    Request Changes
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Overview */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Project Overview</h2>
          </div>
          <div className="p-6 space-y-4">
            {projectOverview.map((project, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">{project.project}</h3>
                  {!project.onTrack && (
                    <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded">
                      ⚠️ Delayed
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                  <span>{project.progress}% complete</span>
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {project.teamSize} members
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`rounded-full h-2 ${
                      project.onTrack ? 'bg-green-600' : 'bg-red-600'
                    }`}
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
            </>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 mb-3">Manager Quick Actions</h3>
        <div className="grid grid-cols-4 gap-3">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
            Assign Task
          </button>
          <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm">
            Review Work
          </button>
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
            Message Client
          </button>
          <button className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm">
            View Team Board
          </button>
        </div>
      </div>
    </div>
  );
};
