// Role-Based Authentication Service

import type { 
  UserRole, 
  EmployeeIdPrefix, 
  EmployeeProfile, 
  RolePermissions,
  RoleDetectionResult 
} from '../types/rbac';

// Role detection from Employee ID prefix
export const detectRoleFromEmployeeId = (employeeId: string): RoleDetectionResult => {
  const prefix = employeeId.substring(0, 4).toUpperCase() as EmployeeIdPrefix;
  
  const roleMap: Record<EmployeeIdPrefix, UserRole> = {
    'EMP-': 'team-member',
    'MGR-': 'manager',
    'JIC-': 'job-incharge',
    'PRT-': 'partner',
    'CLI-': 'client',
    'INT-': 'internal-auditor',
    'EXT-': 'external-reviewer',
    'TRN-': 'trainee',
    'ADM-': 'it-admin',
  };

  const detectedRole = roleMap[prefix];

  if (!detectedRole) {
    return {
      employeeId,
      detectedRole: 'team-member', // Default fallback
      prefix: 'EMP-',
      isValid: false,
      errorMessage: `Invalid employee ID format. Expected format: EMP-YYYY-NNN (e.g., EMP-2025-001)`,
    };
  }

  return {
    employeeId,
    detectedRole,
    prefix,
    isValid: true,
  };
};

