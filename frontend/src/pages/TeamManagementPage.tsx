import React, { useState } from 'react';
import { useWorkflow } from '../contexts/WorkflowContext';
import {
  Users,
  UserPlus,
  TrendingUp,
  AlertTriangle,
  Clock,
  CheckCircle,
  BarChart3,
  Target,
  Plus
} from 'lucide-react';

const TeamManagementPage: React.FC = () => {
  const { currentProject, tasks } = useWorkflow();
  const [selectedMember, setSelectedMember] = useState<string | null>(null);

  if (!currentProject) return <div>Loading...</div>;

  const allMembers = [currentProject.manager, ...currentProject.team];

  // Calculate workload for each member
  const memberStats = allMembers.map(member => {
    const memberTasks = tasks.filter(t => t.assignedTo.id === member.id);
    const completedTasks = memberTasks.filter(t => t.status === 'approved').length;
    const pendingTasks = memberTasks.filter(t => t.status !== 'approved').length;
    const totalHours = memberTasks.reduce((sum, t) => sum + t.timeSpent, 0);
    
    // Calculate utilization (mock - in real app would be based on hours/capacity)
    const utilization = Math.min(100, Math.round((pendingTasks * 15 + completedTasks * 10) / 40 * 100));
    
    return {
      ...member,
      completedTasks,
      pendingTasks,
      totalTasks: memberTasks.length,
      totalHours: Math.round(totalHours / 60),
      utilization,
      status: utilization > 90 ? 'overloaded' : utilization > 70 ? 'busy' : 'available'
    };
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'overloaded': return 'bg-red-100 text-red-700 border-red-300';
      case 'busy': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'available': return 'bg-green-100 text-green-700 border-green-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getUtilizationColor = (utilization: number) => {
    if (utilization > 90) return 'bg-red-600';
    if (utilization > 70) return 'bg-yellow-500';
    return 'bg-green-600';
  };

  const avgUtilization = Math.round(
    memberStats.reduce((sum, m) => sum + m.utilization, 0) / memberStats.length
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Users size={32} />
              Team Management
            </h1>
            <p className="text-gray-600 mt-1">
              {currentProject.name}
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <UserPlus size={20} />
            Add Team Member
          </button>
        </div>
      </div>

      {/* Team Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Team Size</p>
              <p className="text-3xl font-bold text-gray-900">{allMembers.length}</p>
            </div>
            <Users className="text-blue-600" size={32} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg Utilization</p>
              <p className="text-3xl font-bold text-gray-900">{avgUtilization}%</p>
            </div>
            <TrendingUp className="text-green-600" size={32} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Tasks</p>
              <p className="text-3xl font-bold text-gray-900">
                {tasks.filter(t => t.status !== 'approved').length}
              </p>
            </div>
            <Target className="text-yellow-600" size={32} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Completed</p>
              <p className="text-3xl font-bold text-gray-900">
                {tasks.filter(t => t.status === 'approved').length}
              </p>
            </div>
            <CheckCircle className="text-green-600" size={32} />
          </div>
        </div>
      </div>

      {/* Team Members Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {memberStats.map(member => (
          <div
            key={member.id}
            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => setSelectedMember(member.id === selectedMember ? null : member.id)}
          >
            {/* Member Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                  {member.avatar}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-sm text-gray-600 capitalize">{member.role}</p>
                  <p className="text-xs text-gray-500">{member.email}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(member.status)}`}>
                {member.status}
              </span>
            </div>

            {/* Utilization Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">Utilization</span>
                <span className="font-semibold text-gray-900">{member.utilization}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all ${getUtilizationColor(member.utilization)}`}
                  style={{ width: `${member.utilization}%` }}
                />
              </div>
            </div>

            {/* Task Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-gray-900">{member.totalTasks}</p>
                <p className="text-xs text-gray-600">Total Tasks</p>
              </div>
              <div className="text-center p-3 bg-yellow-50 rounded-lg">
                <p className="text-2xl font-bold text-yellow-700">{member.pendingTasks}</p>
                <p className="text-xs text-gray-600">Pending</p>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <p className="text-2xl font-bold text-green-700">{member.completedTasks}</p>
                <p className="text-xs text-gray-600">Completed</p>
              </div>
            </div>

            {/* Expanded Details */}
            {selectedMember === member.id && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 flex items-center gap-2">
                      <Clock size={14} />
                      Hours Logged
                    </span>
                    <span className="font-semibold">{member.totalHours} hrs</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 flex items-center gap-2">
                      <BarChart3 size={14} />
                      Completion Rate
                    </span>
                    <span className="font-semibold">
                      {member.totalTasks > 0 ? Math.round((member.completedTasks / member.totalTasks) * 100) : 0}%
                    </span>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
                    Assign Task
                  </button>
                  <button className="flex-1 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                    View Details
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Workload Distribution Chart */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <BarChart3 size={20} />
          Workload Distribution
        </h2>
        
        <div className="space-y-4">
          {memberStats.map(member => (
            <div key={member.id}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {member.avatar}
                  </div>
                  <span className="font-medium text-gray-900">{member.name}</span>
                </div>
                <span className="text-sm text-gray-600">
                  {member.pendingTasks} pending • {member.completedTasks} completed
                </span>
              </div>
              <div className="relative w-full bg-gray-200 rounded-full h-6">
                <div
                  className={`h-6 rounded-full flex items-center justify-end pr-2 text-white text-xs font-medium ${getUtilizationColor(member.utilization)}`}
                  style={{ width: `${member.utilization}%` }}
                >
                  {member.utilization}%
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Alerts */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <AlertTriangle size={18} className="text-yellow-600" />
            Workload Alerts
          </h3>
          <div className="space-y-2">
            {memberStats
              .filter(m => m.utilization > 90)
              .map(member => (
                <div key={member.id} className="flex items-center gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <AlertTriangle size={16} className="text-red-600" />
                  <p className="text-sm text-red-800">
                    <strong>{member.name}</strong> is overloaded at {member.utilization}% capacity. Consider redistributing tasks.
                  </p>
                </div>
              ))}
            {memberStats.every(m => m.utilization <= 90) && (
              <p className="text-sm text-green-700 p-3 bg-green-50 rounded-lg">
                ✓ Team workload is well-balanced
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamManagementPage;
