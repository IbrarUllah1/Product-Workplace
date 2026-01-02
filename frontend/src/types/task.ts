// Task Management Types

export interface TeamMember {
  id: string;
  name: string;
  avatar?: string;
  role: string;
}

export interface TaskAttachment {
  id: string;
  taskId: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  fileUrl?: string;
  fileData?: string; // base64 for local storage
  thumbnailUrl?: string;
  uploadedBy: TeamMember;
  uploadedAt: string;
  documentId?: string; // Link to document management system
  versionNumber?: number;
}

export interface TaskComment {
  id: string;
  taskId: string;
  author: TeamMember;
  content: string;
  createdAt: string;
  updatedAt?: string;
  mentions?: string[]; // User IDs mentioned
  attachments?: TaskAttachment[];
}

export interface TimeEntry {
  id: string;
  taskId: string;
  user: TeamMember;
  startTime: string;
  endTime?: string;
  duration: number; // minutes
  description: string;
  billable: boolean;
  rate?: number; // hourly rate
  createdAt: string;
  isRunning?: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assignee?: TeamMember;
  dueDate: string;
  tags: string[];
  attachments: TaskAttachment[];
  comments: TaskComment[];
  timeEntries: TimeEntry[];
  totalTimeLogged?: number; // Total minutes
  createdAt: string;
  updatedAt: string;
  createdBy: TeamMember;
  projectId: string;
  auditArea?: string;
  checklistItems?: ChecklistItem[];
}

export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
  completedBy?: TeamMember;
  completedAt?: string;
}

export interface TimerState {
  taskId: string | null;
  startTime: string | null;
  elapsedSeconds: number;
  isRunning: boolean;
}

export interface TimesheetEntry {
  date: string;
  entries: TimeEntry[];
  totalHours: number;
  billableHours: number;
}