// Get role permissions based on user role
export const getRolePermissions = (role: UserRole): RolePermissions => {
  const permissionsMap: Record<UserRole, RolePermissions> = {
    'team-member': {
      // View Permissions
      canViewOwnTasks: true,
      canViewTeamTasks: false,
      canViewAllProjects: false,
      canViewFinancials: false,
      canViewReports: false,
      canViewClientData: false,
      canViewFirmData: false,
      
      // Edit Permissions
      canEditOwnTasks: true,
      canEditTeamTasks: false,
      canEditProjects: false,
      canEditDocuments: true,
      canEditFinancials: false,
      
      // Action Permissions
      canApproveWork: false,
      canAssignTasks: false,
      canManageTeam: false,
      canManageClients: false,
      canGenerateReports: false,
      canExportData: false,
      canDeleteDocuments: false,
      
      // Special Permissions
      canAccessAdminPanel: false,
      canManageFirm: false,
      canReviewQuality: false,
      canPerformAudit: false,
      
      // Dashboard Access
      dashboardAccess: ['/team-member-dashboard', '/my-tasks', '/my-workspace', '/documents'],
    },

    'manager': {
      // View Permissions
      canViewOwnTasks: true,
      canViewTeamTasks: true,
      canViewAllProjects: false,
      canViewFinancials: true,
      canViewReports: true,
      canViewClientData: true,
      canViewFirmData: false,
      
      // Edit Permissions
      canEditOwnTasks: true,
      canEditTeamTasks: true,
      canEditProjects: true,
      canEditDocuments: true,
      canEditFinancials: false,
      
      // Action Permissions
      canApproveWork: true,
      canAssignTasks: true,
      canManageTeam: true,
      canManageClients: false,
      canGenerateReports: true,
      canExportData: true,
      canDeleteDocuments: true,
      
      // Special Permissions
      canAccessAdminPanel: false,
      canManageFirm: false,
      canReviewQuality: true,
      canPerformAudit: false,
      
      // Dashboard Access
      dashboardAccess: [
        '/manager-dashboard',
        '/team',
        '/team-approvals',
        '/projects',
        '/documents',
        '/time',
        '/billing',
      ],
    },

    'job-incharge': {
      // View Permissions
      canViewOwnTasks: true,
      canViewTeamTasks: true,
      canViewAllProjects: true,
      canViewFinancials: true,
      canViewReports: true,
      canViewClientData: true,
      canViewFirmData: false,
      
      // Edit Permissions
      canEditOwnTasks: true,
      canEditTeamTasks: true,
      canEditProjects: true,
      canEditDocuments: true,
      canEditFinancials: true,
      
      // Action Permissions
      canApproveWork: true,
      canAssignTasks: true,
      canManageTeam: true,
      canManageClients: true,
      canGenerateReports: true,
      canExportData: true,
      canDeleteDocuments: true,
      
      // Special Permissions
      canAccessAdminPanel: false,
      canManageFirm: false,
      canReviewQuality: true,
      canPerformAudit: false,
      
      // Dashboard Access
      dashboardAccess: [
        '/job-incharge-dashboard',
        '/projects',
        '/team',
        '/progress',
        '/findings',
        '/documents',
        '/time',
        '/billing',
      ],
    },

    'partner': {
      // View Permissions
      canViewOwnTasks: true,
      canViewTeamTasks: true,
      canViewAllProjects: true,
      canViewFinancials: true,
      canViewReports: true,
      canViewClientData: true,
      canViewFirmData: true,
      
      // Edit Permissions
      canEditOwnTasks: true,
      canEditTeamTasks: true,
      canEditProjects: true,
      canEditDocuments: true,
      canEditFinancials: true,
      
      // Action Permissions
      canApproveWork: true,
      canAssignTasks: true,
      canManageTeam: true,
      canManageClients: true,
      canGenerateReports: true,
      canExportData: true,
      canDeleteDocuments: true,
      
      // Special Permissions
      canAccessAdminPanel: true,
      canManageFirm: true,
      canReviewQuality: true,
      canPerformAudit: false,
      
      // Dashboard Access
      dashboardAccess: [
        '/partner-dashboard',
        '/firm-management',
        '/projects',
        '/team',
        '/progress',
        '/findings',
        '/documents',
        '/time',
        '/billing',
        '/ai-hub',
        '/templates',
      ],
    },

    'client': {
      // View Permissions
      canViewOwnTasks: false,
      canViewTeamTasks: false,
      canViewAllProjects: false,
      canViewFinancials: false,
      canViewReports: true,
      canViewClientData: true,
      canViewFirmData: false,
      
      // Edit Permissions
      canEditOwnTasks: false,
      canEditTeamTasks: false,
      canEditProjects: false,
      canEditDocuments: false,
      canEditFinancials: false,
      
      // Action Permissions
      canApproveWork: false,
      canAssignTasks: false,
      canManageTeam: false,
      canManageClients: false,
      canGenerateReports: false,
      canExportData: false,
      canDeleteDocuments: false,
      
      // Special Permissions
      canAccessAdminPanel: false,
      canManageFirm: false,
      canReviewQuality: false,
      canPerformAudit: false,
      
      // Dashboard Access
      dashboardAccess: ['/client-portal', '/documents'],
    },

    'internal-auditor': {
      // View Permissions
      canViewOwnTasks: true,
      canViewTeamTasks: true,
      canViewAllProjects: true,
      canViewFinancials: true,
      canViewReports: true,
      canViewClientData: true,
      canViewFirmData: true,
      
      // Edit Permissions
      canEditOwnTasks: true,
      canEditTeamTasks: false,
      canEditProjects: false,
      canEditDocuments: true,
      canEditFinancials: false,
      
      // Action Permissions
      canApproveWork: false,
      canAssignTasks: false,
      canManageTeam: false,
      canManageClients: false,
      canGenerateReports: true,
      canExportData: true,
      canDeleteDocuments: false,
      
      // Special Permissions
      canAccessAdminPanel: false,
      canManageFirm: false,
      canReviewQuality: true,
      canPerformAudit: true,
      
      // Dashboard Access
      dashboardAccess: [
        '/internal-auditor-dashboard',
        '/findings',
        '/documents',
        '/progress',
        '/ai-hub',
      ],
    },

    'external-reviewer': {
      // View Permissions
      canViewOwnTasks: true,
      canViewTeamTasks: false,
      canViewAllProjects: true,
      canViewFinancials: false,
      canViewReports: true,
      canViewClientData: false,
      canViewFirmData: false,
      
      // Edit Permissions
      canEditOwnTasks: true,
      canEditTeamTasks: false,
      canEditProjects: false,
      canEditDocuments: true,
      canEditFinancials: false,
      
      // Action Permissions
      canApproveWork: false,
      canAssignTasks: false,
      canManageTeam: false,
      canManageClients: false,
      canGenerateReports: true,
      canExportData: true,
      canDeleteDocuments: false,
      
      // Special Permissions
      canAccessAdminPanel: false,
      canManageFirm: false,
      canReviewQuality: true,
      canPerformAudit: false,
      
      // Dashboard Access
      dashboardAccess: [
        '/external-reviewer-dashboard',
        '/findings',
        '/documents',
        '/progress',
      ],
    },

    'trainee': {
      // View Permissions
      canViewOwnTasks: true,
      canViewTeamTasks: false,
      canViewAllProjects: false,
      canViewFinancials: false,
      canViewReports: false,
      canViewClientData: false,
      canViewFirmData: false,
      
      // Edit Permissions
      canEditOwnTasks: false,
      canEditTeamTasks: false,
      canEditProjects: false,
      canEditDocuments: false,
      canEditFinancials: false,
      
      // Action Permissions
      canApproveWork: false,
      canAssignTasks: false,
      canManageTeam: false,
      canManageClients: false,
      canGenerateReports: false,
      canExportData: false,
      canDeleteDocuments: false,
      
      // Special Permissions
      canAccessAdminPanel: false,
      canManageFirm: false,
      canReviewQuality: false,
      canPerformAudit: false,
      
      // Dashboard Access
      dashboardAccess: ['/trainee-dashboard', '/my-tasks', '/documents'],
    },

    'it-admin': {
      // View Permissions
      canViewOwnTasks: true,
      canViewTeamTasks: true,
      canViewAllProjects: true,
      canViewFinancials: true,
      canViewReports: true,
      canViewClientData: true,
      canViewFirmData: true,
      
      // Edit Permissions
      canEditOwnTasks: true,
      canEditTeamTasks: true,
      canEditProjects: true,
      canEditDocuments: true,
      canEditFinancials: true,
      
      // Action Permissions
      canApproveWork: true,
      canAssignTasks: true,
      canManageTeam: true,
      canManageClients: true,
      canGenerateReports: true,
      canExportData: true,
      canDeleteDocuments: true,
      
      // Special Permissions
      canAccessAdminPanel: true,
      canManageFirm: true,
      canReviewQuality: true,
      canPerformAudit: false,
      
      // Dashboard Access
      dashboardAccess: [
        '/it-admin-dashboard',
        '/team',
        '/firm-management',
        '/documents',
        '/reports',
      ],
    },
  };

  return permissionsMap[role];
};

