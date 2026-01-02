import React, { useState } from 'react';
import { useWorkflow } from '../../contexts/WorkflowContext';
import {
  CheckCircle,
  Clock,
  AlertCircle,
  Play,
  Pause,
  Send,
  Target,
  TrendingUp,
  Calendar
} from 'lucide-react';

export const TeamMemberDashboard: React.FC = () => {
  const { currentUser, tasks, getTasksByUser, startTask, submitTask } = useWorkflow();
  const [activeTimer, setActiveTimer] = useState<string | null>(null);

  if (!currentUser) return <div>Loading...</div>;

  const myTasks = getTasksByUser(currentUser.id);
  const completedThisWeek = myTasks.filter(t => t.status === 'approved').length;
  const inProgress = myTasks.filter(t => t.status === 'in-progress').length;
  const dueThisWeek = myTasks.filter(t => {
    const due = new Date(t.dueDate);
    const now = new Date();
    const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    return due >= now && due <= weekFromNow;
  }).length;

  const totalHoursThisWeek = myTasks.reduce((sum, task) => sum + (task.timeSpent / 60), 0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'assigned': return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'in-progress': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'submitted': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'revision-requested': return 'bg-red-100 text-red-700 border-red-200';
      case 'approved': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'urgent': return '🔴';
      case 'high': return '🟠';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '⚪';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">{currentUser.name}'s Workspace</h1>
        <p className="text-gray-600 mt-1">Team Member View</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-blue-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Projects</p>
              <p className="text-2xl font-bold">3</p>
            </div>
            <Target className="text-blue-600" size={32} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-yellow-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Tasks Due This Week</p>
              <p className="text-2xl font-bold">{dueThisWeek}</p>
            </div>
            <AlertCircle className="text-yellow-600" size={32} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-purple-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Hours This Week</p>
              <p className="text-2xl font-bold">{totalHoursThisWeek.toFixed(1)}</p>
            </div>
            <Clock className="text-purple-600" size={32} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-green-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Completed This Week</p>
              <p className="text-2xl font-bold">{completedThisWeek}</p>
            </div>
            <CheckCircle className="text-green-600" size={32} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Completed This Week */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <CheckCircle size={20} className="text-green-600" />
            Completed This Week
          </h2>
          <div className="space-y-3">
            {myTasks.filter(t => t.status === 'approved').map(task => (
              <div key={task.id} className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="font-medium text-sm">{task.title}</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-xs text-gray-600">{task.auditArea}</p>
                  <span className="text-xs text-green-600">✓ Approved</span>
                </div>
              </div>
            ))}
            {completedThisWeek === 0 && (
              <div className="text-center py-8 text-gray-400">
                <CheckCircle size={48} className="mx-auto mb-2 opacity-30" />
                <p>No completed tasks this week</p>
              </div>
            )}
          </div>
        </div>

        {/* In Progress */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Clock size={20} className="text-blue-600" />
            In Progress ({inProgress})
          </h2>
          <div className="space-y-4">
            {myTasks.filter(t => t.status === 'in-progress').map(task => (
              <div key={task.id} className="border border-blue-200 bg-blue-50 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span>{getPriorityIcon(task.priority)}</span>
                      <h3 className="font-semibold">{task.title}</h3>
                    </div>
                    <p className="text-sm text-gray-600">{task.description}</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium">65%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }} />
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                  <span className="flex items-center gap-1">
                    <Target size={14} />
                    {task.auditArea}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    Due: {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <TrendingUp size={14} />
                    {(task.timeSpent / 60).toFixed(1)} hrs
                  </span>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  {activeTimer === task.id ? (
                    <button
                      onClick={() => setActiveTimer(null)}
                      className="flex items-center gap-2 px-3 py-1.5 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
                    >
                      <Pause size={14} />
                      Stop Timer
                    </button>
                  ) : (
                    <button
                      onClick={() => setActiveTimer(task.id)}
                      className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                    >
                      <Play size={14} />
                      Start Timer
                    </button>
                  )}
                  <button
                    onClick={() => {
                      const notes = prompt('Add submission notes:');
                      if (notes) submitTask(task.id, [], notes);
                    }}
                    className="flex items-center gap-2 px-3 py-1.5 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
                  >
                    <Send size={14} />
                    Submit for Review
                  </button>
                </div>
              </div>
            ))}
            {inProgress === 0 && (
              <div className="text-center py-12 text-gray-400">
                <Clock size={48} className="mx-auto mb-2 opacity-30" />
                <p>No tasks in progress</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Upcoming Deadlines */}
      <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Calendar size={20} />
          Upcoming Deadlines
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {myTasks
            .filter(t => t.status !== 'approved' && t.status !== 'rejected')
            .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
            .slice(0, 3)
            .map(task => {
              const daysUntilDue = Math.ceil((new Date(task.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
              const isOverdue = daysUntilDue < 0;
              const isUrgent = daysUntilDue <= 2 && daysUntilDue >= 0;

              return (
                <div
                  key={task.id}
                  className={`p-4 rounded-lg border ${
                    isOverdue ? 'bg-red-50 border-red-200' :
                    isUrgent ? 'bg-yellow-50 border-yellow-200' :
                    'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <p className="font-medium">{task.title}</p>
                    {isOverdue && <AlertCircle className="text-red-600" size={20} />}
                    {isUrgent && <Clock className="text-yellow-600" size={20} />}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{task.auditArea}</p>
                  <div className={`text-sm font-medium ${
                    isOverdue ? 'text-red-600' :
                    isUrgent ? 'text-yellow-600' :
                    'text-gray-600'
                  }`}>
                    {isOverdue ? `Overdue by ${Math.abs(daysUntilDue)} days` :
                     isUrgent ? `Due in ${daysUntilDue} days` :
                     `Due: ${new Date(task.dueDate).toLocaleDateString()}`}
                  </div>
                  {task.status === 'assigned' && (
                    <button
                      onClick={() => startTask(task.id)}
                      className="mt-3 w-full px-3 py-1.5 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                    >
                      Start Task
                    </button>
                  )}
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};
