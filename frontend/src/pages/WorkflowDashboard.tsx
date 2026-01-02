import React, { useState } from 'react';
import { useWorkflow } from '../contexts/WorkflowContext';
import { useAuth } from '../contexts/AuthContext';
import { TaskAssignmentForm } from '../components/tasks/TaskAssignmentForm';
import JobInchargeTaskBreakdown from '../components/workflow/JobInchargeTaskBreakdown';
import ReviewTaskModal from '../components/workflow/ReviewTaskModal';
import {
  CheckCircle,
  Clock,
  AlertCircle,
  Upload,
  FileText,
  Users,
  Target,
  TrendingUp,
  MessageSquare,
  FolderOpen,
  Play,
  Send,
  Plus,
  Eye
} from 'lucide-react';

const WorkflowDashboard: React.FC = () => {
  const { user } = useAuth();
  const {
    currentUser,
    currentProject,
    tasks,
    clientRequests,
    startTask,
    submitToIncharge,
    getTasksByUser,
    getTasksForReview,
    canAccessFolder
  } = useWorkflow();

  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [reviewNotes, setReviewNotes] = useState('');
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [selectedTaskForReview, setSelectedTaskForReview] = useState<any>(null);

  if (!currentUser || !currentProject) {
    return <div>Loading...</div>;
  }

  // Determine user role and get appropriate tasks
  const myTasks = getTasksByUser(currentUser.id);
  const isJobIncharge = currentUser.role === 'job-incharge';
  const isManager = currentUser.role === 'manager';
  const isPartner = currentUser.role === 'partner';
  const isClient = currentUser.role === 'client';
  const isTeamMember = currentUser.role === 'team-member';

  // Get tasks for review based on role
  let tasksForReview: any[] = [];
  let reviewLevel: 'job-incharge' | 'manager' | 'partner' | null = null;
  
  if (isJobIncharge) {
    tasksForReview = getTasksForReview(currentUser.id, 'job-incharge');
    reviewLevel = 'job-incharge';
  } else if (isManager) {
    tasksForReview = getTasksForReview(currentUser.id, 'manager');
    reviewLevel = 'manager';
  } else if (isPartner) {
    tasksForReview = getTasksForReview(currentUser.id, 'partner');
    reviewLevel = 'partner';
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'assigned': return 'bg-gray-100 text-gray-700';
      case 'in-progress': return 'bg-blue-100 text-blue-700';
      case 'submitted': return 'bg-yellow-100 text-yellow-700';
      case 'under-review': return 'bg-purple-100 text-purple-700';
      case 'approved': return 'bg-green-100 text-green-700';
      case 'rejected': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'text-red-600';
      case 'high': return 'text-orange-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Audit Workflow</h1>
        <p className="text-gray-600 mt-1">
          {currentProject.name} • {currentUser.name} ({currentUser.role})
        </p>
      </div>

      {/* Project Progress */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold">{currentProject.name}</h2>
            <p className="text-sm text-gray-600">Status: {currentProject.status}</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-blue-600">{currentProject.progress}%</div>
            <p className="text-sm text-gray-600">Complete</p>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-blue-600 h-3 rounded-full transition-all"
            style={{ width: `${currentProject.progress}%` }}
          />
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Tasks</p>
              <p className="text-2xl font-bold">{tasks.length}</p>
            </div>
            <Target className="text-blue-600" size={32} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">In Progress</p>
              <p className="text-2xl font-bold">
                {tasks.filter(t => t.status === 'in-progress').length}
              </p>
            </div>
            <Clock className="text-yellow-600" size={32} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pending Review</p>
              <p className="text-2xl font-bold">
                {tasks.filter(t => t.status === 'submitted-to-incharge' || t.status === 'submitted-to-manager' || t.status === 'submitted-to-partner').length}
              </p>
            </div>
            <AlertCircle className="text-orange-600" size={32} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Completed</p>
              <p className="text-2xl font-bold">
                {tasks.filter(t => t.status === 'approved').length}
              </p>
            </div>
            <CheckCircle className="text-green-600" size={32} />
          </div>
        </div>
      </div>

      {/* Job Incharge View - Task Breakdown System */}
      {isJobIncharge && (
        <div className="mb-6">
          <JobInchargeTaskBreakdown />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - My Tasks (Team Member View) */}
        {isTeamMember && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Target size={20} />
              My Assigned Tasks
            </h2>

            {myTasks.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Target size={48} className="mx-auto mb-4 opacity-30" />
                <p>No tasks assigned yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {myTasks.map(task => (
                  <div
                    key={task.id}
                    className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{task.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(task.status)}`}>
                        {task.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <span className="flex items-center gap-1">
                        <FileText size={14} />
                        {task.auditArea}
                      </span>
                      <span className={`flex items-center gap-1 ${getPriorityColor(task.priority)}`}>
                        <AlertCircle size={14} />
                        {task.priority}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      {task.status === 'assigned' && (
                        <button
                          onClick={() => startTask(task.id)}
                          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                        >
                          <Play size={16} />
                          Start Task
                        </button>
                      )}

                      {task.status === 'in-progress' && (
                        <button
                          onClick={() => {
                            const notes = prompt('Add submission notes (optional):');
                            submitToIncharge(task.id, notes || undefined);
                          }}
                          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                        >
                          <Send size={16} />
                          Submit for Review
                        </button>
                      )}

                      {task.status === 'rejected' && (
                        <div className="text-sm text-red-600">
                          <p>❌ Rejected: {task.reviewNotes}</p>
                          <button
                            onClick={() => startTask(task.id)}
                            className="mt-2 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                          >
                            Revise & Resubmit
                          </button>
                        </div>
                      )}

                      {task.status === 'approved' && (
                        <div className="text-sm text-green-600 flex items-center gap-2">
                          <CheckCircle size={16} />
                          <span>✓ Approved by {task.assignedBy.name}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Right Column - Tasks for Review (Manager/Partner View) */}
        {(isManager || isPartner) && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <AlertCircle size={20} />
                {isPartner ? 'Tasks for Final Approval' : 'Tasks Pending Review'}
              </h2>
              {isManager && (
                <button
                  onClick={() => setShowTaskForm(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus size={16} />
                  Create Task
                </button>
              )}
            </div>

            {tasksForReview.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <CheckCircle size={48} className="mx-auto mb-4 opacity-30" />
                <p>No tasks pending review</p>
              </div>
            ) : (
              <div className="space-y-4">
                {tasksForReview.map(task => (
                  <div
                    key={task.id}
                    className="border border-yellow-200 bg-yellow-50 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => {
                      setSelectedTaskForReview(task);
                      setShowReviewModal(true);
                    }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{task.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">
                          Submitted by {task.assignedTo.name}
                        </p>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800">
                        REVIEW
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <span>{task.auditArea}</span>
                      <span>Submitted: {task.submittedAt && new Date(task.submittedAt).toLocaleDateString()}</span>
                    </div>

                    <button
                      className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm"
                    >
                      <Eye size={16} />
                      Review Task
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Previous Old Review Section - Remove old review logic */}
        {false && isManager && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <AlertCircle size={20} />
                Tasks Pending Review
              </h2>
              <button
                onClick={() => setShowTaskForm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus size={16} />
                Create Task
              </button>
            </div>

            {tasksForReview.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <CheckCircle size={48} className="mx-auto mb-4 opacity-30" />
                <p>No tasks pending review</p>
              </div>
            ) : (
              <div className="space-y-4">
                {tasksForReview.map(task => (
                  <div
                    key={task.id}
                    className="border border-yellow-200 bg-yellow-50 rounded-lg p-4"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{task.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">
                          Submitted by {task.assignedTo.name}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <span>{task.auditArea}</span>
                      <span>Submitted: {task.submittedAt && new Date(task.submittedAt).toLocaleDateString()}</span>
                    </div>

                    {/* Use Review Modal */}
                    <button
                      onClick={() => {
                        setSelectedTaskForReview(task);
                        setShowReviewModal(true);
                      }}
                      className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm w-full justify-center"
                    >
                      <Eye size={16} />
                      Review Task
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Client View - Document Requests */}
        {isClient && (
          <div className="bg-white rounded-lg shadow-sm p-6 lg:col-span-2">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Upload size={20} />
              Document Requests
            </h2>

            {clientRequests.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <FileText size={48} className="mx-auto mb-4 opacity-30" />
                <p>No document requests at this time</p>
              </div>
            ) : (
              <div className="space-y-4">
                {clientRequests.map(request => (
                  <div
                    key={request.id}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{request.title}</h3>
                        <p className="text-sm text-gray-600 mt-1">{request.description}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(request.status)}`}>
                        {request.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        Due: {new Date(request.dueDate).toLocaleDateString()}
                      </span>
                    </div>

                    {request.status === 'pending' && (
                      <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                        <Upload size={16} />
                        Upload Documents
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Project Folders */}
        <div className="bg-white rounded-lg shadow-sm p-6 lg:col-span-2">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <FolderOpen size={20} />
            Project Folders
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentProject.folders.map(folder => {
              const hasAccess = canAccessFolder(folder.id, currentUser.id);
              
              return (
                <div
                  key={folder.id}
                  className={`border rounded-lg p-4 ${
                    hasAccess 
                      ? 'border-gray-200 hover:border-blue-300 cursor-pointer' 
                      : 'border-gray-100 opacity-50 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{folder.icon}</span>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{folder.name}</h3>
                      <p className="text-sm text-gray-600">
                        {folder.documents.length} documents
                      </p>
                    </div>
                    {hasAccess && (
                      <button className="p-2 hover:bg-gray-100 rounded">
                        <FolderOpen size={20} className="text-blue-600" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team Members */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Users size={20} />
            Team
          </h2>

          <div className="space-y-3">
            {[currentProject.manager, ...currentProject.team].map(member => (
              <div key={member.id} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                  {member.avatar}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{member.name}</p>
                  <p className="text-sm text-gray-600 capitalize">{member.role}</p>
                </div>
                {member.id === currentUser.id && (
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">You</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <TrendingUp size={20} />
            Quick Stats
          </h2>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Tasks Completed</span>
                <span className="font-semibold">
                  {tasks.filter(t => t.status === 'approved').length} / {tasks.length}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-600 h-2 rounded-full"
                  style={{ 
                    width: `${tasks.length > 0 ? (tasks.filter(t => t.status === 'approved').length / tasks.length) * 100 : 0}%` 
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">On-Time Completion</span>
                <span className="font-semibold">95%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '95%' }} />
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-2">Time Spent This Week</p>
              <p className="text-3xl font-bold text-gray-900">24.5 hrs</p>
            </div>
          </div>
        </div>
      </div>

      {/* Task Assignment Form Modal */}
      {showTaskForm && (
        <TaskAssignmentForm
          onClose={() => setShowTaskForm(false)}
          onSubmit={() => setShowTaskForm(false)}
        />
      )}

      {/* Review Task Modal */}
      {showReviewModal && selectedTaskForReview && reviewLevel && (
        <ReviewTaskModal
          task={selectedTaskForReview}
          level={reviewLevel}
          onClose={() => {
            setShowReviewModal(false);
            setSelectedTaskForReview(null);
          }}
        />
      )}
    </div>
  );
};

export default WorkflowDashboard;
