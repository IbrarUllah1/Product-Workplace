import React, { useState } from 'react';
import { useWorkflow } from '../../contexts/WorkflowContext';
import {
  Users,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Target,
  BarChart3
} from 'lucide-react';

export const ManagerDashboard: React.FC = () => {
  const { currentProject, tasks, currentUser, reviewTask, getTasksForReview } = useWorkflow();
  const [selectedTask, setSelectedTask] = useState<string | null>(null);
  const [reviewNotes, setReviewNotes] = useState('');

  if (!currentProject || !currentUser) return <div>Loading...</div>;

  const tasksForReview = getTasksForReview(currentUser.id, 'manager');
  const teamUtilization = currentProject.team.map(member => ({
    ...member,
    utilization: member.utilization || Math.floor(Math.random() * 40) + 60
  }));

  const projectStats = [
    { name: 'ABC Corp', progress: 65, status: 'on-track', health: '🟢' },
    { name: 'XYZ Ltd', progress: 40, status: 'behind', health: '🟡' },
    { name: 'Global Tech', progress: 85, status: 'ahead', health: '🟢' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Team Overview</h1>
        <p className="text-gray-600">Manager Dashboard</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Team Members</p>
              <p className="text-2xl font-bold">{currentProject.team.length}</p>
            </div>
            <Users className="text-blue-600" size={32} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg Utilization</p>
              <p className="text-2xl font-bold">85%</p>
            </div>
            <BarChart3 className="text-green-600" size={32} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pending Reviews</p>
              <p className="text-2xl font-bold">{tasksForReview.length}</p>
            </div>
            <AlertTriangle className="text-yellow-600" size={32} />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Team Health</p>
              <p className="text-2xl font-bold">Good 🟢</p>
            </div>
            <TrendingUp className="text-green-600" size={32} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Status */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4">Project Status</h2>
          <div className="space-y-3">
            {projectStats.map((project, idx) => (
              <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span>{project.health}</span>
                    <span className="font-medium">{project.name}</span>
                  </div>
                  <span className="text-sm font-medium">{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      project.status === 'on-track' ? 'bg-green-600' :
                      project.status === 'ahead' ? 'bg-blue-600' :
                      'bg-yellow-600'
                    }`}
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
                <p className="text-xs text-gray-600 mt-1 capitalize">{project.status}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Workload */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4">Team Workload</h2>
          <div className="space-y-3">
            {teamUtilization.map(member => (
              <div key={member.id} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {member.avatar}
                    </div>
                    <span className="font-medium">{member.name}</span>
                  </div>
                  <span className={`text-sm font-medium ${
                    member.utilization! > 90 ? 'text-red-600' :
                    member.utilization! > 80 ? 'text-yellow-600' :
                    'text-green-600'
                  }`}>
                    {member.utilization}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      member.utilization! > 90 ? 'bg-red-600' :
                      member.utilization! > 80 ? 'bg-yellow-600' :
                      'bg-green-600'
                    }`}
                    style={{ width: `${member.utilization}%` }}
                  />
                </div>
                {member.utilization! > 90 && (
                  <p className="text-xs text-red-600 mt-1">⚠️ Overloaded</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tasks for Review */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle size={20} />
            Tasks Pending Review ({tasksForReview.length})
          </h2>
          <div className="space-y-4">
            {tasksForReview.map(task => (
              <div key={task.id} className="border border-yellow-200 bg-yellow-50 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold">{task.title}</h3>
                    <p className="text-sm text-gray-600">by {task.assignedTo.name}</p>
                  </div>
                  <span className="text-sm text-gray-600">
                    {task.submittedAt && new Date(task.submittedAt).toLocaleDateString()}
                  </span>
                </div>

                {selectedTask === task.id ? (
                  <div className="mt-4 space-y-3">
                    <textarea
                      value={reviewNotes}
                      onChange={(e) => setReviewNotes(e.target.value)}
                      placeholder="Add review notes..."
                      className="w-full p-3 border rounded-lg"
                      rows={3}
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          reviewTask(task.id, true, reviewNotes, 'manager');
                          setSelectedTask(null);
                          setReviewNotes('');
                        }}
                        className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                      >
                        ✓ Approve
                      </button>
                      <button
                        onClick={() => {
                          reviewTask(task.id, false, reviewNotes, 'manager');
                          setSelectedTask(null);
                          setReviewNotes('');
                        }}
                        className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                      >
                        ✗ Request Revisions
                      </button>
                      <button
                        onClick={() => {
                          setSelectedTask(null);
                          setReviewNotes('');
                        }}
                        className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setSelectedTask(task.id)}
                    className="mt-2 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Review Task
                  </button>
                )}
              </div>
            ))}
            {tasksForReview.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                <CheckCircle size={48} className="mx-auto mb-2 opacity-30" />
                <p>No tasks pending review</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
