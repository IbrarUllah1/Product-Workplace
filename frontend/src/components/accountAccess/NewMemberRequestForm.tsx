import React, { useState } from 'react';
import {
  User,
  Mail,
  Phone,
  Calendar,
  Briefcase,
  Building2,
  Shield,
  FileText,
  Send
} from 'lucide-react';
import { NewMemberRequest, PositionLevel, Department, AccessLevel, EmploymentType } from '../../types/accountAccess';

interface NewMemberRequestFormProps {
  managerId: string;
  managerName: string;
  onSubmit: (request: Omit<NewMemberRequest, 'id' | 'requestedAt' | 'status'>) => void;
}

const NewMemberRequestForm: React.FC<NewMemberRequestFormProps> = ({
  managerId,
  managerName,
  onSubmit
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    personalEmail: '',
    phone: '',
    expectedStartDate: '',
    position: 'auditor' as PositionLevel,
    department: 'audit' as Department,
    requiredAccessLevel: 'standard' as AccessLevel,
    reportsTo: managerId,
    justification: '',
    projectTeam: '',
    employmentType: 'permanent' as EmploymentType,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      expectedStartDate: new Date(formData.expectedStartDate),
      requestedBy: managerId,
    });
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          🧑‍💼 New Member Request
        </h2>
        <p className="text-gray-600">Requested by: {managerName}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-blue-600" />
            Basic Information
          </h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="John Doe"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Personal Email *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={formData.personalEmail}
                  onChange={(e) => handleChange('personalEmail', e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="john.doe@email.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number *
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="+1 (555) 123-4567"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Expected Start Date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                <input
                  type="date"
                  value={formData.expectedStartDate}
                  onChange={(e) => handleChange('expectedStartDate', e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Position & Access */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-blue-600" />
            Position & Access
          </h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Position *
              </label>
              <select
                value={formData.position}
                onChange={(e) => handleChange('position', e.target.value as PositionLevel)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="junior">Junior Auditor</option>
                <option value="auditor">Auditor</option>
                <option value="senior">Senior Auditor</option>
                <option value="specialist">Specialist</option>
                <option value="manager">Manager</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Department *
              </label>
              <div className="relative">
                <Building2 className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                <select
                  value={formData.department}
                  onChange={(e) => handleChange('department', e.target.value as Department)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="audit">Audit</option>
                  <option value="tax">Tax</option>
                  <option value="advisory">Advisory</option>
                  <option value="compliance">Compliance</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Required Access Level *
              </label>
              <div className="relative">
                <Shield className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                <select
                  value={formData.requiredAccessLevel}
                  onChange={(e) => handleChange('requiredAccessLevel', e.target.value as AccessLevel)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="basic">Basic - View only</option>
                  <option value="standard">Standard - Standard access</option>
                  <option value="full">Full - Complete access</option>
                  <option value="restricted">Restricted - Limited access</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Employment Type *
              </label>
              <select
                value={formData.employmentType}
                onChange={(e) => handleChange('employmentType', e.target.value as EmploymentType)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="permanent">Permanent</option>
                <option value="temporary">Temporary</option>
                <option value="contract">Contract</option>
                <option value="intern">Intern</option>
              </select>
            </div>
          </div>
        </div>

        {/* Manager's Justification */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            Manager's Justification
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Why is this position needed? *
              </label>
              <textarea
                value={formData.justification}
                onChange={(e) => handleChange('justification', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
                placeholder="Explain the business need for this position..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Project/Team Assignment *
              </label>
              <input
                type="text"
                value={formData.projectTeam}
                onChange={(e) => handleChange('projectTeam', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., ABC Corp Audit Team"
                required
              />
            </div>
          </div>
        </div>

        {/* Information Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <strong>Next Steps:</strong> After submitting this request, it will be sent to a Partner for approval. 
            Once approved, IT Admin will create the account and send credentials to the new member's personal email.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            type="submit"
            className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center gap-2"
          >
            <Send className="w-5 h-5" />
            Submit to Partner for Approval
          </button>
          <button
            type="button"
            className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-semibold transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewMemberRequestForm;
