import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  Users,
  FileText,
  AlertCircle,
  CheckCircle,
  TrendingUp,
  Mail,
  Phone,
  Plus,
  Upload,
  Download,
  BarChart3,
  MessageSquare,
  Target,
  Activity,
  DollarSign,
  Flag,
  Filter,
  Search,
  MoreVertical,
  PlayCircle,
  PauseCircle,
  ChevronRight,
  ExternalLink,
  Folder
} from 'lucide-react';

// Mock Data
const mockProject = {
  id: "audit-2025-q4-001",
  name: "ABC Corporation - Q4 2025 Audit",
  client: "ABC Corp",
  status: "in-progress",
  phase: "fieldwork",
  timeline: { 
    start: "2025-12-01", 
    end: "2026-03-31", 
    progress: 65,
    daysRemaining: 98
  },
  budget: { 
    total: 100000, 
    spent: 45000, 
    forecast: 98500,
    hoursSpent: 450,
    hoursTotal: 700
  },
  team: [
    { id: "1", name: "John Davis", role: "Manager", avatar: "JD", utilization: 85, color: "bg-blue-600" },
    { id: "2", name: "Sarah Chen", role: "Senior", avatar: "SC", utilization: 75, color: "bg-purple-600" },
    { id: "3", name: "Mike Johnson", role: "Associate", avatar: "MJ", utilization: 90, color: "bg-green-600" },
    { id: "4", name: "Emily Wong", role: "Associate", avatar: "EW", utilization: 60, color: "bg-orange-600" }
  ],
  tasks: {
    todo: [
      { id: "t1", title: "Bank rec verification", assignee: "Sarah Chen", due: "2025-12-28", priority: "high" },
      { id: "t5", title: "Tax provision review", assignee: "Mike Johnson", due: "2025-12-30", priority: "medium" }
    ],
    inProgress: [
      { id: "t2", title: "AR aging analysis", assignee: "Mike Johnson", due: "2025-12-26", priority: "urgent" },
      { id: "t6", title: "Revenue testing", assignee: "Emily Wong", due: "2025-12-29", priority: "high" }
    ],
    review: [
      { id: "t3", title: "Inventory count review", assignee: "Emily Wong", due: "2025-12-27", priority: "medium" }
    ],
    completed: [
      { id: "t4", title: "Fixed assets testing", assignee: "Sarah Chen", completed: "2025-12-20", priority: "low" }
    ]
  },
  documents: { 
    total: 156, 
    folders: [
      { name: "Client Provided", count: 45, status: "complete" },
      { name: "Working Papers", count: 89, status: "in-progress" },
      { name: "Reports", count: 22, status: "pending" }
    ]
  },
  findings: { 
    high: 3, 
    medium: 5, 
    low: 8,
    list: [
      { id: "f1", title: "Revenue recognition issue", severity: "high", status: "open", area: "Revenue" },
      { id: "f2", title: "Inventory valuation concern", severity: "medium", status: "addressed", area: "Inventory" }
    ]
  },
  health: { 
    schedule: "on-track", 
    budget: "under", 
    quality: "needs-attention",
    team: "good",
    client: "excellent"
  },
  milestones: [
    { id: "m1", name: "Planning Complete", date: "2025-12-15", status: "completed" },
    { id: "m2", name: "Fieldwork Start", date: "2026-01-02", status: "in-progress" },
    { id: "m3", name: "Draft Report", date: "2026-02-28", status: "upcoming" },
    { id: "m4", name: "Final Report", date: "2026-03-31", status: "upcoming" }
  ],
  auditAreas: [
    { name: "Cash & Bank", progress: 85, status: "on-track", assignee: "Sarah Chen" },
    { name: "Accounts Receivable", progress: 70, status: "on-track", assignee: "Mike Johnson" },
    { name: "Inventory", progress: 45, status: "delayed", assignee: "Emily Wong" },
    { name: "Fixed Assets", progress: 100, status: "completed", assignee: "Sarah Chen" },
    { name: "Accounts Payable", progress: 60, status: "on-track", assignee: "Mike Johnson" },
    { name: "Revenue", progress: 40, status: "needs-attention", assignee: "Emily Wong" }
  ],
  recentActivity: [
    { id: "a1", type: "task", user: "Sarah Chen", action: "completed", item: "Bank reconciliation", time: "2 hours ago" },
    { id: "a2", type: "document", user: "Mike Johnson", action: "uploaded", item: "AR aging report", time: "3 hours ago" },
    { id: "a3", type: "finding", user: "John Davis", action: "added", item: "Revenue recognition issue", time: "5 hours ago" },
    { id: "a4", type: "comment", user: "Emily Wong", action: "commented on", item: "Inventory count", time: "1 day ago" }
  ]
};

