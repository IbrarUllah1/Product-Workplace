// Mock data for development and demonstration
import { Task, TeamMember, TaskAttachment, TaskComment, TimeEntry } from '../types/task';

export interface Workspace {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Project {
  id: string;
  workspaceId: string;
  name: string;
  client: string;
  status: 'Planning' | 'Fieldwork' | 'Review' | 'Reporting' | 'Completed';
  progress: number;
  dueDate: string;
  team: TeamMember[];
}

export interface Document {
  id: string;
  name: string;
  type: 'pdf' | 'excel' | 'word' | 'image';
  size: string;
  uploadedBy: TeamMember;
  uploadedAt: string;
  status: 'new' | 'reviewed' | 'approved';
}

export interface Comment {
  id: string;
  user: TeamMember;
  message: string;
  timestamp: string;
  mentions?: string[];
}

// Mock Workspaces
export const mockWorkspaces: Workspace[] = [
  { id: '1', name: 'ABC Corporation', icon: '🏢', color: '#3b82f6' },
  { id: '2', name: 'XYZ Industries', icon: '🏭', color: '#10b981' },
  { id: '3', name: 'Internal Audit', icon: '🔍', color: '#8b5cf6' },
];

// Mock Team Members
export const mockTeam: TeamMember[] = [
  { id: '1', name: 'John Doe', role: 'Senior Auditor' },
  { id: '2', name: 'Sarah Smith', role: 'Audit Manager' },
  { id: '3', name: 'Mike Johnson', role: 'Staff Auditor' },
  { id: '4', name: 'Emily Davis', role: 'IT Auditor' },
];

// Mock Projects
export const mockProjects: Project[] = [
  {
    id: '1',
    workspaceId: '1',
    name: 'Q4 Financial Audit',
    client: 'ABC Corporation',
    status: 'Fieldwork',
    progress: 65,
    dueDate: '2024-03-31',
    team: [mockTeam[0], mockTeam[1]],
  },
  {
    id: '2',
    workspaceId: '2',
    name: 'Compliance Review 2024',
    client: 'XYZ Industries',
    status: 'Planning',
    progress: 40,
    dueDate: '2024-04-15',
    team: [mockTeam[2], mockTeam[3]],
  },
  {
    id: '3',
    workspaceId: '3',
    name: 'IT Systems Audit',
    client: 'Internal',
    status: 'Review',
    progress: 85,
    dueDate: '2024-02-28',
    team: [mockTeam[3]],
  },
];

// Mock Tasks
export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Review financial statements',
    description: 'Analyze Q4 financial statements for accuracy and compliance',
    status: 'in-progress',
    priority: 'high',
    assignee: mockTeam[0],
    dueDate: '2024-01-20',
    tags: ['Financial', 'Priority'],
    attachments: [],
    comments: [],
    timeEntries: [],
    createdAt: '2024-01-10T09:00:00Z',
    updatedAt: '2024-01-15T14:30:00Z',
    createdBy: mockTeam[1],
    projectId: '1',
    auditArea: 'Financial Reporting',
  },
  {
    id: '2',
    title: 'Verify revenue recognition',
    description: 'Check revenue recognition policies against IFRS standards',
    status: 'todo',
    priority: 'high',
    assignee: mockTeam[1],
    dueDate: '2024-01-22',
    tags: ['Financial', 'IFRS'],
    attachments: [],
    comments: [],
    timeEntries: [],
    createdAt: '2024-01-11T10:00:00Z',
    updatedAt: '2024-01-11T10:00:00Z',
    createdBy: mockTeam[1],
    projectId: '1',
    auditArea: 'Revenue',
  },
  {
    id: '3',
    title: 'Test internal controls',
    description: 'Evaluate effectiveness of internal control systems',
    status: 'review',
    priority: 'medium',
    assignee: mockTeam[2],
    dueDate: '2024-01-18',
    tags: ['Controls'],
    attachments: [],
    comments: [],
    timeEntries: [],
    createdAt: '2024-01-09T08:00:00Z',
    updatedAt: '2024-01-16T16:00:00Z',
    createdBy: mockTeam[1],
    projectId: '1',
    auditArea: 'Internal Controls',
  },
  {
    id: '4',
    title: 'Prepare audit report draft',
    description: 'Compile findings and prepare initial draft report',
    status: 'todo',
    priority: 'medium',
    assignee: mockTeam[1],
    dueDate: '2024-01-25',
    tags: ['Report'],
    attachments: [],
    comments: [],
    timeEntries: [],
    createdAt: '2024-01-12T11:00:00Z',
    updatedAt: '2024-01-12T11:00:00Z',
    createdBy: mockTeam[1],
    projectId: '1',
    auditArea: 'Reporting',
  },
  {
    id: '5',
    title: 'Inventory count observation',
    description: 'Physical verification of year-end inventory',
    status: 'done',
    priority: 'urgent',
    assignee: mockTeam[0],
    dueDate: '2024-01-15',
    tags: ['Fieldwork', 'Inventory'],
    attachments: [],
    comments: [],
    timeEntries: [],
    createdAt: '2024-01-05T07:00:00Z',
    updatedAt: '2024-01-15T17:00:00Z',
    createdBy: mockTeam[1],
    projectId: '1',
    auditArea: 'Inventory',
  },
  {
    id: '6',
    title: 'Risk assessment workshop',
    description: 'Conduct risk assessment meeting with management',
    status: 'done',
    priority: 'high',
    assignee: mockTeam[1],
    dueDate: '2024-01-10',
    tags: ['Planning', 'Risk'],
    attachments: [],
    comments: [],
    timeEntries: [],
    createdAt: '2024-01-03T09:00:00Z',
    updatedAt: '2024-01-10T15:00:00Z',
    createdBy: mockTeam[1],
    projectId: '1',
    auditArea: 'Risk Assessment',
  },
];

