// Task Workflow Management Types

export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TaskStatus = 'not-assigned' | 'assigned' | 'in-progress' | 'blocked' | 'submitted' | 'under-review' | 'completed' | 'rejected';
export type WorkflowStage = 'assignment' | 'work' | 'submission' | 'review' | 'completion';

// Manager Task Assignment
export interface TaskAssignment {
  id: string;
  taskName: string;
  description: string;
  auditArea: string;
  assignedTo: TeamMember;
  assignedBy: TeamMember;
  priority: TaskPriority;
  dueDate: Date;
  bufferDays: number;
  estimatedHours: number;
  status: TaskStatus;
  referenceDocuments: DocumentReference[];
  specialInstructions?: string;
  dependencies: string[];
  tags: string[];
  createdAt: Date;
  assignedAt?: Date;
  startedAt?: Date;
  completedAt?: Date;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'auditor' | 'senior' | 'manager' | 'partner';
  availability: TeamAvailability;
  skills: string[];
  currentWorkload: number;
  maxCapacity: number;
}

export interface TeamAvailability {
  status: 'available' | 'busy' | 'on-leave' | 'offline';
  currentTasks: number;
  hoursThisWeek: number;
  utilization: number;
  nextAvailable?: Date;
}

export interface DocumentReference {
  id: string;
  name: string;
  type: string;
  url: string;
  description?: string;
}

export interface TaskDependency {
  taskId: string;
  taskName: string;
  status: TaskStatus;
  isBlocking: boolean;
}

// Team Member Workspace
export interface WorkSession {
  id: string;
  taskId: string;
  startTime: Date;
  endTime?: Date;
  duration: number;
  activities: WorkActivity[];
  breaks: Break[];
  notes?: string;
}

export interface WorkActivity {
  type: 'analysis' | 'testing' | 'documentation' | 'review' | 'research';
  description: string;
  startTime: Date;
  duration: number;
}

export interface Break {
  startTime: Date;
  duration: number;
  reason?: string;
}

export interface WorkpaperSubmission {
  id: string;
  taskId: string;
  workpapers: Workpaper[];
  submittedBy: TeamMember;
  submittedAt: Date;
  status: 'pending' | 'under-review' | 'approved' | 'rejected';
  reviewedBy?: TeamMember;
  reviewedAt?: Date;
  feedback?: ReviewFeedback;
}

export interface Workpaper {
  id: string;
  name: string;
  type: 'excel' | 'word' | 'pdf' | 'image';
  fileUrl: string;
  size: number;
  version: number;
  description?: string;
  completionPercentage: number;
  qualityScore?: number;
}

export interface ReviewFeedback {
  overallRating: 1 | 2 | 3 | 4 | 5;
  comments: string;
  issues: ReviewIssue[];
  approvedWithChanges: boolean;
  requiredActions: string[];
}

export interface ReviewIssue {
  section: string;
  description: string;
  severity: 'minor' | 'moderate' | 'major';
  suggestedFix?: string;
}

export interface TaskNote {
  id: string;
  taskId: string;
  author: TeamMember;
  content: string;
  type: 'general' | 'question' | 'issue' | 'finding';
  createdAt: Date;
  attachments?: string[];
  mentions?: string[];
}

export interface TaskComment {
  id: string;
  taskId: string;
  author: TeamMember;
  content: string;
  createdAt: Date;
  replies: TaskComment[];
}

// Auto Tracking
export interface TimeTracking {
  taskId: string;
  totalTimeSpent: number;
  activeTime: number;
  idleTime: number;
  sessions: WorkSession[];
  dailyBreakdown: DailyTime[];
  lastActivity: Date;
}

export interface DailyTime {
  date: Date;
  hours: number;
  activities: WorkActivity[];
}

export interface ProgressTracking {
  taskId: string;
  overallProgress: number;
  stages: StageProgress[];
  completedSteps: string[];
  pendingSteps: string[];
  blockers: Blocker[];
  lastUpdated: Date;
}

export interface StageProgress {
  stage: string;
  percentage: number;
  status: 'not-started' | 'in-progress' | 'completed';
  startedAt?: Date;
  completedAt?: Date;
}

export interface Blocker {
  id: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  identifiedAt: Date;
  resolvedAt?: Date;
  resolution?: string;
  impact: string;
}

export interface QualityMetrics {
  taskId: string;
  completenessScore: number;
  accuracyScore: number;
  timelinessScore: number;
  documentationScore: number;
  overallScore: number;
  issues: QualityIssue[];
  strengths: string[];
  areasForImprovement: string[];
}

export interface QualityIssue {
  category: string;
  description: string;
  impact: number;
  recommendation: string;
}

export interface BottleneckDetection {
  taskId: string;
  isBottleneck: boolean;
  type?: 'resource' | 'dependency' | 'complexity' | 'review-delay';
  description?: string;
  suggestedAction?: string;
  estimatedDelay?: number;
  priority: number;
}

// Workflow Analytics
export interface TeamPerformance {
  memberId: string;
  memberName: string;
  tasksAssigned: number;
  tasksCompleted: number;
  tasksInProgress: number;
  averageCompletionTime: number;
  averageQualityScore: number;
  utilizationRate: number;
  bottlenecks: number;
  trend: 'improving' | 'stable' | 'declining';
}

export interface TaskWorkflowAnalytics {
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  blockedTasks: number;
  overdueTask: number;
  averageCompletionTime: number;
  bottleneckCount: number;
  teamUtilization: number;
  tasksByPriority: Record<TaskPriority, number>;
  tasksByStatus: Record<TaskStatus, number>;
  tasksByAuditArea: Record<string, number>;
}

export interface WorkflowNotification {
  id: string;
  type: 'task-assigned' | 'task-due-soon' | 'task-overdue' | 'review-requested' | 'review-completed' | 'blocker-identified';
  title: string;
  message: string;
  taskId?: string;
  priority: 'low' | 'medium' | 'high';
  read: boolean;
  createdAt: Date;
  actionUrl?: string;
}

export interface WorkflowSettings {
  autoTrackTime: boolean;
  trackIdleTime: boolean;
  idleTimeout: number;
  autoSaveInterval: number;
  notifyOnAssignment: boolean;
  notifyBeforeDueDate: number;
  notifyOnReview: boolean;
  showQualityMetrics: boolean;
  enableBottleneckDetection: boolean;
  collaborationMode: 'individual' | 'team';
}
