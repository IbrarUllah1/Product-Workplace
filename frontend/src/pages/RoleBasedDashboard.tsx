import React from 'react';
import { useRole } from '../contexts/RoleContext';
import { ClientDashboard } from '../components/dashboard/ClientDashboard';
import { AuditorDashboard } from '../components/dashboard/AuditorDashboard';
import { ManagerDashboard } from '../components/dashboard/ManagerDashboard';
import { PartnerDashboard } from '../components/dashboard/PartnerDashboard';
import { RoleSwitcher } from '../components/auth/RoleSwitcher';

const RoleBasedDashboard: React.FC = () => {
  const { currentUser, isClient, isAuditor, isManager, isPartner } = useRole();

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="text-center">
          <p className="text-gray-600 mb-4">No user logged in</p>
          <RoleSwitcher />
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Role Switcher - Fixed in corner for demo purposes */}
      <div className="fixed bottom-6 right-6 z-50 w-80">
        <RoleSwitcher />
      </div>

      {/* Role-Based Dashboard Content */}
      {isClient && <ClientDashboard />}
      {isAuditor && <AuditorDashboard />}
      {isManager && <ManagerDashboard />}
      {isPartner && <PartnerDashboard />}
    </div>
  );
};

export default RoleBasedDashboard;
