// Role-Based Access Control System

export type UserRole = 
  | 'team-member'
  | 'manager'
  | 'job-incharge'
  | 'partner'
  | 'client'
  | 'internal-auditor'
  | 'trainee'
  | 'admin'
  | 'external-reviewer';

// Legacy permissions interface (kept for ROLE_CONFIGS)
interface LegacyRolePermissions {
  canCreateTasks: boolean;
  canAssignTasks: boolean;
  canReviewWork: boolean;
  canViewTeamData: boolean;
  canViewClientData: boolean;
  canApproveWork: boolean;
  canManageProjects: boolean;
  canApproveTimesheets?: boolean;
  canViewFinancials?: boolean;
  canManageUsers?: boolean;
  canViewAllFinancials?: boolean;
  canSetFirmPolicy?: boolean;
  canUploadDocuments?: boolean;
  canViewProgress?: boolean;
  canAccessSensitiveData?: boolean;
  canAccessConfidentialData?: boolean;
}

export interface RoleDashboard {
  path: string;
  layout: string;
  features: string[];
  permissions: LegacyRolePermissions;
}

export const ROLE_CONFIGS: Record<UserRole, RoleDashboard> = {
  'team-member': {
    path: '/dashboard/team-member',
    layout: 'Simple, Task-Focused',
    features: [
      '✅ My Tasks (Assigned tasks only)',
      '⏱️ Time Tracker',
      '📁 My Documents',
      '📝 Submit Work',
      '📊 My Performance',
    ],
    permissions: {
      canCreateTasks: false,
      canAssignTasks: false,
      canReviewWork: false,
      canViewTeamData: false,
      canViewClientData: false,
      canApproveWork: false,
      canManageProjects: false,
    },
  },
  'manager': {
    path: '/dashboard/manager',
    layout: 'Management-Focused',
    features: [
      '👥 Team Overview',
      '📋 All Projects',
      '📊 Performance Analytics',
      '💰 Budget Tracking',
      '📅 Resource Allocation',
      '✅ Task Assignment',
      '🔍 Quality Review',
      '📞 Client Communication',
    ],
    permissions: {
      canCreateTasks: true,
      canAssignTasks: true,
      canReviewWork: true,
      canViewTeamData: true,
      canViewClientData: true,
      canApproveWork: true,
      canManageProjects: true,
      canApproveTimesheets: true,
      canViewFinancials: true,
    },
  },
  'job-incharge': {
    path: '/dashboard/job-incharge',
    layout: 'Team Supervision',
    features: [
      '👥 My Team Members',
      '✅ Review Submissions',
      '📋 Assign Tasks to Team',
      '📊 Team Performance',
      '⚠️ Bottleneck Detection',
      '📝 Quality Control',
      '⏰ Deadline Management',
      '📞 Team Communication',
    ],
    permissions: {
      canCreateTasks: true,
      canAssignTasks: true,
      canReviewWork: true,
      canViewTeamData: true,
      canViewClientData: false,
      canApproveWork: false,
      canManageProjects: false,
    },
  },
  'partner': {
    path: '/dashboard/partner',
    layout: 'Executive Overview',
    features: [
      '🏢 Firm Overview',
      '📈 Financial Analytics',
      '⚖️ Compliance Dashboard',
      '👥 All Teams Overview',
      '✅ Final Approvals',
      '📊 Quality Metrics',
      '💰 Profitability Analysis',
      '🎯 Strategic Planning',
    ],
    permissions: {
      canCreateTasks: true,
      canAssignTasks: true,
      canReviewWork: true,
      canViewTeamData: true,
      canViewClientData: true,
      canApproveWork: true,
      canManageProjects: true,
      canManageUsers: true,
      canViewAllFinancials: true,
      canSetFirmPolicy: true,
    },
  },
  'client': {
    path: '/client-portal',
    layout: 'Simple Client Portal',
    features: [
      '📊 Audit Progress',
      '📁 Document Upload',
      '❓ Q&A with Audit Team',
      '📅 Meeting Schedule',
      '📋 Action Items',
      '📄 Report Delivery',
      '💬 Secure Messaging',
    ],
    permissions: {
      canCreateTasks: false,
      canAssignTasks: false,
      canReviewWork: false,
      canViewTeamData: false,
      canViewClientData: true,
      canApproveWork: false,
      canManageProjects: false,
      canUploadDocuments: true,
      canViewProgress: true,
    },
  },
  // MERGED: Internal Auditor is now merged with Team Member
  'internal-auditor': {
    path: '/dashboard/team-member', // Redirects to team member dashboard
    layout: 'Simple, Task-Focused',
    features: [
      '✅ My Tasks (Assigned tasks only)',
      '⏱️ Time Tracker',
      '📁 My Documents',
      '📝 Submit Work',
      '📊 My Performance',
    ],
    permissions: {
      canCreateTasks: false,
      canAssignTasks: false,
      canReviewWork: false,
      canViewTeamData: false,
      canViewClientData: false,
      canApproveWork: false,
      canManageProjects: false,
    },
  },
  'external-reviewer': {
    path: '/dashboard/external-reviewer',
    layout: 'Quality Review Focused',
    features: [
      '🔍 Quality Review',
      '📋 Peer Review Tasks',
      '📊 Quality Metrics',
      '✅ Compliance Check',
      '📝 Review Notes',
      '📄 Report Templates',
      '📅 Review Schedule',
      '💬 Feedback System',
    ],
    permissions: {
      canCreateTasks: false,
      canAssignTasks: false,
      canReviewWork: true,
      canViewTeamData: false,
      canViewClientData: true,
      canApproveWork: false,
      canManageProjects: false,
      canAccessConfidentialData: true,
    },
  },
  'trainee': {
    path: '/dashboard/trainee',
    layout: 'Learning Focused',
    features: [
      '📚 Training Progress Tracking',
      '👨‍🏫 Mentor Assignment',
      '📖 Learning Materials Library',
      '📊 Performance Feedback',
      '👀 View-Only Task Access',
      '⏱️ Time Tracking',
      '🚫 Restricted Client Communication',
      '✍️ Co-sign Required for Submissions',
    ],
    permissions: {
      canCreateTasks: false,
      canAssignTasks: false,
      canReviewWork: false,
      canViewTeamData: false,
      canViewClientData: false,
      canApproveWork: false,
      canManageProjects: false,
    },
  },
  'admin': {
    path: '/dashboard/admin',
    layout: 'System Management',
    features: [
      '👥 User Management & Onboarding',
      '⚙️ System Configuration',
      '💳 Billing & Subscription Management',
      '📊 Report Generation for Leadership',
      '🔒 Data Backup & Security',
      '🔗 Integration Management',
      '🎫 Support Ticket Handling',
      '📧 System Notifications',
    ],
    permissions: {
      canCreateTasks: false,
      canAssignTasks: false,
      canReviewWork: false,
      canViewTeamData: true,
      canViewClientData: true,
      canApproveWork: false,
      canManageProjects: false,
      canManageUsers: true,
      canViewAllFinancials: true,
      canSetFirmPolicy: false,
    },
  },
};

