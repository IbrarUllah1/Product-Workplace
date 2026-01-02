import React, { useState } from 'react';
import { Target, Clock, CheckCircle, AlertCircle, PlayCircle, Upload, FileText, User, Award } from 'lucide-react';
import type { TaskAssignment } from '../../types/firmManagement';

interface TeamMemberWorkspaceProps {
  teamMemberId: string;
  teamMemberName: string;
  teamMemberRole: string;
}

type TaskFilter = 'all' | 'pending' | 'in-progress' | 'submitted' | 'revision';

const TeamMemberWorkspace: React.FC<TeamMemberWorkspaceProps> = ({
  teamMemberId,
  teamMemberName,
  teamMemberRole
}) => {
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [selectedTask, setSelectedTask] = useState<TaskAssignment | null>(null);
  const [workHours, setWorkHours] = useState('');
  const [workNotes, setWorkNotes] = useState('');

  // Mock data - replace with actual data from context/API
  const [tasks, setTasks] = useState<TaskAssignment[]>([
    {
      id: 'TASK-2025-12-003',
      projectId: 'ABC-2025-Q4-AUD-001',
      projectName: 'ABC Corp Q4 2025 Financial Audit',
      taskName: 'Cash and Bank Reconciliation',
      description: 'Reconcile all cash and bank accounts as of December 31, 2025',
      assignedBy: 'JI-001',
      assignedByName: 'David Martinez',
      assignedTo: teamMemberId,
      assignedToName: teamMemberName,
      assignedToRole: 'junior-auditor',
      assignedAt: new Date('2025-12-15'),
      deadline: new Date('2025-12-27'),
      priority: 'high',
      estimatedHours: 10,
      status: 'in-progress',
      hoursSpent: 4.5
    },
    {
      id: 'TASK-2025-12-004',
      projectId: 'DEF-2025-Q4-AUD-003',
      projectName: 'DEF Inc Annual Audit 2025',
      taskName: 'Accounts Receivable Testing',
      description: 'Perform substantive testing on accounts receivable balances',
      assignedBy: 'JI-001',
      assignedByName: 'David Martinez',
      assignedTo: teamMemberId,
      assignedToName: teamMemberName,
      assignedToRole: 'junior-auditor',
      assignedAt: new Date('2025-12-18'),
      deadline: new Date('2025-12-29'),
      priority: 'medium',
      estimatedHours: 8,
      status: 'accepted'
    },
    {
      id: 'TASK-2025-12-005',
      projectId: 'GHI-2025-Q4-AUD-004',
      projectName: 'GHI Corp Q4 Review',
      taskName: 'Fixed Assets Verification',
      description: 'Verify existence and valuation of fixed assets',
      assignedBy: 'JI-002',
      assignedByName: 'Sarah Chen',
      assignedTo: teamMemberId,
      assignedToName: teamMemberName,
      assignedToRole: 'junior-auditor',
      assignedAt: new Date('2025-12-10'),
      deadline: new Date('2025-12-24'),
      priority: 'medium',
      estimatedHours: 6,
      status: 'submitted',
      hoursSpent: 6.5,
      submittedAt: new Date('2025-12-23')
    }
  ]);

  const handleStartTask = (taskId: string) => {
    setTasks(prev => prev.map(task =>
      task.id === taskId ? { ...task, status: 'in-progress' as any, startedAt: new Date() } : task
    ));
    alert('✅ Task started! You can now track time and add work notes.');
  };

  const handleSubmitTask = () => {
    if (!selectedTask) return;
    
    if (!workHours || parseFloat(workHours) <= 0) {
      alert('Please enter the hours you spent on this task');
      return;
    }

    setTasks(prev => prev.map(task =>
      task.id === selectedTask.id ? {
        ...task,
        status: 'submitted' as any,
        hoursSpent: parseFloat(workHours),
        submittedAt: new Date(),
        workNotes
      } : task
    ));

    alert(`✅ Task submitted for review! ${selectedTask.assignedByName} will be notified.`);
    setSelectedTask(null);
    setWorkHours('');
    setWorkNotes('');
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    if (filter === 'pending') return task.status === 'pending' || task.status === 'accepted';
    if (filter === 'in-progress') return task.status === 'in-progress';
    if (filter === 'submitted') return task.status === 'submitted';
    if (filter === 'revision') return task.status === 'revision-requested';
    return true;
  });

  const stats = {
    pending: tasks.filter(t => t.status === 'pending' || t.status === 'accepted').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    submitted: tasks.filter(t => t.status === 'submitted').length,
    totalHours: tasks.reduce((sum, t) => sum + (t.hoursSpent || 0), 0)
  };

  const getDaysUntilDeadline = (deadline: Date): number => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const deadlineDate = new Date(deadline);
    deadlineDate.setHours(0, 0, 0, 0);
    const diffTime = deadlineDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      urgent: 'border-red-500',
      high: 'border-orange-500',
      medium: 'border-yellow-500',
      low: 'border-blue-500'
    };
    return colors[priority as keyof typeof colors];
  };

  const getStatusBadge = (status: string) => {
    const configs = {
      'pending': { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Pending Response' },
      'accepted': { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Ready to Start' },
      'in-progress': { bg: 'bg-purple-100', text: 'text-purple-800', label: 'In Progress' },
      'submitted': { bg: 'bg-green-100', text: 'text-green-800', label: 'Submitted' },
      'revision-requested': { bg: 'bg-orange-100', text: 'text-orange-800', label: 'Revision Needed' },
      'approved': { bg: 'bg-emerald-100', text: 'text-emerald-800', label: 'Approved' }
    };
    const config = configs[status as keyof typeof configs] || configs.pending;
    return (
      <span className={`px-3 py-1 ${config.bg} ${config.text} text-xs font-semibold rounded-full`}>
        {config.label}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg shadow-lg p-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
              <Target size={28} />
              My Workspace
            </h1>
            <p className="text-indigo-100">Welcome back, {teamMemberName}!</p>
            <p className="text-sm text-indigo-200 mt-1">Role: {teamMemberRole}</p>
          </div>
          <div className="text-right">
            <div className="bg-white bg-opacity-20 rounded-lg px-4 py-2">
              <p className="text-3xl font-bold">{stats.inProgress}</p>
              <p className="text-xs text-indigo-100">Active Tasks</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pending</p>
              <p className="text-3xl font-bold text-blue-600">{stats.pending}</p>
            </div>
            <Clock className="text-blue-600" size={32} />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">In Progress</p>
              <p className="text-3xl font-bold text-purple-600">{stats.inProgress}</p>
            </div>
            <PlayCircle className="text-purple-600" size={32} />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Submitted</p>
              <p className="text-3xl font-bold text-green-600">{stats.submitted}</p>
            </div>
            <CheckCircle className="text-green-600" size={32} />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Hours Logged</p>
              <p className="text-3xl font-bold text-orange-600">{stats.totalHours}</p>
            </div>
            <Award className="text-orange-600" size={32} />
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Tasks ({tasks.length})
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'pending'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Pending ({stats.pending})
          </button>
          <button
            onClick={() => setFilter('in-progress')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'in-progress'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            In Progress ({stats.inProgress})
          </button>
          <button
            onClick={() => setFilter('submitted')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'submitted'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Submitted ({stats.submitted})
          </button>
          <button
            onClick={() => setFilter('revision')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'revision'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Needs Revision
          </button>
        </div>
      </div>

      {/* Tasks List */}
      <div className="space-y-4">
        {filteredTasks.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <CheckCircle className="mx-auto text-gray-400 mb-4" size={64} />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Tasks Found</h3>
            <p className="text-gray-600">
              {filter === 'all'
                ? 'You have no tasks assigned yet.'
                : `No tasks in "${filter}" status.`}
            </p>
          </div>
        ) : (
          filteredTasks.map((task) => {
            const daysLeft = getDaysUntilDeadline(task.deadline);
            const isOverdue = daysLeft < 0;
            const isUrgent = daysLeft <= 2 && daysLeft >= 0;
            
            return (
              <div
                key={task.id}
                className={`bg-white rounded-lg shadow-sm border-l-4 ${getPriorityColor(task.priority)} overflow-hidden`}
              >
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {getStatusBadge(task.status)}
                        {isOverdue && (
                          <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-semibold rounded">
                            ⚠️ OVERDUE
                          </span>
                        )}
                        {isUrgent && (
                          <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs font-semibold rounded">
                            🔥 DUE SOON
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {task.taskName}
                      </h3>
                      <p className="text-sm text-gray-600">{task.projectName}</p>
                      <p className="text-xs text-gray-500 font-mono mt-1">
                        {task.id} • Assigned by {task.assignedByName}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-700 mb-4">{task.description}</p>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Deadline</p>
                      <p className={`font-semibold ${isOverdue || isUrgent ? 'text-red-600' : 'text-gray-900'}`}>
                        {task.deadline.toLocaleDateString()}
                      </p>
                      <p className={`text-xs ${isOverdue ? 'text-red-600' : 'text-gray-500'}`}>
                        {daysLeft > 0 ? `${daysLeft} days left` : daysLeft === 0 ? 'Due today' : `${Math.abs(daysLeft)} days overdue`}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Estimated</p>
                      <p className="font-semibold text-gray-900">{task.estimatedHours}h</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Spent</p>
                      <p className="font-semibold text-purple-600">{task.hoursSpent || 0}h</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Remaining</p>
                      <p className="font-semibold text-blue-600">
                        {task.estimatedHours - (task.hoursSpent || 0)}h
                      </p>
                    </div>
                  </div>

                  {/* Specific Instructions */}
                  {task.specificInstructions && (
                    <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-sm font-semibold text-blue-900 mb-1">
                        📋 Instructions:
                      </p>
                      <p className="text-sm text-blue-800">{task.specificInstructions}</p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    {(task.status === 'pending' || task.status === 'accepted') && (
                      <button
                        onClick={() => handleStartTask(task.id)}
                        className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium flex items-center justify-center gap-2"
                      >
                        <PlayCircle size={20} />
                        Start Task
                      </button>
                    )}
                    
                    {task.status === 'in-progress' && (
                      <>
                        <button
                          onClick={() => setSelectedTask(task)}
                          className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium flex items-center justify-center gap-2"
                        >
                          <Upload size={20} />
                          Submit for Review
                        </button>
                        <button className="px-4 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium">
                          <Clock size={20} />
                        </button>
                      </>
                    )}

                    {task.status === 'submitted' && (
                      <div className="flex-1 px-4 py-3 bg-green-50 border border-green-200 rounded-lg text-center">
                        <p className="text-sm text-green-800 font-medium">
                          ✅ Submitted on {task.submittedAt?.toLocaleDateString()}
                        </p>
                        <p className="text-xs text-green-600">Waiting for review...</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Submit Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full">
            <div className="bg-green-600 text-white p-6 rounded-t-lg">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Upload size={28} />
                Submit Task for Review
              </h2>
              <p className="text-sm text-green-100 mt-1">{selectedTask.taskName}</p>
            </div>

            <div className="p-6 space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm text-green-900">
                  You're about to submit this task to <strong>{selectedTask.assignedByName}</strong> for review.
                  They will be notified and can approve your work or request revisions.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hours Spent on This Task *
                </label>
                <input
                  type="number"
                  step="0.5"
                  min="0.5"
                  value={workHours}
                  onChange={(e) => setWorkHours(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="e.g., 8.5"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Estimated: {selectedTask.estimatedHours}h
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Work Notes (Optional)
                </label>
                <textarea
                  value={workNotes}
                  onChange={(e) => setWorkNotes(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="Describe what you completed, any challenges faced, or important findings..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Work Papers
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="mx-auto text-gray-400 mb-2" size={32} />
                  <p className="text-sm text-gray-600 mb-2">
                    Upload completed work, documentation, or evidence
                  </p>
                  <input type="file" multiple className="hidden" id="work-papers" />
                  <label
                    htmlFor="work-papers"
                    className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 cursor-pointer inline-block"
                  >
                    Choose Files
                  </label>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setSelectedTask(null);
                    setWorkHours('');
                    setWorkNotes('');
                  }}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitTask}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
                >
                  Submit for Review
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamMemberWorkspace;
