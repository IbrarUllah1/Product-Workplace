// Collaboration Mock Data

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: string;
}

export interface UserPresence {
  userId: string;
  status: 'online' | 'away' | 'offline';
  currentPage?: string;
  lastSeen?: string;
}

export interface Activity {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  type: 'comment' | 'edit' | 'create' | 'complete' | 'upload' | 'mention' | 'status_change';
  targetType: 'task' | 'finding' | 'document' | 'template';
  targetId: string;
  targetName: string;
  description: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  type: 'mention' | 'assignment' | 'comment' | 'due_date' | 'status_change' | 'approval';
  title: string;
  message: string;
  from: {
    id: string;
    name: string;
    avatar?: string;
  };
  targetType?: 'task' | 'finding' | 'document' | 'template';
  targetId?: string;
  timestamp: string;
  read: boolean;
}

// Mock Users
export const mockUsers: User[] = [
  { id: '1', name: 'Sarah Johnson', email: 'sarah.j@audit.com', role: 'Lead Auditor' },
  { id: '2', name: 'Michael Chen', email: 'michael.c@audit.com', role: 'Senior Auditor' },
  { id: '3', name: 'Emily Rodriguez', email: 'emily.r@audit.com', role: 'Staff Auditor' },
  { id: '4', name: 'David Kim', email: 'david.k@audit.com', role: 'Senior Auditor' },
  { id: '5', name: 'Lisa Thompson', email: 'lisa.t@audit.com', role: 'Staff Auditor' },
];

// Mock Presence Data
export const mockPresence: UserPresence[] = [
  { userId: '1', status: 'online', currentPage: '/tasks' },
  { userId: '2', status: 'online', currentPage: '/findings' },
  { userId: '3', status: 'away', lastSeen: '5 minutes ago' },
  { userId: '4', status: 'online', currentPage: '/documents' },
  { userId: '5', status: 'offline', lastSeen: '2 hours ago' },
];

// Mock Activity Feed
export const mockActivities: Activity[] = [
  {
    id: 'act-1',
    userId: '2',
    userName: 'Michael Chen',
    type: 'complete',
    targetType: 'task',
    targetId: 'task-2',
    targetName: 'Review AR Aging Report',
    description: 'completed the task',
    timestamp: '2 minutes ago'
  },
  {
    id: 'act-2',
    userId: '1',
    userName: 'Sarah Johnson',
    type: 'comment',
    targetType: 'finding',
    targetId: 'finding-1',
    targetName: 'Inadequate segregation of duties',
    description: 'added a comment',
    timestamp: '15 minutes ago'
  },
  {
    id: 'act-3',
    userId: '4',
    userName: 'David Kim',
    type: 'upload',
    targetType: 'document',
    targetId: 'doc-new',
    targetName: 'Inventory Count Results.xlsx',
    description: 'uploaded a document',
    timestamp: '23 minutes ago'
  },
  {
    id: 'act-4',
    userId: '3',
    userName: 'Emily Rodriguez',
    type: 'status_change',
    targetType: 'task',
    targetId: 'task-7',
    targetName: 'Test Journal Entries',
    description: 'moved from In Progress to Review',
    timestamp: '1 hour ago'
  },
  {
    id: 'act-5',
    userId: '2',
    userName: 'Michael Chen',
    type: 'mention',
    targetType: 'finding',
    targetId: 'finding-2',
    targetName: 'Allowance for doubtful accounts',
    description: 'mentioned you in a comment',
    timestamp: '2 hours ago'
  },
  {
    id: 'act-6',
    userId: '1',
    userName: 'Sarah Johnson',
    type: 'create',
    targetType: 'finding',
    targetId: 'finding-9',
    targetName: 'IT Access Control Weakness',
    description: 'created a new finding',
    timestamp: '3 hours ago'
  },
  {
    id: 'act-7',
    userId: '5',
    userName: 'Lisa Thompson',
    type: 'edit',
    targetType: 'template',
    targetId: 'template-1',
    targetName: 'Cash Reconciliation Checklist',
    description: 'updated the template',
    timestamp: '4 hours ago'
  },
  {
    id: 'act-8',
    userId: '4',
    userName: 'David Kim',
    type: 'complete',
    targetType: 'task',
    targetId: 'task-12',
    targetName: 'Inventory Observation',
    description: 'completed the task',
    timestamp: '5 hours ago'
  }
];

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    type: 'mention',
    title: 'You were mentioned',
    message: 'Michael Chen mentioned you in a comment on "Allowance for doubtful accounts"',
    from: { id: '2', name: 'Michael Chen' },
    targetType: 'finding',
    targetId: 'finding-2',
    timestamp: '10 minutes ago',
    read: false
  },
  {
    id: 'notif-2',
    type: 'assignment',
    title: 'New task assigned',
    message: 'Sarah Johnson assigned you to "Test Revenue Recognition"',
    from: { id: '1', name: 'Sarah Johnson' },
    targetType: 'task',
    targetId: 'task-15',
    timestamp: '1 hour ago',
    read: false
  },
  {
    id: 'notif-3',
    type: 'due_date',
    title: 'Task due soon',
    message: '"Review Controls Documentation" is due in 2 days',
    from: { id: 'system', name: 'System' },
    targetType: 'task',
    targetId: 'task-8',
    timestamp: '3 hours ago',
    read: false
  },
  {
    id: 'notif-4',
    type: 'comment',
    title: 'New comment',
    message: 'Emily Rodriguez commented on "Inventory Count Results.xlsx"',
    from: { id: '3', name: 'Emily Rodriguez' },
    targetType: 'document',
    targetId: 'doc-4',
    timestamp: '5 hours ago',
    read: true
  },
  {
    id: 'notif-5',
    type: 'status_change',
    title: 'Status updated',
    message: 'Finding "Bank reconciliations not timely prepared" was marked as resolved',
    from: { id: '1', name: 'Sarah Johnson' },
    targetType: 'finding',
    targetId: 'finding-6',
    timestamp: '1 day ago',
    read: true
  },
  {
    id: 'notif-6',
    type: 'approval',
    title: 'Approval needed',
    message: 'David Kim submitted "SOX 404 Testing Results" for your review',
    from: { id: '4', name: 'David Kim' },
    targetType: 'document',
    targetId: 'doc-8',
    timestamp: '1 day ago',
    read: true
  }
];

// Helper functions
export function getPresenceStatus(userId: string): UserPresence | undefined {
  return mockPresence.find(p => p.userId === userId);
}

export function getUnreadNotifications(): Notification[] {
  return mockNotifications.filter(n => !n.read);
}

export function getUserById(userId: string): User | undefined {
  return mockUsers.find(u => u.id === userId);
}

export function getOnlineUsers(): User[] {
  const onlineUserIds = mockPresence
    .filter(p => p.status === 'online')
    .map(p => p.userId);
  return mockUsers.filter(u => onlineUserIds.includes(u.id));
}