// Helper function to detect role from employee ID
export function detectRoleFromEmployeeId(employeeId: string): UserRole {
  const prefix = employeeId.split('-')[0].toUpperCase();
  
  const roleMap: Record<string, UserRole> = {
    'EMP': 'team-member',
    'MGR': 'manager',
    'JIC': 'job-incharge',
    'PRT': 'partner',
    'CLI': 'client',
    'INT': 'internal-auditor',
    'TRN': 'trainee',
    'ADM': 'admin',
    'EXT': 'external-reviewer',
  };
  
  return roleMap[prefix] || 'team-member';
}

// Helper function to get role display name
export function getRoleDisplayName(role: UserRole): string {
  const displayNames: Record<UserRole, string> = {
    'team-member': 'Audit Team Member',
    'manager': 'Audit Manager',
    'job-incharge': 'Job Incharge',
    'partner': 'Partner',
    'client': 'Client Representative',
    'internal-auditor': 'Internal Auditor',
    'trainee': 'Trainee/Intern',
    'admin': 'Admin/Operations',
    'external-reviewer': 'External Reviewer',
  };
  
  return displayNames[role];
}

// Helper function to check if user has permission
export function hasPermission(
  userPermissions: RolePermissions,
  permission: keyof RolePermissions
): boolean {
  return !!userPermissions[permission];
}