type TabType = 'overview' | 'tasks' | 'documents' | 'findings' | 'communications' | 'reports' | 'analytics';

const ProjectPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on-track': return 'text-green-600 bg-green-100';
      case 'completed': return 'text-blue-600 bg-blue-100';
      case 'delayed': return 'text-red-600 bg-red-100';
      case 'needs-attention': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getHealthIcon = (status: string) => {
    if (status === 'on-track' || status === 'under' || status === 'good' || status === 'excellent') {
      return <CheckCircle className="w-5 h-5 text-green-600" />;
    } else if (status === 'needs-attention') {
      return <AlertCircle className="w-5 h-5 text-orange-600" />;
    } else {
      return <AlertCircle className="w-5 h-5 text-red-600" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-700';
      case 'high': return 'bg-orange-100 text-orange-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'low': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{mockProject.name}</h1>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {mockProject.timeline.start} - {mockProject.timeline.end}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(mockProject.health.schedule)}`}>
                {mockProject.status}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {mockProject.timeline.daysRemaining} days remaining
              </span>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email Client
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Schedule Call
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Three Column Layout */}
      <div className="flex h-[calc(100vh-120px)]">
        {/* LEFT COLUMN (30%) */}
        <div className="w-[30%] bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Quick Stats */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Stats</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-blue-50 rounded-lg p-3">
                  <div className="text-2xl font-bold text-blue-600">{mockProject.budget.hoursSpent}</div>
                  <div className="text-xs text-gray-600">Hours Spent</div>
                </div>
                <div className="bg-purple-50 rounded-lg p-3">
                  <div className="text-2xl font-bold text-purple-600">{mockProject.team.length}</div>
                  <div className="text-xs text-gray-600">Team Size</div>
                </div>
                <div className="bg-green-50 rounded-lg p-3">
                  <div className="text-2xl font-bold text-green-600">{mockProject.documents.total}</div>
                  <div className="text-xs text-gray-600">Documents</div>
                </div>
                <div className="bg-orange-50 rounded-lg p-3">
                  <div className="text-2xl font-bold text-orange-600">{mockProject.timeline.progress}%</div>
                  <div className="text-xs text-gray-600">Complete</div>
                </div>
              </div>
            </div>

            {/* Timeline Progress */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Timeline Progress</h3>
              <div className="bg-gray-100 rounded-full h-3 mb-2">
                <div 
                  className="bg-blue-600 h-3 rounded-full transition-all"
                  style={{ width: `${mockProject.timeline.progress}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-600">
                <span>Start</span>
                <span className="font-semibold">{mockProject.timeline.progress}%</span>
                <span>End</span>
              </div>
            </div>

            {/* Team Assignment */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Team Assignment</h3>
              <div className="space-y-2">
                {mockProject.team.map(member => (
                  <div key={member.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 ${member.color} rounded-full flex items-center justify-center text-white font-semibold`}>
                        {member.avatar}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{member.name}</div>
                        <div className="text-xs text-gray-600">{member.role}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-gray-900">{member.utilization}%</div>
                      <div className="text-xs text-gray-600">Util</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Dates */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Key Dates</h3>
              <div className="space-y-2">
                {mockProject.milestones.map(milestone => (
                  <div key={milestone.id} className="flex items-center gap-3 p-2">
                    {milestone.status === 'completed' && <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />}
                    {milestone.status === 'in-progress' && <PlayCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />}
                    {milestone.status === 'upcoming' && <Clock className="w-5 h-5 text-gray-400 flex-shrink-0" />}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 truncate">{milestone.name}</div>
                      <div className="text-xs text-gray-600">{milestone.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-2">
                <button className="px-3 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors text-sm flex items-center justify-center gap-2">
                  <Plus className="w-4 h-4" />
                  New Task
                </button>
                <button className="px-3 py-2 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors text-sm flex items-center justify-center gap-2">
                  <Upload className="w-4 h-4" />
                  Upload
                </button>
                <button className="px-3 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors text-sm flex items-center justify-center gap-2">
                  <Mail className="w-4 h-4" />
                  Request Docs
                </button>
                <button className="px-3 py-2 bg-orange-50 text-orange-700 rounded-lg hover:bg-orange-100 transition-colors text-sm flex items-center justify-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Meeting
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* CENTER COLUMN (50%) */}
        <div className="flex-1 flex flex-col">
          {/* Tab Navigation */}
          <div className="bg-white border-b border-gray-200 px-6">
            <div className="flex gap-1 overflow-x-auto">
              {(['overview', 'tasks', 'documents', 'findings', 'communications', 'reports', 'analytics'] as TabType[]).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-3 text-sm font-medium capitalize whitespace-nowrap transition-colors ${
                    activeTab === tab
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h3 className="text-lg font-semibold mb-4">Audit Areas Progress</h3>
                  <div className="space-y-4">
                    {mockProject.auditAreas.map(area => (
                      <div key={area.name}>
                        <div className="flex justify-between items-center mb-2">
                          <div className="flex items-center gap-3">
                            <span className="font-medium text-gray-900">{area.name}</span>
                            <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(area.status)}`}>
                              {area.status}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">{area.assignee}</span>
                            <span className="text-sm font-semibold text-gray-900">{area.progress}%</span>
                          </div>
                        </div>
                        <div className="bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              area.status === 'completed' ? 'bg-green-600' :
                              area.status === 'on-track' ? 'bg-blue-600' :
                              area.status === 'delayed' ? 'bg-red-600' :
                              'bg-orange-600'
                            }`}
                            style={{ width: `${area.progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-white rounded-lg shadow-sm p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-semibold text-gray-600">Budget Status</h4>
                      <DollarSign className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      ${(mockProject.budget.spent / 1000).toFixed(0)}k
                    </div>
                    <div className="text-xs text-gray-600">
                      of ${(mockProject.budget.total / 1000).toFixed(0)}k budget
                    </div>
                    <div className="mt-2 bg-gray-200 rounded-full h-1.5">
                      <div 
                        className="bg-green-600 h-1.5 rounded-full"
                        style={{ width: `${(mockProject.budget.spent / mockProject.budget.total) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-white rounded-lg shadow-sm p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-semibold text-gray-600">Time Spent</h4>
                      <Clock className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{mockProject.budget.hoursSpent}h</div>
                    <div className="text-xs text-gray-600">
                      of {mockProject.budget.hoursTotal}h planned
                    </div>
                    <div className="mt-2 bg-gray-200 rounded-full h-1.5">
                      <div 
                        className="bg-blue-600 h-1.5 rounded-full"
                        style={{ width: `${(mockProject.budget.hoursSpent / mockProject.budget.hoursTotal) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-white rounded-lg shadow-sm p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-semibold text-gray-600">Findings</h4>
                      <AlertCircle className="w-5 h-5 text-orange-600" />
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-red-600">{mockProject.findings.high}</span>
                      <span className="text-sm text-gray-600">High</span>
                      <span className="text-xl font-semibold text-orange-600">{mockProject.findings.medium}</span>
                      <span className="text-sm text-gray-600">Med</span>
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      {mockProject.findings.low} low priority
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'tasks' && (
              <div className="grid grid-cols-4 gap-4">
                {(['todo', 'inProgress', 'review', 'completed'] as const).map(status => (
                  <div key={status} className="bg-gray-100 rounded-lg p-4">
                    <h3 className="text-sm font-semibold text-gray-900 mb-3 capitalize">
                      {status === 'inProgress' ? 'In Progress' : status}
                      <span className="ml-2 text-gray-600">({mockProject.tasks[status].length})</span>
                    </h3>
                    <div className="space-y-2">
                      {mockProject.tasks[status].map(task => (
                        <div key={task.id} className="bg-white rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="text-sm font-medium text-gray-900">{task.title}</h4>
                            <span className={`text-xs px-2 py-0.5 rounded-full ${getPriorityColor(task.priority)}`}>
                              {task.priority}
                            </span>
                          </div>
                          <div className="text-xs text-gray-600">{task.assignee}</div>
                          {task.due && (
                            <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {task.due}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'documents' && (
              <div className="space-y-4">
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">Documents ({mockProject.documents.total})</h3>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
                      <Upload className="w-4 h-4" />
                      Upload Files
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    {mockProject.documents.folders.map(folder => (
                      <div key={folder.name} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 cursor-pointer transition-colors">
                        <div className="flex items-start justify-between mb-2">
                          <Folder className="w-10 h-10 text-blue-600" />
                          <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(folder.status)}`}>
                            {folder.status}
                          </span>
                        </div>
                        <h4 className="font-medium text-gray-900 mb-1">{folder.name}</h4>
                        <p className="text-sm text-gray-600">{folder.count} files</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'findings' && (
              <div className="space-y-4">
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">Findings & Issues</h3>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
                      <Plus className="w-4 h-4" />
                      New Finding
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-red-50 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-red-600">{mockProject.findings.high}</div>
                      <div className="text-sm text-gray-600">High Severity</div>
                    </div>
                    <div className="bg-orange-50 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-orange-600">{mockProject.findings.medium}</div>
                      <div className="text-sm text-gray-600">Medium Severity</div>
                    </div>
                    <div className="bg-yellow-50 rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-yellow-600">{mockProject.findings.low}</div>
                      <div className="text-sm text-gray-600">Low Severity</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {mockProject.findings.list.map(finding => (
                      <div key={finding.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-medium text-gray-900">{finding.title}</h4>
                            <p className="text-sm text-gray-600 mt-1">{finding.area}</p>
                          </div>
                          <div className="flex gap-2">
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              finding.severity === 'high' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                            }`}>
                              {finding.severity}
                            </span>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              finding.status === 'open' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                            }`}>
                              {finding.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'communications' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-4">Communications Log</h3>
                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-medium text-gray-900">Client Meeting - Planning Discussion</h4>
                          <span className="text-xs text-gray-500">2025-12-20</span>
                        </div>
                        <p className="text-sm text-gray-600">Discussed audit scope, timeline, and key risk areas with client management.</p>
                      </div>
                    </div>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-medium text-gray-900">Follow-up Call - Revenue Recognition</h4>
                          <span className="text-xs text-gray-500">2025-12-22</span>
                        </div>
                        <p className="text-sm text-gray-600">Clarified revenue recognition policies with controller.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reports' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-4">Report Templates</h3>
                <div className="grid grid-cols-2 gap-4">
                  <button className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-500 hover:bg-blue-50 transition-colors text-center">
                    <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <h4 className="font-medium text-gray-900">Draft Report</h4>
                    <p className="text-sm text-gray-600 mt-1">Generate preliminary findings report</p>
                  </button>
                  <button className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-500 hover:bg-blue-50 transition-colors text-center">
                    <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <h4 className="font-medium text-gray-900">Analytics Report</h4>
                    <p className="text-sm text-gray-600 mt-1">Time and budget analysis</p>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg shadow-sm p-6">
                    <h3 className="text-sm font-semibold text-gray-600 mb-4">Time Distribution</h3>
                    <div className="space-y-3">
                      {mockProject.auditAreas.slice(0, 4).map(area => (
                        <div key={area.name}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-700">{area.name}</span>
                            <span className="font-semibold">{Math.round(area.progress * 0.8)}h</span>
                          </div>
                          <div className="bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${area.progress}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-lg shadow-sm p-6">
                    <h3 className="text-sm font-semibold text-gray-600 mb-4">Budget Performance</h3>
                    <div className="flex items-center justify-center h-32">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-green-600">
                          {Math.round((mockProject.budget.spent / mockProject.budget.total) * 100)}%
                        </div>
                        <div className="text-sm text-gray-600 mt-2">Budget Utilized</div>
                        <div className="text-xs text-gray-500">Under budget by ${((mockProject.budget.total - mockProject.budget.forecast) / 1000).toFixed(1)}k</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN (20%) */}
        <div className="w-[20%] bg-white border-l border-gray-200 overflow-y-auto">
          <div className="p-4 space-y-6">
            {/* Project Health */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Project Health</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm text-gray-700">Schedule</span>
                  {getHealthIcon(mockProject.health.schedule)}
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm text-gray-700">Budget</span>
                  {getHealthIcon(mockProject.health.budget)}
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm text-gray-700">Quality</span>
                  {getHealthIcon(mockProject.health.quality)}
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm text-gray-700">Team</span>
                  {getHealthIcon(mockProject.health.team)}
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <span className="text-sm text-gray-700">Client</span>
                  {getHealthIcon(mockProject.health.client)}
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Recent Activity</h3>
              <div className="space-y-3">
                {mockProject.recentActivity.map(activity => (
                  <div key={activity.id} className="text-xs">
                    <div className="flex items-start gap-2">
                      <Activity className="w-3 h-3 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-gray-900">
                          <span className="font-semibold">{activity.user}</span>{' '}
                          {activity.action}{' '}
                          <span className="font-medium">{activity.item}</span>
                        </p>
                        <p className="text-gray-500 mt-0.5">{activity.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Tools */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Tools</h3>
              <div className="space-y-2">
                <button className="w-full text-left px-3 py-2 bg-blue-50 text-blue-700 rounded hover:bg-blue-100 transition-colors text-sm flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Excel Analysis
                </button>
                <button className="w-full text-left px-3 py-2 bg-purple-50 text-purple-700 rounded hover:bg-purple-100 transition-colors text-sm flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Chart Builder
                </button>
                <button className="w-full text-left px-3 py-2 bg-green-50 text-green-700 rounded hover:bg-green-100 transition-colors text-sm flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Time Tracker
                </button>
              </div>
            </div>

            {/* Upcoming Deadlines */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Next 7 Days</h3>
              <div className="space-y-2">
                <div className="p-2 bg-red-50 rounded border-l-2 border-red-500">
                  <div className="text-xs font-semibold text-red-700">Dec 26 - AR Analysis</div>
                  <div className="text-xs text-gray-600">Mike Johnson</div>
                </div>
                <div className="p-2 bg-orange-50 rounded border-l-2 border-orange-500">
                  <div className="text-xs font-semibold text-orange-700">Dec 27 - Inventory Review</div>
                  <div className="text-xs text-gray-600">Emily Wong</div>
                </div>
                <div className="p-2 bg-yellow-50 rounded border-l-2 border-yellow-500">
                  <div className="text-xs font-semibold text-yellow-700">Dec 28 - Bank Verification</div>
                  <div className="text-xs text-gray-600">Sarah Chen</div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Links</h3>
              <div className="space-y-1">
                <a href="#" className="block px-2 py-1.5 text-xs text-blue-600 hover:bg-blue-50 rounded flex items-center justify-between">
                  Client Portal
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a href="#" className="block px-2 py-1.5 text-xs text-blue-600 hover:bg-blue-50 rounded flex items-center justify-between">
                  Team Workspace
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a href="#" className="block px-2 py-1.5 text-xs text-blue-600 hover:bg-blue-50 rounded flex items-center justify-between">
                  Standards Library
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="bg-white border-t border-gray-200 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-sm">
              <span className="text-gray-600">Phase:</span>
              <span className="font-semibold text-gray-900 ml-2 capitalize">{mockProject.phase}</span>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-1.5 border border-gray-300 rounded hover:bg-gray-50 text-sm">
                ← Planning
              </button>
              <button className="px-4 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm">
                Review →
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-600">Approval Chain:</span>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded">Team ✓</span>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded">Manager ⏳</span>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded">Partner</span>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded">Client</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectPage;
