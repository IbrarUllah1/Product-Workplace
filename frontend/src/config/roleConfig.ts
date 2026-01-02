// Role-specific configurations for navigation, features, and permissions

export type RoleType = 'partner' | 'manager' | 'job-incharge' | 'team-member' | 'client' | 'internal-auditor' | 'external-reviewer';

export interface RoleConfig {
  name: string;
  defaultRoute: string;
  navigation: NavigationItem[];
  features: string[];
  permissions: string[];
  dashboardLayout: 'executive' | 'management' | 'operational' | 'client';
}

export interface NavigationItem {
  path: string;
  label: string;
  icon: string;
  badge?: number;
}

export const roleConfigs: Record<RoleType, RoleConfig> = {
  'partner': {
    name: 'Audit Firm Partner',
    defaultRoute: '/role-dashboard',
    dashboardLayout: 'executive',
    navigation: [
      { path: '/role-dashboard', label: 'Partner Dashboard', icon: 'LayoutDashboard' },
      { path: '/projects', label: 'All Projects', icon: 'FolderKanban' },
      { path: '/team', label: 'Firm Team', icon: 'Users' },
      { path: '/ai-hub', label: 'AI Analytics', icon: 'Brain' },
      { path: '/documents', label: 'Documents', icon: 'FileText' },
    ],
    features: [
      'view-all-projects',
      'approve-reports',
      'manage-firm',
      'view-financials',
      'ai-analytics',
      'quality-review',
      'partner-signature'
    ],
    permissions: [
      'all:read',
      'all:write',
      'all:delete',
      'reports:sign',
      'firm:manage',
      'users:manage'
    ]
  },

  'manager': {
    name: 'Audit Manager',
    defaultRoute: '/workflow',
    dashboardLayout: 'management',
    navigation: [
      { path: '/workflow', label: 'Workflow', icon: 'Workflow' },
      { path: '/team', label: 'Team Management', icon: 'Users' },
      { path: '/projects', label: 'Projects', icon: 'FolderKanban' },
      { path: '/task-assignment', label: 'Assign Tasks', icon: 'ClipboardCheck' },
      { path: '/documents', label: 'Documents', icon: 'FileText' },
      { path: '/ai-processor', label: 'AI Processor', icon: 'Zap' },
    ],
    features: [
      'create-tasks',
      'assign-tasks',
      'review-work',
      'approve-tasks',
      'manage-team',
      'view-reports',
      'ai-processing',
      'client-communication'
    ],
    permissions: [
      'projects:read',
      'projects:write',
      'tasks:create',
      'tasks:assign',
      'tasks:review',
      'team:view',
      'documents:upload',
      'reports:generate'
    ]
  },

  'job-incharge': {
    name: 'Job Incharge',
    defaultRoute: '/team',
    dashboardLayout: 'management',
    navigation: [
      { path: '/team', label: 'My Team', icon: 'Users' },
      { path: '/workflow', label: 'Workflow', icon: 'Workflow' },
      { path: '/my-workspace', label: 'My Work', icon: 'Target' },
      { path: '/task-assignment', label: 'Assign Tasks', icon: 'ClipboardCheck' },
      { path: '/team-board', label: 'Team Board', icon: 'Kanban' },
      { path: '/documents', label: 'Documents', icon: 'FileText' },
    ],
    features: [
      'assign-tasks',
      'review-work',
      'supervise-team',
      'quality-check',
      'document-review',
      'progress-tracking'
    ],
    permissions: [
      'tasks:create',
      'tasks:assign',
      'tasks:review',
      'team:view',
      'documents:review',
      'reports:view'
    ]
  },

  'team-member': {
    name: 'Audit Team Member',
    defaultRoute: '/my-workspace',
    dashboardLayout: 'operational',
    navigation: [
      { path: '/my-workspace', label: 'My Workspace', icon: 'Target' },
      { path: '/my-tasks', label: 'My Tasks', icon: 'CheckSquare' },
      { path: '/workflow', label: 'Workflow', icon: 'Workflow' },
      { path: '/documents', label: 'Documents', icon: 'FileText' },
      { path: '/ai-processor', label: 'AI Tools', icon: 'Zap' },
      { path: '/sampling', label: 'Sampling', icon: 'Calculator' },
    ],
    features: [
      'complete-tasks',
      'upload-workpapers',
      'use-ai-tools',
      'sampling-tools',
      'time-tracking',
      'submit-work'
    ],
    permissions: [
      'tasks:read',
      'tasks:update',
      'documents:upload',
      'documents:read',
      'tools:use'
    ]
  },

  'client': {
    name: 'Client Representative',
    defaultRoute: '/client-portal',
    dashboardLayout: 'client',
    navigation: [
      { path: '/client-portal', label: 'Client Portal', icon: 'UserCircle' },
      { path: '/documents', label: 'My Documents', icon: 'FileText' },
      { path: '/workflow', label: 'Audit Progress', icon: 'TrendingUp' },
    ],
    features: [
      'upload-documents',
      'view-progress',
      'respond-requests',
      'view-findings',
      'chat-auditor'
    ],
    permissions: [
      'documents:upload',
      'documents:read',
      'progress:view',
      'requests:respond'
    ]
  },

  'internal-auditor': {
    name: 'Internal Auditor',
    defaultRoute: '/my-tasks',
    dashboardLayout: 'operational',
    navigation: [
      { path: '/my-tasks', label: 'My Audits', icon: 'CheckSquare' },
      { path: '/workflow', label: 'Workflow', icon: 'Workflow' },
      { path: '/documents', label: 'Documents', icon: 'FileText' },
      { path: '/ai-processor', label: 'AI Tools', icon: 'Zap' },
      { path: '/projects', label: 'Projects', icon: 'FolderKanban' },
    ],
    features: [
      'internal-audit',
      'compliance-check',
      'risk-assessment',
      'control-testing',
      'report-findings'
    ],
    permissions: [
      'tasks:read',
      'tasks:update',
      'documents:read',
      'documents:upload',
      'findings:create'
    ]
  },

  'external-reviewer': {
    name: 'External Reviewer',
    defaultRoute: '/team-board',
    dashboardLayout: 'operational',
    navigation: [
      { path: '/team-board', label: 'Review Board', icon: 'Kanban' },
      { path: '/projects', label: 'Projects', icon: 'FolderKanban' },
      { path: '/documents', label: 'Documents', icon: 'FileText' },
      { path: '/workflow', label: 'Workflow', icon: 'Workflow' },
    ],
    features: [
      'quality-review',
      'peer-review',
      'compliance-check',
      'methodology-review',
      'provide-feedback'
    ],
    permissions: [
      'projects:read',
      'documents:read',
      'tasks:review',
      'feedback:provide'
    ]
  }
};

export const getRoleConfig = (role: RoleType): RoleConfig => {
  return roleConfigs[role] || roleConfigs['team-member'];
};

export const hasFeatureAccess = (role: RoleType, feature: string): boolean => {
  const config = getRoleConfig(role);
  return config.features.includes(feature);
};

export const hasPermission = (role: RoleType, permission: string): boolean => {
  const config = getRoleConfig(role);
  return config.permissions.includes(permission);
};
