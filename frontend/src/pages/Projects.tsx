import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FolderKanban, Calendar, Users, AlertCircle, TrendingUp, Plus, Eye } from 'lucide-react';
import { useWorkflow } from '../contexts/WorkflowContext';

const Projects = () => {
  const navigate = useNavigate();
  const { currentProject } = useWorkflow();

  // Mock projects list (in real app, this would come from API)
  const projects = [
    {
      id: 'project-1',
      name: 'ABC Corp Q4 2024 Audit',
      client: 'ABC Corporation',
      status: 'fieldwork',
      progress: 45,
      startDate: '2024-10-01',
      endDate: '2024-12-31',
      teamSize: 3,
      tasksTotal: 24,
      tasksCompleted: 11,
      risk: 'medium',
      manager: 'Michael Chen'
    },
    {
      id: 'project-2',
      name: 'XYZ Ltd Annual Audit 2024',
      client: 'XYZ Limited',
      status: 'planning',
      progress: 15,
      startDate: '2024-11-15',
      endDate: '2025-02-28',
      teamSize: 5,
      tasksTotal: 32,
      tasksCompleted: 5,
      risk: 'high',
      manager: 'Sarah Johnson'
    },
    {
      id: 'project-3',
      name: 'Tech Startup Review',
      client: 'Tech Innovations Inc',
      status: 'review',
      progress: 78,
      startDate: '2024-09-01',
      endDate: '2024-12-15',
      teamSize: 2,
      tasksTotal: 18,
      tasksCompleted: 14,
      risk: 'low',
      manager: 'Michael Chen'
    },
    {
      id: 'project-4',
      name: 'Manufacturing Co Audit',
      client: 'Global Manufacturing Corp',
      status: 'reporting',
      progress: 92,
      startDate: '2024-08-01',
      endDate: '2024-12-20',
      teamSize: 4,
      tasksTotal: 28,
      tasksCompleted: 26,
      risk: 'medium',
      manager: 'Robert Davis'
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planning':
        return 'bg-blue-100 text-blue-700';
      case 'fieldwork':
        return 'bg-yellow-100 text-yellow-700';
      case 'review':
        return 'bg-purple-100 text-purple-700';
      case 'reporting':
        return 'bg-green-100 text-green-700';
      case 'completed':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low':
        return 'text-green-600';
      case 'medium':
        return 'text-yellow-600';
      case 'high':
        return 'text-red-600';
      case 'critical':
        return 'text-red-800';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
            <p className="text-gray-600 mt-1">Manage all your audit engagements</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus size={20} />
            New Project
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mt-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center gap-2 text-blue-600 mb-1">
              <FolderKanban size={20} />
              <span className="text-sm font-medium">Total Projects</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{projects.length}</p>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4">
            <div className="flex items-center gap-2 text-yellow-600 mb-1">
              <TrendingUp size={20} />
              <span className="text-sm font-medium">In Progress</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {projects.filter(p => ['fieldwork', 'review'].includes(p.status)).length}
            </p>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <div className="flex items-center gap-2 text-green-600 mb-1">
              <Users size={20} />
              <span className="text-sm font-medium">Team Members</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {projects.reduce((sum, p) => sum + p.teamSize, 0)}
            </p>
          </div>
          <div className="bg-red-50 rounded-lg p-4">
            <div className="flex items-center gap-2 text-red-600 mb-1">
              <AlertCircle size={20} />
              <span className="text-sm font-medium">High Risk</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {projects.filter(p => p.risk === 'high' || p.risk === 'critical').length}
            </p>
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200">
              {/* Project Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">{project.name}</h3>
                    <p className="text-gray-600 text-sm">{project.client}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                    {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium text-gray-900">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar size={16} className="text-gray-400" />
                    <span className="text-gray-600">
                      {new Date(project.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(project.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users size={16} className="text-gray-400" />
                    <span className="text-gray-600">{project.teamSize} Members</span>
                  </div>
                </div>

                {/* Task Stats */}
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm">
                    <span className="text-gray-600">Tasks: </span>
                    <span className="font-medium text-gray-900">
                      {project.tasksCompleted}/{project.tasksTotal}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-gray-600">Risk:</span>
                    <span className={`font-medium ${getRiskColor(project.risk)}`}>
                      {project.risk.charAt(0).toUpperCase() + project.risk.slice(1)}
                    </span>
                  </div>
                </div>

                {/* Manager */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <User size={16} className="text-gray-400" />
                    <span>Manager: {project.manager}</span>
                  </div>
                  <button
                    onClick={() => navigate('/workflow')}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Eye size={16} />
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
