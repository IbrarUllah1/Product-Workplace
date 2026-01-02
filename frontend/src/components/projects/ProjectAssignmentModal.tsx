import React, { useState } from 'react';
import { X, Target, Calendar, DollarSign, FileText, User, AlertCircle, MessageSquare } from 'lucide-react';
import { generateProjectId } from '../../utils/idGenerator';
import type { ProjectAssignment } from '../../types/firmManagement';

interface ProjectAssignmentModalProps {
  onClose: () => void;
  onSubmit: (assignment: ProjectAssignment) => void;
  managerId: string;
  availableJobIncharges: Array<{id: string; name: string; email: string; currentLoad: number}>;
}

const ProjectAssignmentModal: React.FC<ProjectAssignmentModalProps> = ({ 
  onClose, 
  onSubmit, 
  managerId,
  availableJobIncharges 
}) => {
  const [formData, setFormData] = useState({
    projectName: '',
    clientName: '',
    clientCode: '',
    period: 'Q1',
    auditType: 'AUD' as 'AUD' | 'TAX' | 'ADY' | 'REV',
    jobInchargeId: '',
    deadline: '',
    budget: '',
    specialInstructions: ''
  });

  const handleSubmit = () => {
    if (!formData.projectName || !formData.clientName || !formData.jobInchargeId || !formData.deadline) {
      alert('Please fill in all required fields');
      return;
    }

    const projectId = generateProjectId(
      formData.clientCode || formData.clientName.substring(0, 3).toUpperCase(),
      formData.period,
      formData.auditType
    );

    const assignment: ProjectAssignment = {
      id: `PA-${Date.now()}`,
      projectId,
      projectName: formData.projectName,
      clientName: formData.clientName,
      assignedBy: managerId,
      assignedTo: formData.jobInchargeId,
      assignedAt: new Date(),
      status: 'pending-acceptance',
      deadline: new Date(formData.deadline),
      budget: parseFloat(formData.budget) || 0,
      specialInstructions: formData.specialInstructions,
      tasksCreated: 0,
      tasksCompleted: 0,
      currentPhase: 'Pending Acceptance'
    };

    onSubmit(assignment);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Target size={24} />
              Assign Project to Job Incharge
            </h2>
            <p className="text-indigo-100 mt-1">Create project assignment and notify Job Incharge</p>
          </div>
          <button 
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-6">
          {/* Project Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <FileText size={18} />
              Project Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Name *
                </label>
                <input
                  type="text"
                  value={formData.projectName}
                  onChange={(e) => setFormData({...formData, projectName: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
                  placeholder="ABC Corp Q4 2025 Audit"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Client Name *
                </label>
                <input
                  type="text"
                  value={formData.clientName}
                  onChange={(e) => setFormData({...formData, clientName: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
                  placeholder="ABC Corporation"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Client Code (Optional)
                </label>
                <input
                  type="text"
                  value={formData.clientCode}
                  onChange={(e) => setFormData({...formData, clientCode: e.target.value.toUpperCase()})}
                  maxLength={5}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
                  placeholder="ABC"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Period/Quarter
                </label>
                <select
                  value={formData.period}
                  onChange={(e) => setFormData({...formData, period: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Q1">Q1 2026</option>
                  <option value="Q2">Q2 2026</option>
                  <option value="Q3">Q3 2026</option>
                  <option value="Q4">Q4 2026</option>
                  <option value="ANNUAL">Annual 2026</option>
                  <option value="INTERIM">Interim Review</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Audit Type
                </label>
                <select
                  value={formData.auditType}
                  onChange={(e) => setFormData({...formData, auditType: e.target.value as any})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="AUD">Financial Audit (AUD)</option>
                  <option value="TAX">Tax Audit (TAX)</option>
                  <option value="ADY">Advisory (ADY)</option>
                  <option value="REV">Review (REV)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Assignment Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <User size={18} />
              Assignment Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Job Incharge *
                </label>
                <select
                  value={formData.jobInchargeId}
                  onChange={(e) => setFormData({...formData, jobInchargeId: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">-- Select Job Incharge --</option>
                  {availableJobIncharges.map((jic) => (
                    <option key={jic.id} value={jic.id}>
                      {jic.name} ({jic.email}) - Current Load: {jic.currentLoad} projects
                    </option>
                  ))}
                </select>
                {formData.jobInchargeId && (
                  <p className="text-xs text-gray-500 mt-1">
                    ℹ️ Job Incharge will receive notification and can accept/decline this assignment
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="inline w-4 h-4 mr-1" />
                  Project Deadline *
                </label>
                <input
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <DollarSign className="inline w-4 h-4 mr-1" />
                  Project Budget ($)
                </label>
                <input
                  type="number"
                  value={formData.budget}
                  onChange={(e) => setFormData({...formData, budget: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
                  placeholder="100000"
                  step="1000"
                />
              </div>
            </div>
          </div>

          {/* Special Instructions */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MessageSquare className="inline w-4 h-4 mr-1" />
              Special Instructions (Optional)
            </label>
            <textarea
              value={formData.specialInstructions}
              onChange={(e) => setFormData({...formData, specialInstructions: e.target.value})}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
              placeholder="Add any special requirements, focus areas, client expectations, or important notes..."
            />
          </div>

          {/* Info Box */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
            <h4 className="font-semibold text-indigo-900 mb-2 flex items-center gap-2">
              <AlertCircle size={18} />
              What happens next?
            </h4>
            <ul className="text-sm text-indigo-800 space-y-1">
              <li>• Job Incharge receives immediate notification about project assignment</li>
              <li>• They can Accept, Request Changes, or Decline the project</li>
              <li>• Once accepted, Job Incharge can break down project into tasks</li>
              <li>• You'll be notified of their decision and can track progress</li>
            </ul>
          </div>

          {/* Preview Project ID */}
          {formData.clientName && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Generated Project ID:</p>
              <p className="text-lg font-mono font-bold text-gray-900">
                {generateProjectId(
                  formData.clientCode || formData.clientName.substring(0, 3).toUpperCase(),
                  formData.period,
                  formData.auditType
                )}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 flex items-center gap-2"
          >
            <Target size={18} />
            Assign Project & Notify
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectAssignmentModal;