// Helper function to get dashboard path for role
export function getDashboardPath(role: UserRole): string {
  return ROLE_CONFIGS[role].path;
}

// Helper function to get role permissions
export function getRolePermissions(role: UserRole): RolePermissions {
  return ROLE_PERMISSIONS[role];
}

// Legacy Permission type for backward compatibility
export type Permission =
  // Document permissions
  | 'documents:upload'
  | 'documents:view-own'
  | 'documents:view-all'
  | 'documents:approve'
  | 'documents:delete'
  
  // Task permissions
  | 'tasks:view-own'
  | 'tasks:view-team'
  | 'tasks:view-all'
  | 'tasks:create'
  | 'tasks:assign'
  | 'tasks:reassign'
  | 'tasks:complete'
  
  // Workpaper permissions
  | 'workpapers:upload'
  | 'workpapers:view-own'
  | 'workpapers:view-team'
  | 'workpapers:view-all'
  | 'workpapers:review'
  | 'workpapers:approve'
  
  // Finding permissions
  | 'findings:view-approved'
  | 'findings:view-draft'
  | 'findings:create'
  | 'findings:edit'
  | 'findings:approve'
  | 'findings:respond'
  
  // Time tracking permissions
  | 'time:track-own'
  | 'time:view-team'
  | 'time:view-all'
  | 'time:approve'
  
  // Progress tracking
  | 'progress:view-own'
  | 'progress:view-project'
  | 'progress:view-all'
  
  // Messaging permissions
  | 'messaging:client'
  | 'messaging:team'
  | 'messaging:view-all'
  
  // Review permissions
  | 'review:submit'
  | 'review:approve'
  | 'review:request-changes'
  | 'review:final-approve'
  
  // Analytics & Reporting
  | 'analytics:team'
  | 'analytics:firm'
  | 'analytics:profitability'
  
  // Admin permissions
  | 'admin:users'
  | 'admin:projects'
  | 'admin:settings';

export interface RolePermissions {
  role: UserRole;
  displayName: string;
  description: string;
  permissions: Permission[];
  features: {
    dashboard: boolean;
    teamBoard: boolean;
    clientPortal: boolean;
    aiHub: boolean;
    analytics: boolean;
    billing: boolean;
    administration: boolean;
  };
}

