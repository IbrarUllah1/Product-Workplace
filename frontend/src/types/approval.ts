// Complete Project Approval System Types

export type ApprovalStage = 
  | 'draft'
  | 'planning'
  | 'execution'
  | 'review'
  | 'approval'
  | 'delivery'
  | 'archive';

export type ApprovalStatus = 
  | 'pending'
  | 'in-progress'
  | 'approved'
  | 'rejected'
  | 'revision-requested'
  | 'completed';

export type ApprovalAction = 
  | 'approve'
  | 'approve-with-comments'
  | 'approve-with-qualification'
  | 'request-revisions'
  | 'reject'
  | 'escalate'
  | 'hold';

export interface ApprovalDecision {
  action: ApprovalAction;
  comments: string;
  timestamp: Date;
  approver: {
    id: string;
    name: string;
    role: string;
  };
  digitalSignature?: {
    hash: string;
    ipAddress: string;
    timestamp: Date;
  };
}

export interface ApprovalStageConfig {
  stage: ApprovalStage;
  stageNumber: number;
  label: string;
  description: string;
  responsible: string[];
  nextStage: ApprovalStage | null;
  previousStage: ApprovalStage | null;
  requiredActions: string[];
  approvalRequired: boolean;
  approver: string[];
}

export interface ProjectApproval {
  projectId: string;
  currentStage: ApprovalStage;
  status: ApprovalStatus;
  progress: number;
  stages: {
    [key in ApprovalStage]: {
      status: ApprovalStatus;
      startDate?: Date;
      completedDate?: Date;
      assignedTo?: string;
      dueDate?: Date;
      decisions: ApprovalDecision[];
    };
  };
  timeline: ApprovalTimeline[];
}

export interface ApprovalTimeline {
  id: string;
  stage: ApprovalStage;
  action: string;
  actor: {
    id: string;
    name: string;
    role: string;
  };
  timestamp: Date;
  comments?: string;
  documents?: string[];
}

// Stage 1: Draft & Initiation
export interface ProjectDraft {
  clientName: string;
  clientDetails: string;
  auditType: 'financial' | 'internal' | 'compliance' | 'operational';
  engagementPeriod: {
    start: Date;
    end: Date;
  };
  initialBudget: number;
  tentativeTimeline: string;
  assignedManager: string;
  riskAssessment?: RiskAssessment;
  conflictCheck?: ConflictCheck;
}

export interface RiskAssessment {
  overallRisk: 'low' | 'medium' | 'high';
  riskFactors: {
    category: string;
    level: 'low' | 'medium' | 'high';
    description: string;
  }[];
  mitigationStrategy: string;
}

export interface ConflictCheck {
  hasConflict: boolean;
  conflictDetails?: string;
  resolution?: string;
  approvedBy?: string;
}

// Stage 2: Planning & Setup
export interface ProjectPlan {
  detailedPlan: string;
  auditAreas: AuditArea[];
  auditProcedures: AuditProcedure[];
  assignedJobIncharge: string;
  timeline: ProjectMilestone[];
  budgetBreakdown: BudgetItem[];
  methodology: string;
  complianceRequirements: string[];
}

export interface AuditArea {
  id: string;
  name: string;
  description: string;
  riskLevel: 'low' | 'medium' | 'high';
  priority: number;
  estimatedHours: number;
}

export interface AuditProcedure {
  id: string;
  areaId: string;
  description: string;
  steps: string[];
  expectedEvidence: string[];
  assignedTo?: string;
}

export interface ProjectMilestone {
  id: string;
  name: string;
  description: string;
  dueDate: Date;
  status: 'pending' | 'in-progress' | 'completed' | 'overdue';
  dependencies?: string[];
}

export interface BudgetItem {
  category: string;
  description: string;
  estimatedAmount: number;
  actualAmount?: number;
  variance?: number;
}

// Stage 3: Execution & Fieldwork
export interface TaskAssignment {
  taskId: string;
  taskName: string;
  description: string;
  assignedTo: string;
  assignedBy: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate: Date;
  estimatedHours: number;
  status: 'not-started' | 'in-progress' | 'completed' | 'blocked';
  dependencies?: string[];
}

