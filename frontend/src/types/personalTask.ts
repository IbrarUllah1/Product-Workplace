export type TaskPriority = 'urgent' | 'high' | 'medium' | 'low';
export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'completed' | 'blocked';
export type TaskCategory = 'urgent' | 'today' | 'upcoming';

export interface TimeEstimate {
  estimated: number; // in hours
  actual?: number;   // in hours
  remaining?: number;
}

export interface PersonalTask {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  category: TaskCategory;
  dueDate: Date;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
  
  // Assignment
  assignedTo: string;
  projectId?: string;
  projectName?: string;
  clientName?: string;
  
  // Time tracking
  timeEstimate: TimeEstimate;
  
  // Organization
  tags: string[];
  
  // Flags
  isOverdue: boolean;
  isRecurring?: boolean;
  recurringPattern?: string;
  
  // Related items
  subtasks?: PersonalTask[];
  dependencies?: string[]; // Task IDs
  attachments?: TaskAttachment[];
  comments?: TaskComment[];
}

export interface TaskAttachment {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
  uploadedAt: Date;
}

export interface TaskComment {
  id: string;
  userId: string;
  userName: string;
  message: string;
  createdAt: Date;
}

export interface TaskFilter {
  status?: TaskStatus[];
  priority?: TaskPriority[];
  category?: TaskCategory[];
  projectId?: string;
  dateRange?: {
    start: Date;
    end: Date;
  };
  searchQuery?: string;
}

export interface DailyDigest {
  date: Date;
  urgent: PersonalTask[];
  today: PersonalTask[];
  upcoming: PersonalTask[];
  completed: PersonalTask[];
  totalHoursPlanned: number;
  totalHoursActual: number;
}
