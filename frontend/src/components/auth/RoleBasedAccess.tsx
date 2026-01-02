import React, { ReactNode } from 'react';
import { useRole } from '../../contexts/RoleContext';
import { Permission } from '../../types/roles';
import { Lock } from 'lucide-react';

interface RoleBasedAccessProps {
  children: ReactNode;
  permissions?: Permission[];
  requireAll?: boolean; // If true, requires ALL permissions. If false, requires ANY permission
  fallback?: ReactNode;
  showLock?: boolean;
}

export const RoleBasedAccess: React.FC<RoleBasedAccessProps> = ({
  children,
  permissions = [],
  requireAll = false,
  fallback = null,
  showLock = false,
}) => {
  const { currentUser, hasPermission } = useRole();

  if (!currentUser) {
    return fallback ? <>{fallback}</> : null;
  }

  if (permissions.length === 0) {
    return <>{children}</>;
  }

  const hasAccess = requireAll
    ? permissions.every(permission => hasPermission(permission))
    : permissions.some(permission => hasPermission(permission));

  if (!hasAccess) {
    if (showLock) {
      return (
        <div className="flex items-center justify-center p-6 bg-gray-50 rounded-lg border border-gray-200">
          <div className="text-center">
            <Lock className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600 font-medium mb-1">Access Restricted</p>
            <p className="text-sm text-gray-500">
              You don't have permission to view this content
            </p>
          </div>
        </div>
      );
    }
    return fallback ? <>{fallback}</> : null;
  }

  return <>{children}</>;
};

interface FeatureGateProps {
  children: ReactNode;
  feature: string;
  fallback?: ReactNode;
  showLock?: boolean;
}

export const FeatureGate: React.FC<FeatureGateProps> = ({
  children,
  feature,
  fallback = null,
  showLock = false,
}) => {
  const { hasFeatureAccess } = useRole();

  if (!hasFeatureAccess(feature)) {
    if (showLock) {
      return (
        <div className="flex items-center justify-center p-6 bg-gray-50 rounded-lg border border-gray-200">
          <div className="text-center">
            <Lock className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600 font-medium mb-1">Feature Not Available</p>
            <p className="text-sm text-gray-500">
              This feature is not available for your role
            </p>
          </div>
        </div>
      );
    }
    return fallback ? <>{fallback}</> : null;
  }

  return <>{children}</>;
};

interface RoleOnlyProps {
  children: ReactNode;
  roles: ('client' | 'auditor' | 'manager' | 'partner')[];
  fallback?: ReactNode;
}

export const RoleOnly: React.FC<RoleOnlyProps> = ({ children, roles, fallback = null }) => {
  const { currentUser } = useRole();

  if (!currentUser || !roles.includes(currentUser.role)) {
    return fallback ? <>{fallback}</> : null;
  }

  return <>{children}</>;
};