// Role definitions with permissions
export const ROLE_PERMISSIONS: Record<UserRole, RolePermissions> = {
  client: {
    role: 'client',
    displayName: 'Client',
    description: 'External client with limited access',
    permissions: [
      'documents:upload',
      'documents:view-own',
      'progress:view-project',
      'findings:view-approved',
      'findings:respond',
      'messaging:client',
    ],
    features: {
      dashboard: true,
      teamBoard: false,
      clientPortal: true,
      aiHub: false,
      analytics: false,
      billing: false,
      administration: false,
    },
  },
  auditor: {
    role: 'auditor',
    displayName: 'Audit Team Member',
    description: 'Field auditor with task-specific access',
    permissions: [
      'documents:upload',
      'documents:view-own',
      'tasks:view-own',
      'tasks:complete',
      'workpapers:upload',
      'workpapers:view-own',
      'workpapers:review',
      'findings:create',
      'findings:view-draft',
      'time:track-own',
      'progress:view-own',
      'messaging:team',
      'review:submit',
    ],
    features: {
      dashboard: true,
      teamBoard: false,
      clientPortal: false,
      aiHub: true,
      analytics: false,
      billing: false,
      administration: false,
    },
  },
  'team-member': {
    role: 'team-member',
    displayName: 'Audit Team Member',
    description: 'Field auditor with task-specific access',
    permissions: [
      'documents:upload',
      'documents:view-own',
      'tasks:view-own',
      'tasks:complete',
      'workpapers:upload',
      'workpapers:view-own',
      'workpapers:review',
      'findings:create',
      'findings:view-draft',
      'time:track-own',
      'progress:view-own',
      'messaging:team',
      'review:submit',
    ],
    features: {
      dashboard: true,
      teamBoard: false,
      clientPortal: false,
      aiHub: true,
      analytics: false,
      billing: false,
      administration: false,
    },
  },
  'job-incharge': {
    role: 'job-incharge',
    displayName: 'Job In-Charge',
    description: 'Team supervisor with review capabilities',
    permissions: [
      'documents:upload',
      'documents:view-all',
      'tasks:view-team',
      'tasks:create',
      'tasks:assign',
      'tasks:complete',
      'workpapers:upload',
      'workpapers:view-team',
      'workpapers:review',
      'workpapers:approve',
      'findings:view-draft',
      'findings:create',
      'findings:edit',
      'time:track-own',
      'time:view-team',
      'progress:view-project',
      'messaging:team',
      'review:submit',
      'review:approve',
      'review:request-changes',
      'analytics:team',
    ],
    features: {
      dashboard: true,
      teamBoard: true,
      clientPortal: false,
      aiHub: true,
      analytics: true,
      billing: false,
      administration: false,
    },
  },
  manager: {
    role: 'manager',
    displayName: 'Job In-Charge / Manager',
    description: 'Team lead with oversight and assignment capabilities',
    permissions: [
      'documents:upload',
      'documents:view-all',
      'documents:approve',
      'tasks:view-team',
      'tasks:create',
      'tasks:assign',
      'tasks:reassign',
      'tasks:complete',
      'workpapers:upload',
      'workpapers:view-team',
      'workpapers:review',
      'workpapers:approve',
      'findings:view-draft',
      'findings:create',
      'findings:edit',
      'findings:approve',
      'time:track-own',
      'time:view-team',
      'time:approve',
      'progress:view-project',
      'messaging:client',
      'messaging:team',
      'review:submit',
      'review:approve',
      'review:request-changes',
      'analytics:team',
    ],
    features: {
      dashboard: true,
      teamBoard: true,
      clientPortal: true,
      aiHub: true,
      analytics: true,
      billing: false,
      administration: false,
    },
  },
  partner: {
    role: 'partner',
    displayName: 'Partner / Firm Manager',
    description: 'Executive with full access and final approval authority',
    permissions: [
      'documents:upload',
      'documents:view-all',
      'documents:approve',
      'documents:delete',
      'tasks:view-all',
      'tasks:create',
      'tasks:assign',
      'tasks:reassign',
      'workpapers:view-all',
      'workpapers:review',
      'workpapers:approve',
      'findings:view-draft',
      'findings:view-approved',
      'findings:create',
      'findings:edit',
      'findings:approve',
      'time:view-all',
      'time:approve',
      'progress:view-all',
      'messaging:view-all',
      'review:final-approve',
      'analytics:team',
      'analytics:firm',
      'analytics:profitability',
      'admin:users',
      'admin:projects',
      'admin:settings',
    ],
    features: {
      dashboard: true,
      teamBoard: true,
      clientPortal: true,
      aiHub: true,
      analytics: true,
      billing: true,
      administration: true,
    },
  },
  'internal-auditor': {
    role: 'internal-auditor',
    displayName: 'Internal Auditor',
    description: 'Internal audit and compliance functions',
    permissions: [
      'documents:upload',
      'documents:view-all',
      'tasks:view-all',
      'tasks:create',
      'workpapers:view-all',
      'workpapers:review',
      'findings:view-draft',
      'findings:view-approved',
      'findings:create',
      'findings:edit',
      'time:track-own',
      'progress:view-all',
      'messaging:team',
      'review:submit',
      'analytics:firm',
    ],
    features: {
      dashboard: true,
      teamBoard: true,
      clientPortal: false,
      aiHub: true,
      analytics: true,
      billing: false,
      administration: false,
    },
  },
  'external-reviewer': {
    role: 'external-reviewer',
    displayName: 'External Reviewer',
    description: 'Quality review and peer audit',
    permissions: [
      'documents:view-all',
      'tasks:view-all',
      'workpapers:view-all',
      'workpapers:review',
      'findings:view-draft',
      'findings:view-approved',
      'findings:create',
      'time:track-own',
      'progress:view-all',
      'messaging:team',
      'review:submit',
      'review:approve',
      'review:request-changes',
    ],
    features: {
      dashboard: true,
      teamBoard: false,
      clientPortal: false,
      aiHub: false,
      analytics: false,
      billing: false,
      administration: false,
    },
  },
  'trainee': {
    role: 'trainee',
    displayName: 'Trainee / Intern',
    description: 'Learning-focused with limited access',
    permissions: [
      'documents:view-own',
      'tasks:view-own',
      'workpapers:view-own',
      'time:track-own',
      'progress:view-own',
      'messaging:team',
    ],
    features: {
      dashboard: true,
      teamBoard: false,
      clientPortal: false,
      aiHub: false,
      analytics: false,
      billing: false,
      administration: false,
    },
  },
  'admin': {
    role: 'admin',
    displayName: 'System Administrator',
    description: 'Full system access and configuration',
    permissions: [
      'documents:upload',
      'documents:view-all',
      'documents:approve',
      'documents:delete',
      'tasks:view-all',
      'tasks:create',
      'tasks:assign',
      'tasks:reassign',
      'workpapers:view-all',
      'workpapers:review',
      'workpapers:approve',
      'findings:view-draft',
      'findings:view-approved',
      'findings:create',
      'findings:edit',
      'findings:approve',
      'time:view-all',
      'time:approve',
      'progress:view-all',
      'messaging:view-all',
      'review:final-approve',
      'analytics:team',
      'analytics:firm',
      'analytics:profitability',
      'admin:users',
      'admin:projects',
      'admin:settings',
      'admin:system',
    ],
    features: {
      dashboard: true,
      teamBoard: true,
      clientPortal: true,
      aiHub: true,
      analytics: true,
      billing: true,
      administration: true,
    },
  },
};

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  firmId?: string;
  clientId?: string;
  assignedProjects: string[];
}

