// Dashboard Mock Data
export interface DashboardStats {
  activeProjects: number;
  pendingTasks: number;
  completedThisMonth: number;
  teamMembers: number;
}

export interface CurrentProject {
  name: string;
  client: string;
  dueDate: string;
  progress: number;
  teamSize: number;
  status: 'on-track' | 'at-risk' | 'delayed';
}

export interface Deadline {
  id: string;
  title: string;
  project: string;
  dueDate: string;
  daysLeft: number;
  priority: 'high' | 'medium' | 'low';
}

export interface ActivityItem {
  id: string;
  type: 'document' | 'task' | 'comment' | 'upload';
  user: string;
  action: string;
  target: string;
  timestamp: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  status: 'online' | 'away' | 'offline';
  currentTask?: string;
}

// Mock Statistics
export const mockStats: DashboardStats = {
  activeProjects: 12,
  pendingTasks: 23,
  completedThisMonth: 47,
  teamMembers: 8
};

// Current Audit Project
export const mockCurrentProject: CurrentProject = {
  name: 'Q4 Financial Audit - ABC Corp',
  client: 'ABC Corporation',
  dueDate: 'Dec 31, 2025',
  progress: 68,
  teamSize: 5,
  status: 'on-track'
};

// Upcoming Deadlines
export const mockDeadlines: Deadline[] = [
  {
    id: '1',
    title: 'Submit Draft Financial Statements',
    project: 'ABC Corp Q4 Audit',
    dueDate: 'Dec 20, 2025',
    daysLeft: 1,
    priority: 'high'
  },
  {
    id: '2',
    title: 'Complete Risk Assessment Report',
    project: 'XYZ Ltd Annual Review',
    dueDate: 'Dec 22, 2025',
    daysLeft: 3,
    priority: 'high'
  },
  {
    id: '3',
    title: 'Internal Controls Testing',
    project: 'TechStart Startup Audit',
    dueDate: 'Dec 25, 2025',
    daysLeft: 6,
    priority: 'medium'
  },
  {
    id: '4',
    title: 'Client Meeting Preparation',
    project: 'Global Industries Audit',
    dueDate: 'Dec 28, 2025',
    daysLeft: 9,
    priority: 'low'
  }
];

// Recent Activity
export const mockActivities: ActivityItem[] = [
  {
    id: '1',
    type: 'document',
    user: 'Sarah Johnson',
    action: 'uploaded',
    target: 'Financial Statement Draft.xlsx',
    timestamp: '5 minutes ago'
  },
  {
    id: '2',
    type: 'task',
    user: 'Michael Chen',
    action: 'completed',
    target: 'Inventory Verification',
    timestamp: '23 minutes ago'
  },
  {
    id: '3',
    type: 'comment',
    user: 'Emily Rodriguez',
    action: 'commented on',
    target: 'Accounts Receivable Analysis',
    timestamp: '1 hour ago'
  },
  {
    id: '4',
    type: 'upload',
    user: 'David Kim',
    action: 'uploaded',
    target: 'Tax Documentation Package',
    timestamp: '2 hours ago'
  },
  {
    id: '5',
    type: 'task',
    user: 'Lisa Thompson',
    action: 'started',
    target: 'Fixed Assets Review',
    timestamp: '3 hours ago'
  },
  {
    id: '6',
    type: 'document',
    user: 'James Wilson',
    action: 'reviewed',
    target: 'Audit Engagement Letter',
    timestamp: '4 hours ago'
  }
];

// Team Members
export const mockTeamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Lead Auditor',
    status: 'online',
    currentTask: 'Reviewing Financial Statements'
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Senior Auditor',
    status: 'online',
    currentTask: 'Inventory Testing'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    role: 'Staff Auditor',
    status: 'online',
    currentTask: 'AR Confirmations'
  },
  {
    id: '4',
    name: 'David Kim',
    role: 'Senior Auditor',
    status: 'away',
    currentTask: 'Client Meeting'
  },
  {
    id: '5',
    name: 'Lisa Thompson',
    role: 'Staff Auditor',
    status: 'online',
    currentTask: 'Fixed Assets Verification'
  },
  {
    id: '6',
    name: 'James Wilson',
    role: 'Audit Manager',
    status: 'away',
    currentTask: 'Quality Review'
  },
  {
    id: '7',
    name: 'Amanda Foster',
    role: 'Staff Auditor',
    status: 'offline'
  },
  {
    id: '8',
    name: 'Robert Lee',
    role: 'IT Audit Specialist',
    status: 'online',
    currentTask: 'System Controls Testing'
  }
];

// Project List for Statistics
export const mockProjects = [
  'ABC Corp Q4 Audit',
  'XYZ Ltd Annual Review',
  'TechStart Startup Audit',
  'Global Industries Audit',
  'Retail Chain Store Audit',
  'Healthcare Provider Review',
  'Manufacturing Co. Audit',
  'Financial Services Compliance',
  'Non-Profit Organization Audit',
  'Real Estate Investment Trust',
  'E-Commerce Platform Audit',
  'Construction Company Review'
];
