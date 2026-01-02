import React, { useState } from 'react';
import {
  CheckSquare,
  Clock,
  Upload,
  FileText,
  Play,
  Pause,
  CheckCircle,
  AlertCircle,
  TrendingUp
} from 'lucide-react';
import { useRole } from '../../contexts/RoleContext';

export const AuditorDashboard: React.FC = () => {
  const { currentUser } = useRole();
  const [activeTimer, setActiveTimer] = useState<string | null>(null);

  // Mock data - only assigned tasks
  const myTasks = [
    {
      id: '1',
      title: 'Test accounts receivable aging',
      project: 'ABC Corp Q4 2025',
      dueDate: new Date('2025-12-24'),
      status: 'in-progress' as const,
      priority: 'high' as const,
      estimatedHours: 8,
      actualHours: 5,
      progress: 65,
    },
    {
      id: '2',
      title: 'Review revenue recognition procedures',
      project: 'ABC Corp Q4 2025',
      dueDate: new Date('2025-12-26'),
      status: 'todo' as const,
      priority: 'medium' as const,
      estimatedHours: 6,
      actualHours: 0,
      progress: 0,
    },
    {
      id: '3',
      title: 'Complete cash testing workpapers',
      project: 'XYZ Industries Q4 2025',
      dueDate: new Date('2025-12-25'),
      status: 'review' as const,
      priority: 'high' as const,
      estimatedHours: 4,
      actualHours: 4,
      progress: 100,
    },
  ];

  const timeToday = {
    logged: 5.5,
    target: 8,
  };

  const recentWorkpapers = [
    {
      id: '1',
      name: 'AR_Aging_Analysis_Dec2025.xlsx',
      uploadedAt: new Date('2025-12-23T14:30:00'),
      status: 'pending-review' as const,
    },
    {
      id: '2',
      name: 'Cash_Testing_Procedures.pdf',
      uploadedAt: new Date('2025-12-23T11:15:00'),
      status: 'approved' as const,
    },
  ];

  const startTimer = (taskId: string) => {
    setActiveTimer(taskId);
    console.log(`Started timer for task ${taskId}`);
  };

  const stopTimer = () => {
    console.log(`Stopped timer for task ${activeTimer}`);
    setActiveTimer(null);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'in-progress':
        return <Play className="w-5 h-5 text-blue-600" />;
      case 'review':
        return <AlertCircle className="w-5 h-5 text-purple-600" />;
      default:
        return <CheckSquare className="w-5 h-5 text-gray-400" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500 bg-red-50';
      case 'medium':
        return 'border-l-yellow-500 bg-yellow-50';
      default:
        return 'border-l-blue-500 bg-blue-50';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Welcome, {currentUser?.name}
        </h1>
        <p className="text-gray-600">Your assigned tasks and workpapers</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <CheckSquare className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">
              {myTasks.filter(t => t.status !== 'completed').length}
            </span>
          </div>
          <p className="text-sm text-gray-600">Active Tasks</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8 text-green-600" />
            <span className="text-2xl font-bold text-gray-900">
              {timeToday.logged}h
            </span>
          </div>
          <p className="text-sm text-gray-600">Hours Today</p>
          <div className="mt-2 w-full bg-gray-200 rounded-full h-1.5">
            <div
              className="bg-green-600 rounded-full h-1.5"
              style={{ width: `${(timeToday.logged / timeToday.target) * 100}%` }}
            />
          </div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <FileText className="w-8 h-8 text-purple-600" />
            <span className="text-2xl font-bold text-gray-900">
              {recentWorkpapers.length}
            </span>
          </div>
          <p className="text-sm text-gray-600">Workpapers Uploaded</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-orange-600" />
            <span className="text-2xl font-bold text-gray-900">
              {Math.round(myTasks.reduce((sum, t) => sum + t.progress, 0) / myTasks.length)}%
            </span>
          </div>
          <p className="text-sm text-gray-600">Avg Progress</p>
        </div>
      </div>

      {/* My Tasks Section */}
      <div className="bg-white rounded-lg shadow-sm mb-6">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">My Assigned Tasks</h2>
            <span className="text-sm text-gray-600">
              {myTasks.filter(t => t.status !== 'completed').length} active
            </span>
          </div>
        </div>
        <div className="p-6 space-y-4">
          {myTasks.map((task) => {
            const isTimerActive = activeTimer === task.id;
            const daysUntilDue = Math.ceil((task.dueDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
            
            return (
              <div
                key={task.id}
                className={`border-l-4 rounded-lg p-4 ${getPriorityColor(task.priority)}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3 flex-1">
                    {getStatusIcon(task.status)}
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 mb-1">{task.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{task.project}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Due: {task.dueDate.toLocaleDateString()} ({daysUntilDue}d)
                        </span>
                        <span>
                          {task.actualHours}h / {task.estimatedHours}h
                        </span>
                        <span className={`px-2 py-0.5 rounded font-medium ${
                          task.priority === 'high' ? 'bg-red-100 text-red-700' :
                          task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {task.priority}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {task.status !== 'review' && task.status !== 'completed' && (
                      <button
                        onClick={() => isTimerActive ? stopTimer() : startTimer(task.id)}
                        className={`flex items-center gap-1 px-3 py-1 rounded transition-colors ${
                          isTimerActive
                            ? 'bg-red-600 text-white hover:bg-red-700'
                            : 'bg-green-600 text-white hover:bg-green-700'
                        }`}
                      >
                        {isTimerActive ? (
                          <>
                            <Pause className="w-3 h-3" />
                            <span className="text-xs">Stop</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3 h-3" />
                            <span className="text-xs">Start</span>
                          </>
                        )}
                      </button>
                    )}
                    {task.status === 'in-progress' && task.progress > 80 && (
                      <button className="px-3 py-1 bg-purple-600 text-white rounded text-xs hover:bg-purple-700 transition-colors">
                        Submit for Review
                      </button>
                    )}
                  </div>
                </div>

                {/* Progress Bar */}
                {task.status !== 'completed' && (
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>{task.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`rounded-full h-2 ${
                          task.progress < 30 ? 'bg-red-500' :
                          task.progress < 70 ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: `${task.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Workpapers Section */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Recent Workpapers</h2>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
              <Upload className="w-4 h-4" />
              Upload Workpaper
            </button>
          </div>
        </div>
        <div className="p-6 space-y-3">
          {recentWorkpapers.map((workpaper) => (
            <div key={workpaper.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">{workpaper.name}</p>
                  <p className="text-xs text-gray-500">
                    Uploaded {workpaper.uploadedAt.toLocaleDateString()} at {workpaper.uploadedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
              <span className={`px-3 py-1 text-xs font-medium rounded ${
                workpaper.status === 'approved'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-yellow-100 text-yellow-700'
              }`}>
                {workpaper.status === 'approved' ? '✓ Approved' : '⏳ Pending Review'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Info Banner */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">
          <strong>Note:</strong> You can only view and work on tasks assigned to you. 
          Submit completed work for manager review using the "Submit for Review" button.
        </p>
      </div>
    </div>
  );
};
