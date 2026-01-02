import React from 'react';
import { useRole } from '../../contexts/RoleContext';
import { mockUsers } from '../../types/roles';
import { User, Shield } from 'lucide-react';

export const RoleSwitcher: React.FC = () => {
  const { currentUser, switchRole } = useRole();

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center gap-2 mb-3">
        <Shield className="w-5 h-5 text-blue-600" />
        <h3 className="font-semibold text-gray-900">Switch Role (Demo)</h3>
      </div>
      <p className="text-sm text-gray-600 mb-3">
        Try different user roles to see how access controls work
      </p>
      <div className="space-y-2">
        {mockUsers.map((user) => (
          <button
            key={user.id}
            onClick={() => switchRole(user.id)}
            className={`w-full flex items-center justify-between p-3 rounded-lg border-2 transition-all ${
              currentUser?.id === user.id
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 hover:border-blue-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium ${
                user.role === 'client' ? 'bg-green-600' :
                user.role === 'auditor' ? 'bg-blue-600' :
                user.role === 'manager' ? 'bg-purple-600' :
                'bg-orange-600'
              }`}>
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="text-left">
                <p className="font-medium text-gray-900">{user.name}</p>
                <p className="text-xs text-gray-600 capitalize">{user.role}</p>
              </div>
            </div>
            {currentUser?.id === user.id && (
              <span className="px-2 py-1 bg-blue-600 text-white text-xs font-medium rounded">
                Active
              </span>
            )}
          </button>
        ))}
      </div>
      
      {currentUser && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-xs font-medium text-gray-700 mb-1">Current Permissions:</p>
          <div className="flex flex-wrap gap-1">
            {[
              currentUser.role === 'client' && '👁️ View Progress',
              currentUser.role === 'client' && '📤 Upload Docs',
              currentUser.role === 'auditor' && '✅ My Tasks',
              currentUser.role === 'auditor' && '⏱️ Track Time',
              currentUser.role === 'manager' && '👥 Team View',
              currentUser.role === 'manager' && '✓ Approve Work',
              currentUser.role === 'partner' && '🏢 Firm-Wide',
              currentUser.role === 'partner' && '💰 Billing',
            ].filter(Boolean).map((perm, idx) => (
              <span key={idx} className="px-2 py-0.5 bg-white text-gray-600 text-xs rounded">
                {perm}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
