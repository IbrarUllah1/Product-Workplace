import React, { useState } from 'react';
import { X, UserPlus, Calendar, Shield, Briefcase, Mail, Phone, Building } from 'lucide-react';
import { generateEmployeeId, generateTemporaryPassword } from '../../utils/idGenerator';
import type { TeamMemberRequest, Department, MemberRole } from '../../types/firmManagement';

interface AddTeamMemberModalProps {
  onClose: () => void;
  onSubmit: (request: TeamMemberRequest) => void;
  managerId: string;
}

const AddTeamMemberModal: React.FC<AddTeamMemberModalProps> = ({ onClose, onSubmit, managerId }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'junior-auditor' as MemberRole,
    department: 'audit' as Department,
    expectedStartDate: '',
    accessLevel: 'limited' as 'full' | 'limited' | 'restricted'
  });

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.expectedStartDate) {
      alert('Please fill in all required fields');
      return;
    }

    const request: TeamMemberRequest = {
      id: `REQ-${Date.now()}`,
      requestedBy: managerId,
      requestedAt: new Date(),
      status: 'pending',
      ...formData,
      expectedStartDate: new Date(formData.expectedStartDate)
    };

    onSubmit(request);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <UserPlus size={24} />
              Add New Team Member
            </h2>
            <p className="text-blue-100 mt-1">Request partner approval for new team member</p>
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
          {/* Personal Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <UserPlus size={18} />
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="John Smith"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Mail className="inline w-4 h-4 mr-1" />
                  Email Address *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="john.smith@firm.com"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Phone className="inline w-4 h-4 mr-1" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>
          </div>

          {/* Professional Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Briefcase size={18} />
              Professional Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Role *
                </label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value as MemberRole})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="senior-auditor">Senior Auditor</option>
                  <option value="junior-auditor">Junior Auditor</option>
                  <option value="intern">Intern</option>
                  <option value="specialist">Specialist</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Building className="inline w-4 h-4 mr-1" />
                  Department *
                </label>
                <select
                  value={formData.department}
                  onChange={(e) => setFormData({...formData, department: e.target.value as Department})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="audit">Audit</option>
                  <option value="tax">Tax</option>
                  <option value="advisory">Advisory</option>
                  <option value="quality-control">Quality Control</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="inline w-4 h-4 mr-1" />
                  Expected Start Date *
                </label>
                <input
                  type="date"
                  value={formData.expectedStartDate}
                  onChange={(e) => setFormData({...formData, expectedStartDate: e.target.value})}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Shield className="inline w-4 h-4 mr-1" />
                  Access Level *
                </label>
                <select
                  value={formData.accessLevel}
                  onChange={(e) => setFormData({...formData, accessLevel: e.target.value as any})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="full">Full Access</option>
                  <option value="limited">Limited Access</option>
                  <option value="restricted">Restricted Access</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">
                  {formData.accessLevel === 'full' && 'Can access all projects and features'}
                  {formData.accessLevel === 'limited' && 'Can access assigned projects only'}
                  {formData.accessLevel === 'restricted' && 'Read-only access to assigned tasks'}
                </p>
              </div>
            </div>
          </div>

          {/* Information Box */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 mb-2">ℹ️ What happens next?</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Your request will be sent to the Partner for approval</li>
              <li>• Upon approval, a unique Employee ID will be generated</li>
              <li>• Temporary login credentials will be sent to the new member's email</li>
              <li>• New member completes onboarding checklist before activation</li>
            </ul>
          </div>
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
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2"
          >
            <UserPlus size={18} />
            Submit for Partner Approval
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddTeamMemberModal;