// Mock Documents
export const mockDocuments: Document[] = [
  {
    id: '1',
    name: 'Financial_Statement_2024.pdf',
    type: 'pdf',
    size: '2.4 MB',
    uploadedBy: mockTeam[0],
    uploadedAt: '2024-01-15 10:30 AM',
    status: 'reviewed',
  },
  {
    id: '2',
    name: 'Trial_Balance.xlsx',
    type: 'excel',
    size: '856 KB',
    uploadedBy: mockTeam[1],
    uploadedAt: '2024-01-14 02:15 PM',
    status: 'approved',
  },
  {
    id: '3',
    name: 'Audit_Plan_Q4.docx',
    type: 'word',
    size: '1.2 MB',
    uploadedBy: mockTeam[1],
    uploadedAt: '2024-01-13 09:45 AM',
    status: 'approved',
  },
  {
    id: '4',
    name: 'Control_Testing_Results.pdf',
    type: 'pdf',
    size: '3.1 MB',
    uploadedBy: mockTeam[2],
    uploadedAt: '2024-01-12 04:20 PM',
    status: 'new',
  },
];

// Mock Comments
export const mockComments: Comment[] = [
  {
    id: '1',
    user: mockTeam[1],
    message: 'Great progress on the financial statement review! Can you also check the notes to the financial statements?',
    timestamp: '2024-01-15 11:30 AM',
    mentions: ['John Doe'],
  },
  {
    id: '2',
    user: mockTeam[0],
    message: '@Sarah Smith Will do! I noticed some discrepancies in Q3 that need clarification.',
    timestamp: '2024-01-15 11:45 AM',
    mentions: ['Sarah Smith'],
  },
  {
    id: '3',
    user: mockTeam[2],
    message: 'I\'ve completed the control testing. Results uploaded in the documents section.',
    timestamp: '2024-01-15 02:15 PM',
  },
  {
    id: '4',
    user: mockTeam[1],
    message: 'Excellent work team! Let\'s schedule a review meeting for tomorrow at 2 PM.',
    timestamp: '2024-01-15 03:30 PM',
  },
];

// Dashboard Stats
export const mockDashboardStats = {
  activeProjects: 12,
  completedTasks: 45,
  pendingTasks: 23,
  teamMembers: 8,
  documentsReviewed: 156,
  upcomingDeadlines: 5,
};

// Audit Phases
export const auditPhases = [
  { id: 'planning', name: 'Planning', icon: '📋', color: '#3b82f6' },
  { id: 'fieldwork', name: 'Fieldwork', icon: '🔍', color: '#f59e0b' },
  { id: 'review', name: 'Review', icon: '✓', color: '#8b5cf6' },
  { id: 'reporting', name: 'Reporting', icon: '📊', color: '#10b981' },
];

// Navigation Views
export const views = [
  { id: 'dashboard', name: 'Dashboard', icon: '📊', path: '/dashboard' },
  { id: 'role-dashboard', name: 'Role Dashboard', icon: '🛡️', path: '/role-dashboard' },
  { id: 'my-tasks', name: 'My Tasks', icon: '✅', path: '/my-tasks' },
  { id: 'my-workspace', name: 'My Workspace', icon: '🎯', path: '/my-workspace' },
  { id: 'team-board', name: 'Team Board', icon: '📋', path: '/team-board' },
  { id: 'task-assignment', name: 'Task Assignment', icon: '📝', path: '/task-assignment' },
  { id: 'project-folders', name: 'Project Folders', icon: '📁', path: '/project-folders' },
  { id: 'ai-hub', name: 'AI Hub', icon: '🤖', path: '/ai-hub' },
  { id: 'ai-processor', name: 'AI Processor', icon: '⚡', path: '/ai-processor' },
  { id: 'sampling', name: 'Sampling', icon: '🔢', path: '/sampling' },
  { id: 'client-portal', name: 'Client Portal', icon: '👤', path: '/client-portal' },
  { id: 'tasks', name: 'Tasks', icon: '☑️', path: '/tasks' },
  { id: 'progress', name: 'Progress', icon: '📈', path: '/progress' },
  { id: 'findings', name: 'Findings', icon: '🔍', path: '/findings' },
  { id: 'documents', name: 'Documents', icon: '📄', path: '/documents' },
  { id: 'time', name: 'Time Tracking', icon: '⏱️', path: '/time' },
  { id: 'billing', name: 'Billing', icon: '💰', path: '/billing' },
  { id: 'templates', name: 'Templates', icon: '📋', path: '/templates' },
];