export interface WorkExecution {
  taskId: string;
  completedBy: string;
  completionDate: Date;
  actualHours: number;
  findings: Finding[];
  evidence: Evidence[];
  notes: string;
}

export interface Finding {
  id: string;
  category: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  recommendation: string;
  managementResponse?: string;
  status: 'open' | 'in-progress' | 'resolved' | 'accepted';
}

export interface Evidence {
  id: string;
  type: 'document' | 'photo' | 'screenshot' | 'data-file' | 'video';
  fileName: string;
  fileUrl: string;
  uploadedBy: string;
  uploadedAt: Date;
  description: string;
  tags: string[];
}

// Stage 4: Review & Validation
export interface WorkpaperReview {
  workpaperId: string;
  reviewLevel: 'job-incharge' | 'manager' | 'partner';
  reviewer: string;
  reviewDate: Date;
  completenessScore: number;
  accuracyScore: number;
  qualityScore: number;
  complianceScore: number;
  overallScore: number;
  comments: ReviewComment[];
  decision: 'approve' | 'request-revisions' | 'hold' | 'escalate';
  nextReviewer?: string;
}

export interface ReviewComment {
  id: string;
  reviewer: string;
  timestamp: Date;
  section: string;
  comment: string;
  type: 'issue' | 'question' | 'suggestion' | 'approval';
  resolved: boolean;
  resolution?: string;
}

// Stage 5: Final Approval & Sign-Off
export interface FinalApproval {
  projectId: string;
  submittedBy: string;
  submittedDate: Date;
  reviewItems: FinalReviewItem[];
  partnerDecision: ApprovalDecision;
  qualityMetrics: QualityMetrics;
  comparisonWithPriorYear?: PriorYearComparison;
}

export interface FinalReviewItem {
  category: string;
  item: string;
  status: 'complete' | 'incomplete' | 'needs-review';
  reviewer: string;
  notes: string;
}

export interface QualityMetrics {
  overallScore: number;
  technicalQuality: number;
  documentationQuality: number;
  complianceScore: number;
  timeliness: number;
  budgetAdherence: number;
}

export interface PriorYearComparison {
  priorYearId: string;
  varianceAnalysis: {
    category: string;
    priorYear: number;
    currentYear: number;
    variance: number;
    explanation: string;
  }[];
}

// Stage 6: Delivery & Client Acceptance
export interface ClientDelivery {
  projectId: string;
  deliveryMethod: 'portal' | 'email' | 'physical' | 'hybrid';
  deliveryPackage: DeliveryDocument[];
  deliveredBy: string;
  deliveryDate: Date;
  clientAcceptance?: ClientAcceptance;
  trackingInfo?: DeliveryTracking;
}

export interface DeliveryDocument {
  type: 'audit-report' | 'management-letter' | 'financial-statements' | 'schedules' | 'invoice';
  fileName: string;
  fileUrl: string;
  documentHash: string;
  generatedDate: Date;
  signedBy?: string[];
}

export interface ClientAcceptance {
  acceptedBy: string;
  acceptanceDate: Date;
  status: 'acknowledged' | 'clarification-requested' | 'concerns-raised' | 'accepted';
  comments?: string;
  followUpRequired: boolean;
}

export interface DeliveryTracking {
  method: string;
  trackingNumber?: string;
  sentDate: Date;
  readReceipt?: Date;
  downloadTracking?: {
    downloadedBy: string;
    downloadDate: Date;
    ipAddress: string;
  }[];
}

// Stage 7: Archival & Follow-Up
export interface ProjectArchival {
  projectId: string;
  archivedDate: Date;
  retentionPeriod: number; // in years
  archiveLocation: string;
  accessLevel: 'partner-only' | 'authorized-users';
  backupLocations: string[];
  archiveStatus: 'active' | 'archived' | 'destroyed';
  destructionDate?: Date;
}

