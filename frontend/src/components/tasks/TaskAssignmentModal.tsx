import React, { useState } from 'react';
import { X, Target, Clock, AlertCircle, Upload, User } from 'lucide-react';
import { generateTaskId } from '../../utils/idGenerator';
import type { TaskAssignment } from '../../types/firmManagement';

interface TaskAssignmentModalProps {
  onClose: () => void;
  onSubmit: (task: TaskAssignment) => void;
  jobInchargeId: string;
  jobInchargeName: string;
  projectId: string;
  projectName: string;
  projectDeadline: Date;
  availableTeamMembers: Array<{
    id: string;
    name: string;
    email: string;
    role: string;
    currentTaskCount: number;
    availableHours: number;
  }>;
}

const TaskAssignmentModal: React.FC<TaskAssignmentModalProps> = ({
  onClose,
  onSubmit,
  jobInchargeId,
  jobInchargeName,
  projectId,
  projectName,
  projectDeadline,
  availableTeamMembers
}) => {
  const [formData, setFormData] = useState({
    taskName: '',
    description: '',
    assignedToId: '',
    deadline: '',
    priority: 'medium' as 'low' | 'medium' | 'high' | 'urgent',
    estimatedHours: '',
    specificInstructions: '',
    referenceDocuments: [] as File[]
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    const newErrors: Record<string, string> = {};
    
    if (!formData.taskName.trim()) {
      newErrors.taskName = 'Task name is required';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    if (!formData.assignedToId) {
      newErrors.assignedToId = 'Please select a team member';
    }
    
    if (!formData.deadline) {
      newErrors.deadline = 'Deadline is required';
    } else {
      const taskDeadline = new Date(formData.deadline);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (taskDeadline < today) {
        newErrors.deadline = 'Deadline cannot be in the past';
      }
      
      if (taskDeadline > projectDeadline) {
        newErrors.deadline = `Deadline cannot be after project deadline (${projectDeadline.toLocaleDateString()})`;
      }
    }
    
    if (!formData.estimatedHours || parseFloat(formData.estimatedHours) <= 0) {
      newErrors.estimatedHours = 'Please enter valid estimated hours';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Create task assignment
    const selectedMember = availableTeamMembers.find(m => m.id === formData.assignedToId);
    const now = new Date();
    
    const taskAssignment: TaskAssignment = {
      id: generateTaskId(now.getFullYear(), now.getMonth() + 1),
      projectId,
      projectName,
      taskName: formData.taskName,
      description: formData.description,
      assignedBy: jobInchargeId,
      assignedByName: jobInchargeName,
      assignedTo: formData.assignedToId,
      assignedToName: selectedMember?.name || '',
      assignedToRole: selectedMember?.role as any || 'team-member',
      assignedAt: now,
      deadline: new Date(formData.deadline),
      priority: formData.priority,
      estimatedHours: parseFloat(formData.estimatedHours),
      status: 'pending',
      specificInstructions: formData.specificInstructions,
      referenceDocuments: formData.referenceDocuments.map(f => f.name)
    };

    onSubmit(taskAssignment);
    onClose();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData(prev => ({
        ...prev,
        referenceDocuments: Array.from(e.target.files || [])
      }));
    }
  };

  const selectedMember = availableTeamMembers.find(m => m.id === formData.assignedToId);
  const maxDeadline = projectDeadline.toISOString().split('T')[0];
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Target size={28} />
              <div>
                <h2 className="text-2xl font-bold">Assign New Task</h2>
                <p className="text-blue-100 text-sm mt-1">
                  Project: {projectName} ({projectId})
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Info Box */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
              <div className="text-sm text-blue-900">
                <p className="font-semibold mb-1">Task Assignment Workflow</p>
                <p>1. You assign task to team member with deadline and instructions</p>
                <p>2. Team member receives notification and can Accept/Decline/Request Clarification</p>
                <p>3. Once accepted, team member works on task and submits for your review</p>
                <p>4. You review and approve, or request revisions</p>
              </div>
            </div>
          </div>

          {/* Task Details Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Target className="text-blue-600" size={20} />
              Task Details
            </h3>
            
            <div className="space-y-4">
              {/* Task Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Task Name *
                </label>
                <input
                  type="text"
                  value={formData.taskName}
                  onChange={(e) => setFormData(prev => ({ ...prev, taskName: e.target.value }))}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.taskName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., Review Revenue Recognition Controls"
                />
                {errors.taskName && (
                  <p className="text-red-500 text-sm mt-1">{errors.taskName}</p>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Task Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={4}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.description ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Provide detailed description of what needs to be done..."
                />
                {errors.description && (
                  <p className="text-red-500 text-sm mt-1">{errors.description}</p>
                )}
              </div>

              {/* Priority and Estimated Hours */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Priority *
                  </label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData(prev => ({ ...prev, priority: e.target.value as any }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="low">Low - Routine Task</option>
                    <option value="medium">Medium - Normal Priority</option>
                    <option value="high">High - Important</option>
                    <option value="urgent">Urgent - Critical</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Estimated Hours *
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    value={formData.estimatedHours}
                    onChange={(e) => setFormData(prev => ({ ...prev, estimatedHours: e.target.value }))}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.estimatedHours ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="e.g., 8.0"
                  />
                  {errors.estimatedHours && (
                    <p className="text-red-500 text-sm mt-1">{errors.estimatedHours}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Assignment Details Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <User className="text-purple-600" size={20} />
              Assignment Details
            </h3>

            <div className="space-y-4">
              {/* Team Member Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Assign To *
                </label>
                <select
                  value={formData.assignedToId}
                  onChange={(e) => setFormData(prev => ({ ...prev, assignedToId: e.target.value }))}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.assignedToId ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select team member</option>
                  {availableTeamMembers.map(member => (
                    <option key={member.id} value={member.id}>
                      {member.name} ({member.role}) - {member.currentTaskCount} active tasks, {member.availableHours}h available
                    </option>
                  ))}
                </select>
                {errors.assignedToId && (
                  <p className="text-red-500 text-sm mt-1">{errors.assignedToId}</p>
                )}
              </div>

              {/* Member Info Card */}
              {selectedMember && (
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                      {selectedMember.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{selectedMember.name}</p>
                      <p className="text-sm text-gray-600">{selectedMember.email}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Current Load</p>
                      <p className="font-semibold text-purple-600">
                        {selectedMember.currentTaskCount} tasks
                      </p>
                      <p className="text-xs text-gray-500">
                        {selectedMember.availableHours}h available
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Deadline */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Task Deadline *
                </label>
                <input
                  type="date"
                  min={today}
                  max={maxDeadline}
                  value={formData.deadline}
                  onChange={(e) => setFormData(prev => ({ ...prev, deadline: e.target.value }))}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.deadline ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.deadline && (
                  <p className="text-red-500 text-sm mt-1">{errors.deadline}</p>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  Project deadline: {projectDeadline.toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          {/* Additional Information Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Clock className="text-orange-600" size={20} />
              Additional Information
            </h3>

            <div className="space-y-4">
              {/* Specific Instructions */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Specific Instructions
                </label>
                <textarea
                  value={formData.specificInstructions}
                  onChange={(e) => setFormData(prev => ({ ...prev, specificInstructions: e.target.value }))}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Any specific instructions, requirements, or expectations for this task..."
                />
              </div>

              {/* Reference Documents */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reference Documents
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors">
                  <Upload className="mx-auto text-gray-400 mb-2" size={32} />
                  <p className="text-sm text-gray-600 mb-2">
                    Upload reference documents, guidelines, or templates
                  </p>
                  <input
                    type="file"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer inline-block"
                  >
                    Choose Files
                  </label>
                </div>
                {formData.referenceDocuments.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {formData.referenceDocuments.map((file, idx) => (
                      <div key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                        <AlertCircle size={14} className="text-blue-600" />
                        {file.name} ({(file.size / 1024).toFixed(1)} KB)
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center justify-center gap-2"
            >
              <Target size={20} />
              Assign Task & Notify
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskAssignmentModal;
