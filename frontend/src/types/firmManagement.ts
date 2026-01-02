// Firm Management Types

export type Department = 'audit' | 'tax' | 'advisory' | 'quality-control';

export type MemberRole = 'senior-auditor' | 'junior-auditor' | 'intern' | 'specialist';

export type MemberStatus = 'pending' | 'active' | 'inactive' | 'suspended';

export type ProjectAssignmentStatus = 'pending-acceptance' | 'accepted' | 'declined' | 'in-progress' | 'completed';

export type TaskAcceptanceStatus = 'pending' | 'accepted' | 'declined' | 'clarification-requested';

export interface FirmProfile {
  id: string;
  name: string;
  registrationNumber: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  logo?: string;
  establishedYear: number;
  subscriptionPlan: 'basic' | 'professional' | 'enterprise';
  subscriptionExpiry: Date;
  complianceStandards: string[];
  auditStandardsLibrary: AuditStandard[];
}

export interface AuditStandard {
  id: string;
  name: string;
  code: string;
  description: string;
  category: string;
  lastUpdated: Date;
  documentUrl?: string;
}

export interface TeamMemberRequest {
  id: string;
  requestedBy: string; // Manager ID
  requestedAt: Date;
  status: 'pending' | 'approved' | 'rejected' | 'changes-requested';
  reviewedBy?: string; // Partner ID
  reviewedAt?: Date;
  reviewNotes?: string;
  
  // Member Details
  name: string;
  email: string;
  phone: string;
  role: MemberRole;
  department: Department;
  expectedStartDate: Date;
  accessLevel: 'full' | 'limited' | 'restricted';
  
  // Generated on Approval
  employeeId?: string;
  temporaryPassword?: string;
}

export interface TeamMember {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  role: MemberRole;
  department: Department;
  status: MemberStatus;
  joinDate: Date;
  managerId: string;
  accessLevel: 'full' | 'limited' | 'restricted';
  
  // Onboarding
  onboardingCompleted: boolean;
  onboardingChecklist: OnboardingChecklistItem[];
  profilePictureUrl?: string;
  
  // Performance
  completedTasks: number;
  averageQualityScore: number;
  utilizationRate: number; // 0-100%
  
  // Training
  completedTrainingModules: string[];
  certifications: string[];
}

export interface OnboardingChecklistItem {
  id: string;
  title: string;
  description: string;
  required: boolean;
  completed: boolean;
  completedAt?: Date;
  order: number;
}

export interface ProjectAssignment {
  id: string;
  projectId: string;
  projectName: string;
  clientName: string;
  assignedBy: string; // Manager ID
  assignedTo: string; // Job Incharge ID
  assignedAt: Date;
  
  status: ProjectAssignmentStatus;
  acceptedAt?: Date;
  declinedAt?: Date;
  declineReason?: string;
  changesRequested?: string;
  
  deadline: Date;
  budget: number;
  specialInstructions?: string;
  
  // Progress tracking
  tasksCreated: number;
  tasksCompleted: number;
  currentPhase: string;
}

export interface TaskAssignment {
  id: string;
  taskName: string;
  projectId: string;
  assignedBy: string; // Job Incharge ID
  assignedTo: string; // Team Member ID
  assignedAt: Date;
  
  status: TaskAcceptanceStatus;
  acceptedAt?: Date;
  declinedAt?: Date;
  declineReason?: string;
  clarificationRequest?: string;
  
  deadline: Date;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  estimatedHours: number;
  
  description: string;
  referenceDocuments: string[];
  specificInstructions: string;
  
  // Work tracking
  workStatus: 'not-started' | 'in-progress' | 'completed' | 'submitted';
  timeSpent: number;
  submittedAt?: Date;
}

export interface Notification {
  id: string;
  type: 'assignment' | 'review' | 'approval' | 'deadline' | 'system';
  title: string;
  message: string;
  recipientId: string;
  senderId?: string;
  createdAt: Date;
  read: boolean;
  readAt?: Date;
  actionRequired: boolean;
  actionUrl?: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  relatedEntityId?: string; // Project ID, Task ID, etc.
  relatedEntityType?: 'project' | 'task' | 'member-request' | 'document';
}

export interface ApprovalRequest {
  id: string;
  type: 'team-member' | 'project-change' | 'budget-increase' | 'deadline-extension';
  requestedBy: string;
  requestedAt: Date;
  status: 'pending' | 'approved' | 'rejected';
  reviewedBy?: string;
  reviewedAt?: Date;
  reviewNotes?: string;
  details: any;
}
