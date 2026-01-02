import React, { useState } from 'react';
import { CheckCircle, Circle, Upload, FileText, Shield, BookOpen, User, Award } from 'lucide-react';
import type { OnboardingChecklistItem } from '../../types/firmManagement';

interface OnboardingChecklistProps {
  employeeId: string;
  employeeName: string;
  role: string;
}

const OnboardingChecklist: React.FC<OnboardingChecklistProps> = ({ 
  employeeId, 
  employeeName,
  role 
}) => {
  const [checklistItems, setChecklistItems] = useState<OnboardingChecklistItem[]>([
    {
      id: 'OB-001',
      title: 'Complete Profile Setup',
      description: 'Add profile picture, contact details, and emergency contact information',
      required: true,
      completed: false,
      order: 1
    },
    {
      id: 'OB-002',
      title: 'Upload Required Documents',
      description: 'ID proof, educational certificates, previous employment letters',
      required: true,
      completed: false,
      order: 2
    },
    {
      id: 'OB-003',
      title: 'Accept Firm Policies',
      description: 'Read and accept code of conduct, confidentiality agreement, and data protection policy',
      required: true,
      completed: false,
      order: 3
    },
    {
      id: 'OB-004',
      title: 'Complete Security Training',
      description: 'Watch security awareness video and complete quiz (minimum 80% score)',
      required: true,
      completed: false,
      order: 4
    },
    {
      id: 'OB-005',
      title: 'Audit Standards Training',
      description: 'Complete introduction to ISA standards and firm methodology',
      required: true,
      completed: false,
      order: 5
    },
    {
      id: 'OB-006',
      title: 'Software Tools Training',
      description: 'Learn to use audit software, Excel integration, and document management system',
      required: false,
      completed: false,
      order: 6
    },
    {
      id: 'OB-007',
      title: 'Meet Your Team',
      description: 'Introduction meeting with manager, job incharge, and team members',
      required: true,
      completed: false,
      order: 7
    },
    {
      id: 'OB-008',
      title: 'Set Up Two-Factor Authentication',
      description: 'Enable 2FA for your account using authenticator app',
      required: true,
      completed: false,
      order: 8
    },
    {
      id: 'OB-009',
      title: 'Quality Standards Workshop',
      description: 'Attend workshop on firm quality standards and review procedures',
      required: false,
      completed: false,
      order: 9
    },
    {
      id: 'OB-010',
      title: 'First Assignment Briefing',
      description: 'Receive and review your first task assignment with supervisor',
      required: true,
      completed: false,
      order: 10
    }
  ]);

  const handleToggleComplete = (itemId: string) => {
    setChecklistItems(prev => prev.map(item => 
      item.id === itemId 
        ? { ...item, completed: !item.completed, completedAt: !item.completed ? new Date() : undefined }
        : item
    ));
  };

  const completedCount = checklistItems.filter(item => item.completed).length;
  const requiredCount = checklistItems.filter(item => item.required).length;
  const completedRequiredCount = checklistItems.filter(item => item.required && item.completed).length;
  const progressPercent = Math.round((completedCount / checklistItems.length) * 100);
  const canActivate = completedRequiredCount === requiredCount;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg shadow-lg p-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
              <Award size={28} />
              Welcome to the Team, {employeeName}!
            </h1>
            <p className="text-green-100">Complete your onboarding checklist to activate your account</p>
            <p className="text-sm text-green-200 mt-2">Employee ID: {employeeId} • Role: {role}</p>
          </div>
          <div className="text-right">
            <div className="bg-white bg-opacity-20 rounded-lg px-4 py-2">
              <p className="text-3xl font-bold">{progressPercent}%</p>
              <p className="text-xs text-green-100">Complete</p>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="w-full bg-green-800 bg-opacity-50 rounded-full h-3">
            <div 
              className="bg-white h-3 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Items</p>
              <p className="text-3xl font-bold text-gray-900">{checklistItems.length}</p>
            </div>
            <FileText className="text-gray-400" size={32} />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Completed</p>
              <p className="text-3xl font-bold text-green-600">{completedCount}</p>
            </div>
            <CheckCircle className="text-green-600" size={32} />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Required</p>
              <p className="text-3xl font-bold text-orange-600">{requiredCount}</p>
            </div>
            <Shield className="text-orange-600" size={32} />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Remaining</p>
              <p className="text-3xl font-bold text-blue-600">{checklistItems.length - completedCount}</p>
            </div>
            <Circle className="text-blue-600" size={32} />
          </div>
        </div>
      </div>

      {/* Activation Status */}
      {!canActivate && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-900 font-semibold mb-1">⚠️ Account Pending Activation</p>
          <p className="text-sm text-yellow-800">
            Please complete all required items ({completedRequiredCount}/{requiredCount}) to activate your account.
          </p>
        </div>
      )}

      {canActivate && completedCount < checklistItems.length && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-blue-900 font-semibold mb-1">🎉 Account Ready for Activation!</p>
          <p className="text-sm text-blue-800">
            All required items completed. Complete optional items for a better start, or activate now.
          </p>
          <button className="mt-3 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
            Activate My Account
          </button>
        </div>
      )}

      {completedCount === checklistItems.length && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-green-900 font-semibold mb-1">✅ Onboarding Complete!</p>
          <p className="text-sm text-green-800">
            Congratulations! You've completed all onboarding items. Your account is now fully activated.
          </p>
          <button className="mt-3 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium">
            Go to Dashboard
          </button>
        </div>
      )}

      {/* Checklist */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold">Onboarding Checklist</h2>
          <p className="text-sm text-gray-600 mt-1">Complete all items to get started</p>
        </div>

        <div className="divide-y">
          {checklistItems.map((item) => (
            <div 
              key={item.id}
              className={`p-6 transition-colors ${
                item.completed ? 'bg-gray-50' : 'hover:bg-blue-50'
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Checkbox */}
                <button
                  onClick={() => handleToggleComplete(item.id)}
                  className="mt-1 flex-shrink-0"
                >
                  {item.completed ? (
                    <CheckCircle className="text-green-600" size={28} />
                  ) : (
                    <Circle className="text-gray-400 hover:text-blue-600" size={28} />
                  )}
                </button>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className={`text-lg font-semibold ${
                      item.completed ? 'text-gray-500 line-through' : 'text-gray-900'
                    }`}>
                      {item.title}
                    </h3>
                    {item.required && !item.completed && (
                      <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-semibold rounded">
                        REQUIRED
                      </span>
                    )}
                    {!item.required && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded">
                        OPTIONAL
                      </span>
                    )}
                  </div>
                  <p className={`text-sm mb-3 ${
                    item.completed ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {item.description}
                  </p>

                  {item.completed && item.completedAt && (
                    <p className="text-xs text-gray-500">
                      ✓ Completed on {new Date(item.completedAt).toLocaleString()}
                    </p>
                  )}

                  {!item.completed && (
                    <button
                      onClick={() => handleToggleComplete(item.id)}
                      className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 mt-2"
                    >
                      {item.id === 'OB-002' && <Upload className="inline w-4 h-4 mr-1" />}
                      {item.id === 'OB-003' && <FileText className="inline w-4 h-4 mr-1" />}
                      {item.id === 'OB-004' && <Shield className="inline w-4 h-4 mr-1" />}
                      {item.id === 'OB-005' && <BookOpen className="inline w-4 h-4 mr-1" />}
                      {item.id === 'OB-001' && <User className="inline w-4 h-4 mr-1" />}
                      Start This Item
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OnboardingChecklist;