export interface FollowUpAction {
  id: string;
  projectId: string;
  type: 'satisfaction-survey' | 'action-tracking' | 'next-audit-planning' | 'compliance-update';
  scheduledDate: Date;
  completedDate?: Date;
  assignedTo: string;
  status: 'pending' | 'completed' | 'overdue';
  notes?: string;
}

// Complete Workflow Constants
export const APPROVAL_STAGES: ApprovalStageConfig[] = [
  {
    stage: 'draft',
    stageNumber: 1,
    label: 'Draft & Initiation',
    description: 'Project creation and initial approval',
    responsible: ['manager'],
    nextStage: 'planning',
    previousStage: null,
    requiredActions: ['Create project', 'Submit for partner review'],
    approvalRequired: true,
    approver: ['partner'],
  },
  {
    stage: 'planning',
    stageNumber: 2,
    label: 'Planning & Setup',
    description: 'Detailed planning and plan approval',
    responsible: ['manager'],
    nextStage: 'execution',
    previousStage: 'draft',
    requiredActions: ['Create detailed plan', 'Assign job incharge', 'Submit plan for approval'],
    approvalRequired: true,
    approver: ['partner'],
  },
  {
    stage: 'execution',
    stageNumber: 3,
    label: 'Execution & Fieldwork',
    description: 'Team assignment and work execution',
    responsible: ['job-incharge', 'team-member'],
    nextStage: 'review',
    previousStage: 'planning',
    requiredActions: ['Assign tasks', 'Complete audit procedures', 'Document findings'],
    approvalRequired: false,
    approver: [],
  },
  {
    stage: 'review',
    stageNumber: 4,
    label: 'Review & Validation',
    description: 'Workpaper review and validation',
    responsible: ['job-incharge', 'manager'],
    nextStage: 'approval',
    previousStage: 'execution',
    requiredActions: ['Review workpapers', 'Validate findings', 'Manager approval'],
    approvalRequired: true,
    approver: ['job-incharge', 'manager'],
  },
  {
    stage: 'approval',
    stageNumber: 5,
    label: 'Final Approval & Sign-Off',
    description: 'Partner final review and digital sign-off',
    responsible: ['partner'],
    nextStage: 'delivery',
    previousStage: 'review',
    requiredActions: ['Partner review', 'Quality check', 'Digital signature'],
    approvalRequired: true,
    approver: ['partner'],
  },
  {
    stage: 'delivery',
    stageNumber: 6,
    label: 'Delivery & Client Acceptance',
    description: 'Client delivery and acceptance',
    responsible: ['manager'],
    nextStage: 'archive',
    previousStage: 'approval',
    requiredActions: ['Prepare delivery package', 'Deliver to client', 'Obtain acceptance'],
    approvalRequired: false,
    approver: [],
  },
  {
    stage: 'archive',
    stageNumber: 7,
    label: 'Archival & Follow-Up',
    description: 'Project archival and follow-up scheduling',
    responsible: ['admin'],
    nextStage: null,
    previousStage: 'delivery',
    requiredActions: ['Archive files', 'Schedule follow-ups', 'Secure storage'],
    approvalRequired: false,
    approver: [],
  },
];

// Helper Functions
export function getStageConfig(stage: ApprovalStage): ApprovalStageConfig | undefined {
  return APPROVAL_STAGES.find(s => s.stage === stage);
}

export function getNextStage(currentStage: ApprovalStage): ApprovalStage | null {
  const config = getStageConfig(currentStage);
  return config?.nextStage || null;
}

export function getPreviousStage(currentStage: ApprovalStage): ApprovalStage | null {
  const config = getStageConfig(currentStage);
  return config?.previousStage || null;
}

export function getStageProgress(stage: ApprovalStage): number {
  const config = getStageConfig(stage);
  return config ? (config.stageNumber / APPROVAL_STAGES.length) * 100 : 0;
}

export function canUserApprove(stage: ApprovalStage, userRole: string): boolean {
  const config = getStageConfig(stage);
  if (!config || !config.approvalRequired) return false;
  return config.approver.includes(userRole);
}

export function isStageComplete(stageData: ProjectApproval['stages'][ApprovalStage]): boolean {
  return stageData.status === 'completed' || stageData.status === 'approved';
}
