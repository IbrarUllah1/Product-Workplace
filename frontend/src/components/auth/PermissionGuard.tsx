import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { RolePermissions, UserRole } from '../../types/roles';
import { Lock, AlertCircle } from 'lucide-react';

interface PermissionGuardProps {
  children: React.ReactNode;
  requiredPermission?: keyof RolePermissions;
  allowedRoles?: UserRole[];
  fallback?: React.ReactNode;
  showMessage?: boolean;
}

const PermissionGuard: React.FC<PermissionGuardProps> = ({ 
  children, 
  requiredPermission,
  allowedRoles,
  fallback,
  showMessage = true
}) => {
  const { user } = useAuth();

  // Check if user has access based on role or permission
  let hasAccess = false;
  
  if (allowedRoles && allowedRoles.length > 0) {
    // Role-based check
    hasAccess = user?.role ? allowedRoles.includes(user.role) : false;
  } else if (requiredPermission) {
    // Permission-based check
    hasAccess = user?.permissions?.[requiredPermission] === true;
  } else {
    // No restrictions specified, allow access
    hasAccess = true;
  }

  const hasPermission = hasAccess;

  if (!hasPermission) {
    // If fallback is provided, render it
    if (fallback) {
      return <>{fallback}</>;
    }

    // If showMessage is false, render nothing
    if (!showMessage) {
      return null;
    }

    // Default permission denied message
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Lock className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-semibold text-yellow-900 mb-1">
              Permission Required
            </h4>
            <p className="text-xs text-yellow-700">
              You don't have permission to access this feature.
            </p>
            {requiredPermission && (
              <p className="text-xs text-yellow-600 mt-1">
                Required: <code className="bg-yellow-100 px-1 py-0.5 rounded">{requiredPermission}</code>
              </p>
            )}
            {allowedRoles && allowedRoles.length > 0 && (
              <p className="text-xs text-yellow-600 mt-1">
                Allowed roles: <code className="bg-yellow-100 px-1 py-0.5 rounded">{allowedRoles.join(', ')}</code>
              </p>
            )}
            {user?.role && (
              <p className="text-xs text-yellow-600">
                Your role: <strong>{user.role}</strong>
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default PermissionGuard;

// Hook for checking permissions in components
export function usePermission(permission: keyof RolePermissions): boolean {
  const { user } = useAuth();
  return user?.permissions?.[permission] === true;
}

// Hook for checking multiple permissions (AND logic)
export function usePermissions(permissions: (keyof RolePermissions)[]): boolean {
  const { user } = useAuth();
  return permissions.every(permission => user?.permissions?.[permission] === true);
}

// Hook for checking if user has any of the permissions (OR logic)
export function useAnyPermission(permissions: (keyof RolePermissions)[]): boolean {
  const { user } = useAuth();
  return permissions.some(permission => user?.permissions?.[permission] === true);
}
