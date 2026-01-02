import React, { useState } from 'react';
import {
  Plus, Users, Calendar, Clock, AlertCircle, Tag, FileText,
  Send, ChevronDown, Search, Filter, TrendingUp, CheckCircle, X
} from 'lucide-react';
import {
  TaskAssignment,
  TeamMember,
  TaskPriority,
  DocumentReference
} from '../../types/taskWorkflow';

export const ManagerTaskAssignment: React.FC = () => {
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [assignments, setAssignments] = useState<TaskAssignment[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Form state
  const [formData, setFormData] = useState({
    taskName: '',
    description: '',
    auditArea: '',
    assignedTo: '',
    priority: 'medium' as TaskPriority,
    dueDate: '',
    bufferDays: 2,
    estimatedHours: 8,
    specialInstructions: '',
    tags: [] as string[],
    referenceDocuments: [] as DocumentReference[]
  });

  // Mock team members
  const teamMembers: TeamMember[] = [
    {
      id: '1',
      name: 'Sarah Johnson',
      email: 'sarah@audit.com',
      role: 'auditor',
      availability: {
        status: 'available',
        currentTasks: 3,
        hoursThisWeek: 28,
        utilization: 70
      },
      skills: ['Financial Statements', 'Revenue', 'Cash'],
      currentWorkload: 28,
      maxCapacity: 40
    },
    {
      id: '2',
      name: 'Mike Chen',
      email: 'mike@audit.com',
      role: 'senior',
      availability: {
        status: 'busy',
        currentTasks: 5,
        hoursThisWeek: 38,
        utilization: 95
      },
      skills: ['Accounts Receivable', 'Inventory', 'Controls'],
      currentWorkload: 38,
      maxCapacity: 40
    },
    {
      id: '3',
      name: 'Emily Davis',
      email: 'emily@audit.com',
      role: 'auditor',
      availability: {
        status: 'available',
        currentTasks: 2,
        hoursThisWeek: 20,
        utilization: 50
      },
      skills: ['Inventory', 'Fixed Assets', 'Payables'],
      currentWorkload: 20,
      maxCapacity: 40
    }
  ];

  const auditAreas = [
    'Cash & Bank',
    'Accounts Receivable',
    'Inventory',
    'Fixed Assets',
    'Accounts Payable',
    'Accruals',
    'Revenue Recognition',
    'Expenses',
    'Tax Compliance'
  ];

  const handleCreateAssignment = () => {
    const selectedMember = teamMembers.find(m => m.id === formData.assignedTo);
    if (!selectedMember) return;

    const newAssignment: TaskAssignment = {
      id: `task-${Date.now()}`,
      taskName: formData.taskName,
      description: formData.description,
      auditArea: formData.auditArea,
      assignedTo: selectedMember,
      assignedBy: {
        id: 'mgr-1',
        name: 'John Parker',
        email: 'john@audit.com',
        role: 'manager',
        availability: {
          status: 'available',
          currentTasks: 0,
          hoursThisWeek: 35,
          utilization: 88
        },
        skills: [],
        currentWorkload: 35,
        maxCapacity: 40
      },
      priority: formData.priority,
      dueDate: new Date(formData.dueDate),
      bufferDays: formData.bufferDays,
      estimatedHours: formData.estimatedHours,
      status: 'assigned',
      referenceDocuments: formData.referenceDocuments,
      specialInstructions: formData.specialInstructions,
      dependencies: [],
      tags: formData.tags,
      createdAt: new Date(),
      assignedAt: new Date()
    };

    setAssignments([...assignments, newAssignment]);
    setShowAssignmentModal(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      taskName: '',
      description: '',
      auditArea: '',
      assignedTo: '',
      priority: 'medium',
      dueDate: '',
      bufferDays: 2,
      estimatedHours: 8,
      specialInstructions: '',
      tags: [],
      referenceDocuments: []
    });
  };

  const getStatusColor = (status: string) => {
    const colors = {
      'assigned': 'bg-blue-100 text-blue-700',
      'in-progress': 'bg-yellow-100 text-yellow-700',
      'submitted': 'bg-purple-100 text-purple-700',
      'completed': 'bg-green-100 text-green-700',
      'blocked': 'bg-red-100 text-red-700'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-700';
  };

  const getPriorityColor = (priority: TaskPriority) => {
    const colors = {
      urgent: 'text-red-600 bg-red-50 border-red-200',
      high: 'text-orange-600 bg-orange-50 border-orange-200',
      medium: 'text-yellow-600 bg-yellow-50 border-yellow-200',
      low: 'text-blue-600 bg-blue-50 border-blue-200'
    };
    return colors[priority];
  };

  const getAvailabilityColor = (utilization: number) => {
    if (utilization >= 90) return 'text-red-600';
    if (utilization >= 75) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Task Assignment</h1>
            <p className="text-gray-600 mt-1">Assign audit tasks to team members</p>
          </div>
          <button
            onClick={() => setShowAssignmentModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            <Plus className="w-4 h-4" />
            New Assignment
          </button>
        </div>

        {/* Filters */}
        <div className="flex gap-4 mt-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="assigned">Assigned</option>
            <option value="in-progress">In Progress</option>
            <option value="submitted">Submitted</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Assignments List */}
      <div className="flex-1 overflow-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {assignments.map(assignment => (
            <div key={assignment.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">{assignment.taskName}</h3>
                  <p className="text-sm text-gray-600">{assignment.auditArea}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(assignment.priority)}`}>
                  {assignment.priority.toUpperCase()}
                </span>
              </div>

              <p className="text-sm text-gray-700 mb-3">{assignment.description}</p>

              <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2 text-sm">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700">{assignment.assignedTo.name}</span>
                  <span className={`text-xs font-medium ${getAvailabilityColor(assignment.assignedTo.availability.utilization)}`}>
                    ({assignment.assignedTo.availability.utilization}% utilized)
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700">Due: {assignment.dueDate.toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700">{assignment.estimatedHours} hours estimated</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(assignment.status)}`}>
                  {assignment.status.replace('-', ' ').toUpperCase()}
                </span>
                <div className="flex gap-2">
                  <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                    View Details
                  </button>
                  <button className="text-sm text-gray-600 hover:text-gray-700 font-medium">
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {assignments.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No tasks assigned yet</p>
            <p className="text-gray-400 text-sm mt-1">Create your first task assignment</p>
          </div>
        )}
      </div>

      {/* Assignment Modal */}
      {showAssignmentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Create Task Assignment</h2>
              <button
                onClick={() => setShowAssignmentModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Task Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Task Name *
                </label>
                <input
                  type="text"
                  value={formData.taskName}
                  onChange={(e) => setFormData({ ...formData, taskName: e.target.value })}
                  placeholder="e.g., Test of Controls - Revenue Recognition"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  placeholder="Describe the task objectives and scope..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Audit Area & Priority */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Audit Area *
                  </label>
                  <select
                    value={formData.auditArea}
                    onChange={(e) => setFormData({ ...formData, auditArea: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select audit area...</option>
                    {auditAreas.map(area => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Priority *
                  </label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value as TaskPriority })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              </div>

              {/* Team Member Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Assign To *
                </label>
                <div className="space-y-2">
                  {teamMembers.map(member => (
                    <div
                      key={member.id}
                      onClick={() => setFormData({ ...formData, assignedTo: member.id })}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        formData.assignedTo === member.id
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium text-gray-900">{member.name}</h4>
                            <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                              {member.role}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">
                            Skills: {member.skills.join(', ')}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className={`text-sm font-medium ${getAvailabilityColor(member.availability.utilization)}`}>
                            {member.availability.utilization}% Utilized
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {member.availability.currentTasks} active tasks
                          </p>
                        </div>
                      </div>
                      <div className="mt-2">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              member.availability.utilization >= 90 ? 'bg-red-600' :
                              member.availability.utilization >= 75 ? 'bg-yellow-600' :
                              'bg-green-600'
                            }`}
                            style={{ width: `${member.availability.utilization}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Due Date & Estimated Hours */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Due Date *
                  </label>
                  <input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Estimated Hours *
                  </label>
                  <input
                    type="number"
                    value={formData.estimatedHours}
                    onChange={(e) => setFormData({ ...formData, estimatedHours: Number(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Special Instructions */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Special Instructions
                </label>
                <textarea
                  value={formData.specialInstructions}
                  onChange={(e) => setFormData({ ...formData, specialInstructions: e.target.value })}
                  rows={3}
                  placeholder="Add any special instructions or notes..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => setShowAssignmentModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateAssignment}
                disabled={!formData.taskName || !formData.auditArea || !formData.assignedTo || !formData.dueDate}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Assign Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagerTaskAssignment;