// Get dashboard route based on role
export const getDashboardRoute = (role: UserRole): string => {
  const routeMap: Record<UserRole, string> = {
    'team-member': '/team-member-dashboard',
    'manager': '/manager-dashboard',
    'job-incharge': '/job-incharge-dashboard',
    'partner': '/partner-dashboard',
    'client': '/client-portal',
    'internal-auditor': '/internal-auditor-dashboard',
    'external-reviewer': '/external-reviewer-dashboard',
    'trainee': '/trainee-dashboard',
    'it-admin': '/it-admin-dashboard',
  };

  return routeMap[role];
};

// Check if user has specific permission
export const hasPermission = (
  profile: EmployeeProfile,
  permission: keyof RolePermissions
): boolean => {
  return profile.permissions[permission] as boolean;
};

// Check if user can access a specific route
export const canAccessRoute = (profile: EmployeeProfile, route: string): boolean => {
  return profile.permissions.dashboardAccess.includes(route);
};

// Get role display name
export const getRoleDisplayName = (role: UserRole): string => {
  const displayNameMap: Record<UserRole, string> = {
    'team-member': 'Team Member',
    'manager': 'Manager',
    'job-incharge': 'Job Incharge',
    'partner': 'Partner',
    'client': 'Client',
    'internal-auditor': 'Internal Auditor',
    'external-reviewer': 'External Reviewer',
    'trainee': 'Trainee',
    'it-admin': 'IT Administrator',
  };

  return displayNameMap[role];
};

// Validate employee ID format
export const validateEmployeeId = (employeeId: string): boolean => {
  // Format: XXX-YYYY-NNN (e.g., EMP-2025-001, MGR-2025-010)
  const pattern = /^(EMP|MGR|JIC|PRT|CLI|INT|EXT)-\d{4}-\d{3}$/;
  return pattern.test(employeeId);
};

// Create mock employee profile for testing
export const createMockProfile = (employeeId: string, name: string, email: string): EmployeeProfile => {
  const roleDetection = detectRoleFromEmployeeId(employeeId);
  const role = roleDetection.detectedRole;
  const permissions = getRolePermissions(role);

  return {
    id: `user-${employeeId}`,
    employeeId,
    name,
    email,
    role,
    permissions,
    joinDate: new Date('2025-01-01'),
    lastLogin: new Date(),
  };
};

// AuthService class for managing authentication and role-based access
export class AuthService {
  private currentUser: EmployeeProfile | null = null;

  // Login with employee ID detection
  login(employeeId: string, name: string, email: string): EmployeeProfile {
    const profile = createMockProfile(employeeId, name, email);
    this.currentUser = profile;
    
    // Store in session storage
    sessionStorage.setItem('currentUser', JSON.stringify(profile));
    sessionStorage.setItem('authToken', `token-${employeeId}`);
    
    return profile;
  }

  // Logout
  logout(): void {
    this.currentUser = null;
    sessionStorage.removeItem('currentUser');
    sessionStorage.removeItem('authToken');
  }

  // Get current user
  getCurrentUser(): EmployeeProfile | null {
    if (this.currentUser) return this.currentUser;

    const stored = sessionStorage.getItem('currentUser');
    if (stored) {
      this.currentUser = JSON.parse(stored);
      return this.currentUser;
    }

    return null;
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  }

  // Get user role
  getUserRole(): UserRole | null {
    const user = this.getCurrentUser();
    return user ? user.role : null;
  }

  // Check permission
  hasPermission(permission: keyof RolePermissions): boolean {
    const user = this.getCurrentUser();
    if (!user) return false;
    return hasPermission(user, permission);
  }

  // Can access route
  canAccessRoute(route: string): boolean {
    const user = this.getCurrentUser();
    if (!user) return false;
    return canAccessRoute(user, route);
  }

  // Get dashboard redirect
  getDashboardRedirect(): string {
    const user = this.getCurrentUser();
    if (!user) return '/login';
    return getDashboardRoute(user.role);
  }
}

// Singleton instance
export const authService = new AuthService();