export interface AccessRule {
  resource: string;
  action: string;
  allowed: boolean;
  reason?: string;
}

// Helper function to check if user has access to feature
export const hasFeatureAccess = (user: User, feature: keyof RolePermissions['features']): boolean => {
  const rolePerms = ROLE_PERMISSIONS[user.role];
  return rolePerms.features[feature];
};

// Helper function to check multiple permissions (OR logic)
export const hasAnyPermission = (user: User, permissions: Permission[]): boolean => {
  const userPerms = ROLE_PERMISSIONS[user.role].permissions;
  return permissions.some(permission => userPerms.includes(permission));
};

// Helper function to check multiple permissions (AND logic)
export const hasAllPermissions = (user: User, permissions: Permission[]): boolean => {
  const userPerms = ROLE_PERMISSIONS[user.role].permissions;
  return permissions.every(permission => userPerms.includes(permission));
};

// Resource visibility rules
export interface VisibilityRule {
  canViewOwn: boolean;
  canViewTeam: boolean;
  canViewAll: boolean;
}

export const getTaskVisibility = (user: User): VisibilityRule => {
  return {
    canViewOwn: hasPermission(user, 'tasks:view-own'),
    canViewTeam: hasPermission(user, 'tasks:view-team'),
    canViewAll: hasPermission(user, 'tasks:view-all'),
  };
};

export const getWorkpaperVisibility = (user: User): VisibilityRule => {
  return {
    canViewOwn: hasPermission(user, 'workpapers:view-own'),
    canViewTeam: hasPermission(user, 'workpapers:view-team'),
    canViewAll: hasPermission(user, 'workpapers:view-all'),
  };
};

// Mock users for testing
export const mockUsers: User[] = [
  {
    id: 'client-1',
    name: 'John Smith',
    email: 'john.smith@abccorp.com',
    role: 'client',
    clientId: 'abc-corp',
    assignedProjects: ['proj-1'],
  },
  {
    id: 'auditor-1',
    name: 'Sarah Johnson',
    email: 'sarah.j@auditfirm.com',
    role: 'auditor',
    firmId: 'firm-1',
    assignedProjects: ['proj-1', 'proj-2'],
  },
  {
    id: 'manager-1',
    name: 'Mike Chen',
    email: 'mike.c@auditfirm.com',
    role: 'manager',
    firmId: 'firm-1',
    assignedProjects: ['proj-1', 'proj-2', 'proj-3'],
  },
  {
    id: 'partner-1',
    name: 'Emily Davis',
    email: 'emily.d@auditfirm.com',
    role: 'partner',
    firmId: 'firm-1',
    assignedProjects: ['proj-1', 'proj-2', 'proj-3', 'proj-4'],
  },
];
