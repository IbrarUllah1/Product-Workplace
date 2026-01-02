import React, { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import {
  CheckCircle, Clock, Calendar, FileText, AlertCircle,
  TrendingUp, Users, Target, Play, Pause, AlertTriangle,
  Download, Upload, MessageCircle, Bell
} from 'lucide-react';
import { authService } from '../services/authService';
import type { TeamMemberDashboardData, AssignedTask, TimeEntry } from '../types/rbac';
import { useNavigate } from 'react-router-dom';

const TeamMemberDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState<TeamMemberDashboardData | null>(null);
  const [activeTimer, setActiveTimer] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<'all' | 'in-progress' | 'not-started'>('all');

  useEffect(() => {
    const user = authService.getCurrentUser();
    if (!user) {
      navigate('/login');
      return;
    }

    // Load mock data for the logged-in user
    setDashboardData(getMockTeamMemberData(user.employeeId, user.name));
  }, [navigate]);

  if (!dashboardData) {
    return (
      <Layout title="Team Member Dashboard">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your workspace...</p>
          </div>
        </div>
      </Layout>
    );
  }

  const filteredTasks = dashboardData.assignedTasks.filter((task) => {
    if (filterStatus === 'all') return true;
    return task.status === filterStatus;
  });

  const taskStats = {
    total: dashboardData.assignedTasks.length,
    notStarted: dashboardData.assignedTasks.filter((t) => t.status === 'not-started').length,
    inProgress: dashboardData.assignedTasks.filter((t) => t.status === 'in-progress').length,
    review: dashboardData.assignedTasks.filter((t) => t.status === 'review').length,
    completed: dashboardData.assignedTasks.filter((t) => t.status === 'completed').length,
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-700 border-red-300';
      case 'high': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'low': return 'bg-green-100 text-green-700 border-green-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'in-progress': return 'bg-blue-100 text-blue-700';
      case 'review': return 'bg-purple-100 text-purple-700';
      case 'not-started': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const toggleTimer = (taskId: string) => {
    setActiveTimer(activeTimer === taskId ? null : taskId);
  };

  const formatDate = (date: Date) => {
    const d = new Date(date);
    const today = new Date();
    const diffDays = Math.ceil((d.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`;
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    return `Due in ${diffDays} days`;
  };

  return (
    <Layout title="My Workspace">
      {/* Header Section */}
      <div className="mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {dashboardData.profile.name}! 👋
            </h1>
            <p className="text-blue-100">
              {dashboardData.profile.employeeId} • {dashboardData.profile.department || 'Audit Team'}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 font-semibold">
              <Bell size={20} />
              {dashboardData.notifications.filter((n) => !n.read).length} New
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-blue-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <Target className="text-blue-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">{taskStats.total}</div>
              <div className="text-sm text-gray-600">Total Tasks</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-yellow-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
              <Clock className="text-yellow-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-600">{taskStats.notStarted}</div>
              <div className="text-sm text-gray-600">Not Started</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-blue-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <Play className="text-blue-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">{taskStats.inProgress}</div>
              <div className="text-sm text-gray-600">In Progress</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-purple-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
              <AlertCircle className="text-purple-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">{taskStats.review}</div>
              <div className="text-sm text-gray-600">In Review</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border-2 border-green-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="text-green-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">{taskStats.completed}</div>
              <div className="text-sm text-gray-600">Completed</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT: Assigned Tasks (2 columns) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Task Filters */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">My Tasks ({filteredTasks.length})</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`px-3 py-1 rounded text-sm font-semibold ${
                    filterStatus === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilterStatus('in-progress')}
                  className={`px-3 py-1 rounded text-sm font-semibold ${
                    filterStatus === 'in-progress' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  Active
                </button>
                <button
                  onClick={() => setFilterStatus('not-started')}
                  className={`px-3 py-1 rounded text-sm font-semibold ${
                    filterStatus === 'not-started' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  Todo
                </button>
              </div>
            </div>
          </div>

          {/* Task Cards */}
          <div className="space-y-4">
            {filteredTasks.map((task) => (
              <div
                key={task.id}
                className={`bg-white rounded-lg shadow-sm border-2 p-5 hover:shadow-md transition-shadow ${getPriorityColor(task.priority)}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold">{task.title}</h3>
                      <span className={`px-2 py-0.5 rounded text-xs font-semibold ${getStatusColor(task.status)}`}>
                        {task.status.replace('-', ' ').toUpperCase()}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${getPriorityColor(task.priority)}`}>
                        {task.priority.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{task.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Users size={14} />
                        {task.project}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {formatDate(task.dueDate)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {task.estimatedHours}h est.
                      </span>
                    </div>
                  </div>
                </div>

                {task.instructions && (
                  <div className="mb-3 p-3 bg-blue-50 rounded text-sm">
                    <div className="font-semibold mb-1">Instructions:</div>
                    <div className="text-gray-700">{task.instructions}</div>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  {task.status === 'not-started' && (
                    <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 font-semibold flex items-center justify-center gap-2">
                      <Play size={16} />
                      Start Task
                    </button>
                  )}
                  {task.status === 'in-progress' && (
                    <>
                      <button
                        onClick={() => toggleTimer(task.id)}
                        className={`flex-1 px-4 py-2 rounded font-semibold flex items-center justify-center gap-2 ${
                          activeTimer === task.id
                            ? 'bg-red-600 text-white hover:bg-red-700'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                      >
                        {activeTimer === task.id ? <Pause size={16} /> : <Play size={16} />}
                        {activeTimer === task.id ? 'Stop Timer' : 'Start Timer'}
                      </button>
                      <button className="flex-1 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 font-semibold">
                        Submit for Review
                      </button>
                    </>
                  )}
                  {task.status === 'review' && (
                    <button className="flex-1 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 font-semibold" disabled>
                      Awaiting Review
                    </button>
                  )}
                  {task.status === 'completed' && (
                    <div className="flex-1 bg-green-100 text-green-700 px-4 py-2 rounded font-semibold text-center flex items-center justify-center gap-2">
                      <CheckCircle size={16} />
                      Completed
                    </div>
                  )}
                  <button className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded hover:bg-gray-100 font-semibold">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Sidebar */}
        <div className="space-y-6">
          {/* Time Tracking Summary */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="text-blue-600" size={20} />
              <h3 className="font-bold">This Week</h3>
            </div>
            <div className="text-center mb-4">
              <div className="text-3xl font-bold text-blue-600">
                {dashboardData.timeEntries.reduce((sum, entry) => sum + entry.hours, 0)}h
              </div>
              <div className="text-sm text-gray-600">Total Hours Logged</div>
            </div>
            <div className="space-y-2">
              {dashboardData.timeEntries.slice(0, 5).map((entry) => (
                <div key={entry.id} className="flex items-center justify-between text-sm">
                  <span className="text-gray-700 truncate flex-1">{entry.taskName}</span>
                  <span className="font-semibold ml-2">{entry.hours}h</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-semibold">
              Log Time
            </button>
          </div>

          {/* Upcoming Deadlines */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="text-orange-600" size={20} />
              <h3 className="font-bold">Upcoming Deadlines</h3>
            </div>
            <div className="space-y-3">
              {dashboardData.upcomingDeadlines.map((deadline) => (
                <div key={deadline.id} className={`p-3 rounded border-l-4 ${
                  deadline.priority === 'urgent' ? 'border-red-600 bg-red-50' :
                  deadline.priority === 'high' ? 'border-orange-600 bg-orange-50' :
                  'border-yellow-600 bg-yellow-50'
                }`}>
                  <div className="font-semibold text-sm">{deadline.title}</div>
                  <div className="text-xs text-gray-600 mt-1">
                    {formatDate(deadline.dueDate)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Documents */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="text-purple-600" size={20} />
              <h3 className="font-bold">Recent Documents</h3>
            </div>
            <div className="space-y-2">
              {dashboardData.documents.slice(0, 5).map((doc) => (
                <div key={doc.id} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded cursor-pointer">
                  <FileText size={16} className="text-gray-400" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{doc.name}</div>
                    <div className="text-xs text-gray-500">{doc.type}</div>
                  </div>
                  <Download size={14} className="text-gray-400" />
                </div>
              ))}
            </div>
            <button className="w-full mt-4 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded hover:bg-gray-100 font-semibold">
              View All Documents
            </button>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="text-green-600" size={20} />
              <h3 className="font-bold">Recent Activity</h3>
            </div>
            <div className="space-y-3">
              {dashboardData.recentActivity.slice(0, 5).map((activity) => (
                <div key={activity.id} className="text-sm">
                  <div className="font-medium text-gray-900">{activity.title}</div>
                  <div className="text-xs text-gray-500">
                    {new Date(activity.timestamp).toLocaleDateString()} at{' '}
                    {new Date(activity.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

// Mock data generator
const getMockTeamMemberData = (employeeId: string, name: string): TeamMemberDashboardData => {
  const user = authService.getCurrentUser();
  if (!user) throw new Error('No authenticated user');

  // Generate role-specific tasks and data
  const getRoleSpecificTasks = () => {
    switch (user.role) {
      case 'partner':
        return [
          {
            id: 'task-1',
            title: 'Review Q4 Financial Statements - ABC Corp',
            description: 'Final partner review of financial statements',
            project: 'ABC Corp Q4 Audit',
            priority: 'urgent',
            status: 'in-progress',
            dueDate: new Date('2025-12-26'),
            estimatedHours: 4,
            actualHours: 2,
            assignedBy: 'Self-assigned',
            instructions: 'Final approval required before client delivery.',
          },
          {
            id: 'task-2',
            title: 'Client Meeting - Strategic Review',
            description: 'Discuss audit findings and recommendations with board',
            project: 'XYZ Ltd Audit',
            priority: 'high',
            status: 'not-started',
            dueDate: new Date('2025-12-28'),
            estimatedHours: 3,
            assignedBy: 'Client Request',
          },
        ];
      
      case 'manager':
        return [
          {
            id: 'task-1',
            title: 'Team Performance Review',
            description: 'Review team members\' work and provide feedback',
            project: 'ABC Corp Q4 Audit',
            priority: 'high',
            status: 'in-progress',
            dueDate: new Date('2025-12-25'),
            estimatedHours: 6,
            actualHours: 3,
            assignedBy: 'Partner Assignment',
            instructions: 'Focus on quality and efficiency metrics.',
          },
          {
            id: 'task-2',
            title: 'Budget Analysis - Project Overruns',
            description: 'Analyze budget variances and prepare report',
            project: 'Multiple Projects',
            priority: 'medium',
            status: 'not-started',
            dueDate: new Date('2025-12-27'),
            estimatedHours: 4,
            assignedBy: 'Self-assigned',
          },
        ];
      
      case 'job-incharge':
        return [
          {
            id: 'task-1',
            title: 'Supervise Team Fieldwork',
            description: 'Oversee daily fieldwork and coordinate team activities',
            project: 'TechStart Inc Audit',
            priority: 'urgent',
            status: 'in-progress',
            dueDate: new Date('2025-12-25'),
            estimatedHours: 8,
            actualHours: 5,
            assignedBy: `${name} (Manager)`,
            instructions: 'Ensure all team members are on track.',
          },
          {
            id: 'task-2',
            title: 'Review Working Papers - Revenue Section',
            description: 'Quality check of team members\' working papers',
            project: 'ABC Corp Q4 Audit',
            priority: 'high',
            status: 'not-started',
            dueDate: new Date('2025-12-26'),
            estimatedHours: 5,
            assignedBy: 'Manager Assignment',
          },
        ];
      
      case 'internal-auditor':
        return [
          {
            id: 'task-1',
            title: 'Internal Control Testing',
            description: 'Test effectiveness of internal controls',
            project: 'Internal Audit - Q4 2025',
            priority: 'high',
            status: 'in-progress',
            dueDate: new Date('2025-12-26'),
            estimatedHours: 12,
            actualHours: 6,
            assignedBy: 'Self-assigned',
            instructions: 'Focus on IT general controls and access management.',
          },
          {
            id: 'task-2',
            title: 'Risk Assessment Report',
            description: 'Prepare quarterly risk assessment',
            project: 'Risk Management',
            priority: 'medium',
            status: 'not-started',
            dueDate: new Date('2025-12-28'),
            estimatedHours: 8,
            assignedBy: 'Compliance Team',
          },
        ];
      
      case 'external-reviewer':
        return [
          {
            id: 'task-1',
            title: 'Quality Review - Audit Files',
            description: 'Independent quality review of completed audit',
            project: 'ABC Corp Q4 Audit Review',
            priority: 'high',
            status: 'in-progress',
            dueDate: new Date('2025-12-27'),
            estimatedHours: 10,
            actualHours: 4,
            assignedBy: 'Quality Control',
            instructions: 'Review compliance with auditing standards.',
          },
          {
            id: 'task-2',
            title: 'Peer Review Documentation',
            description: 'Document findings from peer review',
            project: 'Peer Review Program',
            priority: 'medium',
            status: 'not-started',
            dueDate: new Date('2025-12-29'),
            estimatedHours: 6,
            assignedBy: 'Self-assigned',
          },
        ];
      
      default: // team-member
        return [
          {
            id: 'task-1',
            title: 'Cash Reconciliation - ABC Corp',
            description: 'Reconcile Q4 2025 cash transactions and bank statements',
            project: 'ABC Corp Q4 Audit',
            priority: 'urgent',
            status: 'in-progress',
            dueDate: new Date('2025-12-24'),
            estimatedHours: 8,
            actualHours: 5,
            assignedBy: 'Manager Assignment',
            instructions: 'Focus on transactions over $10,000. Check for any unusual patterns.',
          },
          {
            id: 'task-2',
            title: 'Revenue Testing - Sample 30 Invoices',
            description: 'Test revenue recognition for selected sample invoices',
            project: 'XYZ Ltd Audit',
            priority: 'high',
            status: 'not-started',
            dueDate: new Date('2025-12-26'),
            estimatedHours: 12,
            assignedBy: 'Job Incharge',
          },
        ];
    }
  };

  return {
    profile: user,
    assignedTasks: getRoleSpecificTasks(),
    recentActivity: [
      {
        id: 'act-1',
        type: 'task-completed',
        title: `${name} completed a task`,
        description: 'Task completed and submitted for review',
        timestamp: new Date('2025-12-23T14:30:00'),
      },
      {
        id: 'act-2',
        type: 'comment-added',
        title: `Comment from ${name}`,
        description: 'Progress update on current task',
        timestamp: new Date('2025-12-23T11:15:00'),
      },
      {
        id: 'act-3',
        type: 'task-assigned',
        title: `New task assigned to ${name}`,
        description: `Assigned by system`,
        timestamp: new Date('2025-12-23T09:00:00'),
      },
    ],
    timeEntries: getRoleSpecificTasks().slice(0, 2).map((task, idx) => ({
      id: `time-${idx + 1}`,
      taskId: task.id,
      taskName: task.title,
      date: new Date('2025-12-23'),
      hours: task.actualHours || 0,
      description: `Work on ${task.title}`,
      billable: true,
      approved: false,
    })),
    documents: [
      { id: 'doc-1', name: `${user.role.toUpperCase()} - Working Files.pdf`, type: 'PDF', size: 2048000, uploadedBy: name, uploadedAt: new Date(), accessLevel: 'edit', project: 'Current Project' },
      { id: 'doc-2', name: 'Working Paper Template.xlsx', type: 'Excel', size: 512000, uploadedBy: name, uploadedAt: new Date(), accessLevel: 'edit' },
      { id: 'doc-3', name: `${name} - Notes.docx`, type: 'Word', size: 256000, uploadedBy: name, uploadedAt: new Date(), accessLevel: 'edit', project: 'Personal Files' },
    ],
    notifications: [
      { id: 'notif-1', type: 'warning', title: 'Deadline Approaching', message: `${name}, you have upcoming deadlines`, timestamp: new Date(), read: false },
      { id: 'notif-2', type: 'info', title: 'Welcome Back', message: `Hello ${name}, welcome to your workspace`, timestamp: new Date(), read: false },
    ],
    upcomingDeadlines: getRoleSpecificTasks().map((task, idx) => ({
      id: `dead-${idx + 1}`,
      title: task.title,
      dueDate: task.dueDate,
      priority: task.priority,
      hoursRemaining: Math.max(0, Math.floor((task.dueDate.getTime() - Date.now()) / (1000 * 60 * 60))),
    })),
  };
};

export default TeamMemberDashboard;
