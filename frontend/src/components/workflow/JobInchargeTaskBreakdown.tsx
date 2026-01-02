import React, { useState } from 'react';
import { useWorkflow } from '../../contexts/WorkflowContext';
import { useAuth } from '../../contexts/AuthContext';
import { WorkflowTask, WorkflowUser } from '../../types/workflow';
import { 
  FolderTree, 
  UserPlus, 
  Calendar, 
  Clock, 
  Plus,
  X,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

interface SubtaskFormData {
  title: string;
  description: string;
  assignedTo: string;
  dueDate: string;
  estimatedTime: number;
  priority: 'low' | 'medium' | 'high';
}

const JobInchargeTaskBreakdown: React.FC = () => {
  const { tasks, assignSubtask, getSubtasks, currentProject } = useWorkflow();
  const { user } = useAuth();
  
  const [selectedTask, setSelectedTask] = useState<WorkflowTask | null>(null);
  const [showSubtaskModal, setShowSubtaskModal] = useState(false);
  const [subtaskForm, setSubtaskForm] = useState<SubtaskFormData>({
    title: '',
    description: '',
    assignedTo: '',
    dueDate: '',
    estimatedTime: 1,
    priority: 'medium'
  });

  // Get tasks assigned to current Job Incharge
  const myTasks = tasks.filter(task => 
    task.assignedTo.id === user?.id && 
    !task.parentTaskId &&
    task.status !== 'approved' &&
    task.status !== 'rejected'
  );

  // Get team members for assignment
  const teamMembers = currentProject.team.filter(member => 
    member.role === 'team-member'
  );

  const handleCreateSubtask = () => {
    if (!selectedTask || !subtaskForm.assignedTo) {
      alert('Please select a team member');
      return;
    }

    const assignedTeamMember = teamMembers.find(m => m.id === subtaskForm.assignedTo);
    if (!assignedTeamMember) return;

    assignSubtask(selectedTask.id, {
      title: subtaskForm.title,
      description: subtaskForm.description,
      assignedTo: assignedTeamMember,
      assignedBy: user!,
      dueDate: new Date(subtaskForm.dueDate),
      estimatedTime: subtaskForm.estimatedTime,
      priority: subtaskForm.priority,
      status: 'assigned',
      tags: selectedTask.tags,
      documents: [],
      comments: []
    });

    // Reset form
    setSubtaskForm({
      title: '',
      description: '',
      assignedTo: '',
      dueDate: '',
      estimatedTime: 1,
      priority: 'medium'
    });
    setShowSubtaskModal(false);
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'assigned': 'bg-blue-100 text-blue-800',
      'in-progress': 'bg-yellow-100 text-yellow-800',
      'submitted-to-incharge': 'bg-purple-100 text-purple-800',
      'approved': 'bg-green-100 text-green-800',
      'revision-requested': 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      'high': 'text-red-600',
      'medium': 'text-yellow-600',
      'low': 'text-green-600'
    };
    return colors[priority] || 'text-gray-600';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold mb-2">📋 My Assigned Tasks</h1>
        <p className="text-indigo-100">Break down tasks and assign to team members</p>
      </div>

      {/* Tasks Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {myTasks.map((task) => {
          const subtasks = getSubtasks(task.id);
          const completedSubtasks = subtasks.filter(st => st.status === 'approved').length;
          const progressPercent = subtasks.length > 0 
            ? Math.round((completedSubtasks / subtasks.length) * 100) 
            : 0;

          return (
            <div key={task.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow">
              {/* Task Header */}
              <div className="p-6 border-b">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-bold text-gray-800">{task.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(task.status)}`}>
                    {task.status.replace(/-/g, ' ').toUpperCase()}
                  </span>
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{task.description}</p>

                {/* Scope */}
                {task.scope && (
                  <div className="bg-blue-50 p-3 rounded-md mb-4">
                    <p className="text-xs font-semibold text-blue-800 mb-1">SCOPE:</p>
                    <p className="text-sm text-gray-700">{task.scope}</p>
                  </div>
                )}

                {/* Task Details */}
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>Due: {task.dueDate.toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>{task.estimatedTime}h estimated</span>
                  </div>
                  <div className="flex items-center">
                    <span className={`font-semibold ${getPriorityColor(task.priority)}`}>
                      {task.priority.toUpperCase()} Priority
                    </span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span>{task.documents.length} documents</span>
                  </div>
                </div>
              </div>

              {/* Subtasks Section */}
              <div className="p-6 bg-gray-50">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-gray-800">
                    Subtasks ({subtasks.length})
                  </h4>
                  <button
                    onClick={() => {
                      setSelectedTask(task);
                      setShowSubtaskModal(true);
                    }}
                    className="flex items-center px-3 py-1.5 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add Subtask
                  </button>
                </div>

                {/* Progress Bar */}
                {subtasks.length > 0 && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-semibold text-gray-800">{progressPercent}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full transition-all"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Subtask List */}
                <div className="space-y-2">
                  {subtasks.length === 0 ? (
                    <p className="text-gray-500 text-sm text-center py-4">
                      No subtasks yet. Break this task down for your team.
                    </p>
                  ) : (
                    subtasks.map((subtask) => (
                      <div 
                        key={subtask.id}
                        className="bg-white p-3 rounded-md border border-gray-200 hover:border-indigo-300 transition-colors"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center mb-1">
                              {subtask.status === 'approved' ? (
                                <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                              ) : subtask.status === 'revision-requested' ? (
                                <AlertCircle className="w-4 h-4 text-red-600 mr-2" />
                              ) : (
                                <div className="w-4 h-4 border-2 border-gray-300 rounded-full mr-2" />
                              )}
                              <span className="font-medium text-sm text-gray-800">{subtask.title}</span>
                            </div>
                            <div className="ml-6 text-xs text-gray-600">
                              Assigned to: {subtask.assignedTo.name}
                            </div>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-xs ${getStatusColor(subtask.status)}`}>
                            {subtask.status === 'submitted-to-incharge' ? 'Review' : subtask.status}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {myTasks.length === 0 && (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <FolderTree className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">No Tasks Assigned</h3>
          <p className="text-gray-600">You don't have any tasks assigned yet.</p>
        </div>
      )}

      {/* Subtask Creation Modal */}
      {showSubtaskModal && selectedTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold">Create Subtask</h2>
                <p className="text-indigo-100 text-sm">For: {selectedTask.title}</p>
              </div>
              <button 
                onClick={() => setShowSubtaskModal(false)}
                className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              {/* Subtask Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subtask Title *
                </label>
                <input
                  type="text"
                  value={subtaskForm.title}
                  onChange={(e) => setSubtaskForm({...subtaskForm, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="e.g., Review bank reconciliation statements"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={subtaskForm.description}
                  onChange={(e) => setSubtaskForm({...subtaskForm, description: e.target.value})}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Detailed instructions for the team member..."
                />
              </div>

              {/* Assign To */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Assign To *
                </label>
                <select
                  value={subtaskForm.assignedTo}
                  onChange={(e) => setSubtaskForm({...subtaskForm, assignedTo: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="">Select team member</option>
                  {teamMembers.map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.name} ({member.email})
                    </option>
                  ))}
                </select>
              </div>

              {/* Due Date and Priority */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Due Date *
                  </label>
                  <input
                    type="date"
                    value={subtaskForm.dueDate}
                    onChange={(e) => setSubtaskForm({...subtaskForm, dueDate: e.target.value})}
                    max={selectedTask.dueDate.toISOString().split('T')[0]}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Must be before {selectedTask.dueDate.toLocaleDateString()}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Priority *
                  </label>
                  <select
                    value={subtaskForm.priority}
                    onChange={(e) => setSubtaskForm({...subtaskForm, priority: e.target.value as any})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>

              {/* Estimated Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Estimated Time (hours) *
                </label>
                <input
                  type="number"
                  min="1"
                  max={selectedTask.estimatedTime || 100}
                  value={subtaskForm.estimatedTime}
                  onChange={(e) => setSubtaskForm({...subtaskForm, estimatedTime: parseInt(e.target.value) || 1})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-3">
              <button
                onClick={() => setShowSubtaskModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateSubtask}
                disabled={!subtaskForm.title || !subtaskForm.assignedTo || !subtaskForm.dueDate}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Subtask
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobInchargeTaskBreakdown;
