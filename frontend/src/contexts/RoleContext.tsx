import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole, Permission, hasPermission, hasFeatureAccess, mockUsers } from '../types/roles';

interface RoleContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  switchRole: (userId: string) => void;
  hasPermission: (permission: Permission) => boolean;
  hasFeatureAccess: (feature: string) => boolean;
  isClient: boolean;
  isAuditor: boolean;
  isManager: boolean;
  isPartner: boolean;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const RoleProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Default to manager role for development
  const [currentUser, setCurrentUser] = useState<User | null>(mockUsers[2]); // manager-1

  const switchRole = (userId: string) => {
    const user = mockUsers.find(u => u.id === userId);
    if (user) {
      setCurrentUser(user);
      console.log(`Switched to ${user.role}: ${user.name}`);
    }
  };

  const checkPermission = (permission: Permission): boolean => {
    if (!currentUser) return false;
    return hasPermission(currentUser, permission);
  };

  const checkFeatureAccess = (feature: string): boolean => {
    if (!currentUser) return false;
    return hasFeatureAccess(currentUser, feature as any);
  };

  const value: RoleContextType = {
    currentUser,
    setCurrentUser,
    switchRole,
    hasPermission: checkPermission,
    hasFeatureAccess: checkFeatureAccess,
    isClient: currentUser?.role === 'client',
    isAuditor: currentUser?.role === 'auditor',
    isManager: currentUser?.role === 'manager',
    isPartner: currentUser?.role === 'partner',
  };

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
};

export const useRole = (): RoleContextType => {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error('useRole must be used within RoleProvider');
  }
  return context;
};

// Hook for permission checking
export const usePermission = (permission: Permission): boolean => {
  const { hasPermission } = useRole();
  return hasPermission(permission);
};

// Hook for feature access checking
export const useFeature = (feature: string): boolean => {
  const { hasFeatureAccess } = useRole();
  return hasFeatureAccess(feature);
};
