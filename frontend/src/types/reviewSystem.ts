// 📋 AUDIT PROJECT & TASK REVIEW SYSTEM TYPES
// Based on Audit Firm Principles & Professional Standards

import { UserRole } from './roles';

// ============================================
// 🔄 REVIEW WORKFLOW TYPES
// ============================================

export type ReviewLevel = 
  | 'self-review'           // Level 1: Preparer self-check
  | 'peer-review'           // Level 2: Same level colleague
  | 'supervisor-review'     // Level 3: Job Incharge
  | 'manager-review'        // Level 4: Manager oversight
  | 'partner-review';       // Level 5: Final authority

export type ReviewStatus =
  | 'draft'                           // Initial state
  | 'self-review-complete'            // Level 1 complete
  | 'pending-peer-review'             // Awaiting Level 2
  | 'peer-review-in-progress'         // Level 2 active
  | 'pending-supervisor-review'       // Awaiting Level 3
  | 'supervisor-review-in-progress'   // Level 3 active
  | 'pending-manager-review'          // Awaiting Level 4
  | 'manager-review-in-progress'      // Level 4 active
  | 'pending-partner-review'          // Awaiting Level 5
  | 'partner-review-in-progress'      // Level 5 active
  | 'returned-for-corrections'        // Sent back to preparer
  | 'approved'                        // Fully approved
  | 'rejected'                        // Fundamentally flawed
  | 'escalated';                      // Escalated to higher level

export type ReviewDecision =
  | 'approve-no-changes'              // Perfect, move forward
  | 'approve-with-minor-comments'     // Move forward with notes
  | 'approve-with-qualifications'     // Approved with reservations
  | 'return-for-corrections'          // Send back with specific feedback
  | 'escalate-concern'                // Flag for higher level attention
  | 'request-specialist'              // Need technical expert
  | 'hold-for-discussion'             // Team meeting needed
  | 'reject-fundamental-issues';      // Fundamental flaws, restart

// ============================================
// ⚖️ PRINCIPLE 1: INDEPENDENCE & OBJECTIVITY
// ============================================

export interface ReviewerIndependence {
  reviewerId: string;
  reviewerName: string;
  reviewerRole: UserRole;
  preparerId: string;
  preparerName: string;
  isIndependent: boolean;
  conflicts: ConflictOfInterest[];
  lastReviewDate?: Date;
  reviewCount: number;
  rotationStatus: 'current' | 'needs-rotation' | 'overdue';
}

export interface ConflictOfInterest {
  type: 'family-relation' | 'close-friend' | 'financial-interest' | 'recent-collaboration' | 'other';
  description: string;
  severity: 'low' | 'moderate' | 'high' | 'disqualifying';
  documentedDate: Date;
}

// ============================================
// 🎯 PRINCIPLE 2: QUALITY OVER SPEED
// ============================================

export type TaskComplexity = 'simple' | 'moderate' | 'complex' | 'critical';

export interface ReviewTimeRequirements {
  complexity: TaskComplexity;
  minimumReviewHours: number;
  recommendedReviewHours: number;
  maximumReviewHours: number;
  canSameDayApproval: boolean;
  requiresOvernightReview: boolean;
}

export const REVIEW_TIME_STANDARDS: Record<TaskComplexity, ReviewTimeRequirements> = {
  'simple': {
    complexity: 'simple',
    minimumReviewHours: 2,
    recommendedReviewHours: 4,
    maximumReviewHours: 8,
    canSameDayApproval: true,
    requiresOvernightReview: false,
  },
  'moderate': {
    complexity: 'moderate',
    minimumReviewHours: 8,
    recommendedReviewHours: 16,
    maximumReviewHours: 24,
    canSameDayApproval: false,
    requiresOvernightReview: true,
  },
  'complex': {
    complexity: 'complex',
    minimumReviewHours: 24,
    recommendedReviewHours: 48,
    maximumReviewHours: 96,
    canSameDayApproval: false,
    requiresOvernightReview: true,
  },
  'critical': {
    complexity: 'critical',
    minimumReviewHours: 72,
    recommendedReviewHours: 120,
    maximumReviewHours: 200,
    canSameDayApproval: false,
    requiresOvernightReview: true,
  },
};

// ============================================
// 📜 PRINCIPLE 3: DOCUMENTATION & AUDIT TRAIL
// ============================================

export interface ReviewComment {
  id: string;
  commentNumber: string;           // e.g., "R1.1", "R2.3"
  reviewLevel: ReviewLevel;
  reviewerName: string;
  reviewerId: string;
  timestamp: Date;
  referenceNumber: string;          // Link to specific section/area
  commentText: string;
  actionRequired: 'correction' | 'explanation' | 'clarification' | 'no-action';
  severity: 'critical' | 'major' | 'moderate' | 'minor';
  followUpDate?: Date;
  disposition: 'open' | 'addressed' | 'explained' | 'waived';
  preparerResponse?: string;
  preparerResponseDate?: Date;
}

export interface ReviewAuditTrail {
  taskId: string;
  projectId: string;
  auditArea: string;
  events: ReviewEvent[];
  createdDate: Date;
  lastModifiedDate: Date;
  completedDate?: Date;
}

export interface ReviewEvent {
  id: string;
  timestamp: Date;
  eventType: 'submitted' | 'reviewed' | 'approved' | 'returned' | 'escalated' | 'commented' | 'reassigned';
  performedBy: string;
  performedByRole: UserRole;
  fromStatus: ReviewStatus;
  toStatus: ReviewStatus;
  decision?: ReviewDecision;
  comments?: string;
  attachments?: string[];
}

// ============================================
// ✅ LEVEL 1: SELF-REVIEW CHECKLIST
// ============================================

export interface SelfReviewChecklist {
  taskId: string;
  preparerId: string;
  preparerName: string;
  completedDate?: Date;
  
  // COMPLETENESS CHECK
  completeness: {
    allSectionsComplete: boolean;
    allCalculationsVerified: boolean;
    allReferencesDocumented: boolean;
    allEvidenceAttached: boolean;
  };
  
  // ACCURACY CHECK
  accuracy: {
    numbersCrossFoot: boolean;
    formulasWorking: boolean;
    datesCorrect: boolean;
    terminologyConsistent: boolean;
  };
  
  // PRESENTATION CHECK
  presentation: {
    professionalFormatting: boolean;
    clearHeadings: boolean;
    grammarChecked: boolean;
    templateCompliant: boolean;
  };
  
  overallComplete: boolean;
  notes?: string;
}

// ============================================
// 👥 LEVEL 2: PEER REVIEW
// ============================================

export interface PeerReviewAssignment {
  taskId: string;
  preparerId: string;
  peerId: string;
  peerName: string;
  assignedDate: Date;
  dueDate: Date;
  assignmentMethod: 'auto-assigned' | 'manually-assigned' | 'volunteer';
  rotationNumber: number;
}

export interface PeerReviewChecklist {
  taskId: string;
  reviewerId: string;
  reviewerName: string;
  reviewDate: Date;
  
  // TECHNICAL ACCURACY (60% weight)
  technicalAccuracy: {
    calculationsVerified: number;           // 1-5 scale
    methodologyAppropriate: number;
    standardsCompliance: number;
    score: number;                          // Weighted score
  };
  
  // DOCUMENTATION QUALITY (30% weight)
  documentationQuality: {
    clearExplanations: number;
    properReferencing: number;
    professionalPresentation: number;
    score: number;
  };
  
  // RISK ASSESSMENT (10% weight)
  riskAssessment: {
    risksIdentified: number;
    appropriateTesting: number;
    materialityConsidered: number;
    score: number;
  };
  
  overallScore: number;                     // 1-5 composite score
  recommendation: ReviewDecision;
  comments: ReviewComment[];
}

// ============================================
// 👔 LEVEL 3: SUPERVISOR REVIEW
// ============================================

export interface SupervisorReviewChecklist {
  taskId: string;
  reviewerId: string;
  reviewerName: string;
  reviewDate: Date;
  
  overallAppropriateness: {
    scopeAdequate: boolean;
    testingSufficient: boolean;
    conclusionsSupported: boolean;
    notes: string;
  };
  
  professionalJudgment: {
    materialityApplied: boolean;
    samplingAppropriate: boolean;
    skepticismDemonstrated: boolean;
    notes: string;
  };
  
  clientImpact: {
    findingsCommunicated: boolean;
    recommendationsPractical: boolean;
    relationshipConsidered: boolean;
    notes: string;
  };
  
  comparedPriorYear: boolean;
  checkedMethodology: boolean;
  riskAssessed: boolean;
  materialityVerified: boolean;
  
  decision: ReviewDecision;
  comments: ReviewComment[];
}

// ============================================
// 📊 LEVEL 4: MANAGER REVIEW
// ============================================

export interface ManagerReviewChecklist {
  taskId: string;
  reviewerId: string;
  reviewerName: string;
  reviewDate: Date;
  
  projectAlignment: {
    alignsWithObjectives: boolean;
    consistentWithStrategy: boolean;
    budgetOnTrack: boolean;
    timelineOnTrack: boolean;
  };
  
  riskManagement: {
    significantRisksAddressed: boolean;
    controlWeaknessesDocumented: boolean;
    goingConcernConsidered: boolean;
  };
  
  clientRelationship: {
    findingsAppropriated: boolean;
    managementResponsesConsidered: boolean;
    communicationStrategySound: boolean;
  };
  
  teamDevelopment: {
    learningOpportunitiesIdentified: boolean;
    trainingNeedsRecognized: boolean;
    performanceFeedbackCollected: boolean;
  };
  
  approvalAuthority: {
    estimatedImpact: number;              // Dollar amount
    canApprove: boolean;                  // Based on $50k threshold
    requiresPartnerReview: boolean;
  };
  
  decision: ReviewDecision;
  comments: ReviewComment[];
}

// ============================================
// 🏢 LEVEL 5: PARTNER REVIEW
// ============================================

export type PartnerReviewTrigger =
  | 'material-item'                 // >5% of financial statements
  | 'high-risk'                     // Fraud, going concern
  | 'controversial-finding'         // Contentious issues
  | 'first-time-area'              // New audit area
  | 'client-specified'             // Client requirement
  | 'manager-escalation';          // Escalated by manager

export interface PartnerReviewChecklist {
  taskId: string;
  reviewerId: string;
  partnerName: string;
  reviewDate: Date;
  
  triggers: PartnerReviewTrigger[];
  
  professionalLiability: {
    standardsCompliant: boolean;
    legalImplicationsConsidered: boolean;
    insuranceCoverageAdequate: boolean;
    notes: string;
  };
  
  firmReputation: {
    reportWordingProfessional: boolean;
    clientRelationshipImpact: 'positive' | 'neutral' | 'concerning' | 'damaging';
    marketPerceptionConsidered: boolean;
    notes: string;
  };
  
  strategicImplications: {
    futureEngagementPotential: 'high' | 'medium' | 'low' | 'at-risk';
    crossSellingOpportunities: string[];
    longTermClientValue: number;        // Estimated
  };
  
  finalDecision: 'approve-unmodified' | 'approve-with-emphasis' | 'qualified-approval' | 'adverse-opinion' | 'disclaimer';
  decision: ReviewDecision;
  comments: ReviewComment[];
}

// ============================================
// ⏰ REVIEW TIMELINE RULES
// ============================================

export interface ReviewTimeline {
  reviewLevel: ReviewLevel;
  maximumHours: number;
  reminder50Percent: number;           // Hours until 50% reminder
  reminder75Percent: number;           // Hours until 75% reminder
  autoReassignHours: number;          // Hours until auto-reassignment
}

export const REVIEW_TIMELINES: Record<ReviewLevel, ReviewTimeline> = {
  'self-review': {
    reviewLevel: 'self-review',
    maximumHours: 8,
    reminder50Percent: 4,
    reminder75Percent: 6,
    autoReassignHours: 12,
  },
  'peer-review': {
    reviewLevel: 'peer-review',
    maximumHours: 24,
    reminder50Percent: 12,
    reminder75Percent: 18,
    autoReassignHours: 28,
  },
  'supervisor-review': {
    reviewLevel: 'supervisor-review',
    maximumHours: 48,
    reminder50Percent: 24,
    reminder75Percent: 36,
    autoReassignHours: 52,
  },
  'manager-review': {
    reviewLevel: 'manager-review',
    maximumHours: 72,
    reminder50Percent: 36,
    reminder75Percent: 54,
    autoReassignHours: 76,
  },
  'partner-review': {
    reviewLevel: 'partner-review',
    maximumHours: 96,
    reminder50Percent: 48,
    reminder75Percent: 72,
    autoReassignHours: 100,
  },
};

// ============================================
// 📊 QUALITY SCORING SYSTEM
// ============================================

export interface QualityScore {
  taskId: string;
  reviewerId: string;
  reviewDate: Date;
  
  // TECHNICAL ACCURACY (40%)
  technicalAccuracy: {
    rating: number;                      // 1-5 scale
    weight: 0.40;
    weightedScore: number;
    notes: string;
  };
  
  // DOCUMENTATION (30%)
  documentation: {
    rating: number;
    weight: 0.30;
    weightedScore: number;
    notes: string;
  };
  
  // PROFESSIONAL JUDGMENT (20%)
  professionalJudgment: {
    rating: number;
    weight: 0.20;
    weightedScore: number;
    notes: string;
  };
  
  // EFFICIENCY (10%)
  efficiency: {
    rating: number;
    weight: 0.10;
    weightedScore: number;
    notes: string;
  };
  
  overallScore: number;                  // 1-5 composite
  performanceCategory: 'exceptional' | 'excellent' | 'satisfactory' | 'needs-improvement' | 'unacceptable';
  bonusEligible: boolean;
  retrainingRequired: boolean;
}

export const QUALITY_SCORE_CATEGORIES = {
  exceptional: { min: 4.5, max: 5.0, bonusEligible: true, description: 'Exceptional (Bonus eligible)' },
  excellent: { min: 4.0, max: 4.49, bonusEligible: false, description: 'Excellent' },
  satisfactory: { min: 3.5, max: 3.99, bonusEligible: false, description: 'Satisfactory' },
  needsImprovement: { min: 3.0, max: 3.49, bonusEligible: false, description: 'Needs Improvement' },
  unacceptable: { min: 0, max: 2.99, bonusEligible: false, description: 'Unacceptable (Retraining required)' },
};

// ============================================
// 🔍 RISK-BASED REVIEW INTENSITY
// ============================================

export type RiskLevel = 'low' | 'moderate' | 'high' | 'critical';

export interface RiskBasedReviewIntensity {
  riskLevel: RiskLevel;
  colorZone: 'green' | 'yellow' | 'red' | 'black';
  samplePercentage: number;
  reviewDepth: 'high-level' | 'detailed' | 'intensive' | 'dual-review';
  minimumReviewLevels: number;
  partnerAttentionRequired: boolean;
  specialistRequired: boolean;
  dualReviewersRequired: boolean;
}

export const RISK_REVIEW_MATRIX: Record<RiskLevel, RiskBasedReviewIntensity> = {
  'low': {
    riskLevel: 'low',
    colorZone: 'green',
    samplePercentage: 10,
    reviewDepth: 'high-level',
    minimumReviewLevels: 1,
    partnerAttentionRequired: false,
    specialistRequired: false,
    dualReviewersRequired: false,
  },
  'moderate': {
    riskLevel: 'moderate',
    colorZone: 'yellow',
    samplePercentage: 30,
    reviewDepth: 'detailed',
    minimumReviewLevels: 2,
    partnerAttentionRequired: false,
    specialistRequired: false,
    dualReviewersRequired: false,
  },
  'high': {
    riskLevel: 'high',
    colorZone: 'red',
    samplePercentage: 100,
    reviewDepth: 'intensive',
    minimumReviewLevels: 3,
    partnerAttentionRequired: true,
    specialistRequired: false,
    dualReviewersRequired: false,
  },
  'critical': {
    riskLevel: 'critical',
    colorZone: 'black',
    samplePercentage: 200,              // Two independent reviewers
    reviewDepth: 'dual-review',
    minimumReviewLevels: 4,
    partnerAttentionRequired: true,
    specialistRequired: true,
    dualReviewersRequired: true,
  },
};

// ============================================
// 📋 AUDIT AREA SPECIFIC CHECKLISTS
// ============================================

export type AuditArea = 
  | 'cash-and-bank'
  | 'receivables'
  | 'inventory'
  | 'fixed-assets'
  | 'payables'
  | 'revenue'
  | 'expenses'
  | 'payroll'
  | 'equity'
  | 'debt';

export interface AuditAreaChecklist {
  auditArea: AuditArea;
  checklistItems: ChecklistItem[];
  redFlags: RedFlag[];
  mandatoryVerifications: string[];
  specialAttentionAreas: string[];
}

export interface ChecklistItem {
  id: string;
  description: string;
  category: 'mandatory' | 'recommended' | 'conditional';
  completed: boolean;
  completedBy?: string;
  completedDate?: Date;
  notes?: string;
  evidence?: string[];
}

export interface RedFlag {
  id: string;
  description: string;
  severity: 'critical' | 'high' | 'moderate' | 'low';
  detected: boolean;
  detectedDate?: Date;
  resolutionRequired: boolean;
  resolution?: string;
}

// ============================================
// ⚠️ REJECTION & CORRECTION RULES
// ============================================

export interface ReturnForCorrection {
  taskId: string;
  returnNumber: number;                   // 1st, 2nd, 3rd return
  returnCategory: 'minor' | 'moderate' | 'major' | 'critical';
  returnedBy: string;
  returnedByRole: UserRole;
  returnedDate: Date;
  returnedFrom: ReviewLevel;
  specificInstructions: string;
  issuesIdentified: CorrectionIssue[];
  expectedCompletionDate: Date;
  escalateIfNotResolved: boolean;
}

export interface CorrectionIssue {
  id: string;
  category: 'formatting' | 'calculation' | 'documentation' | 'methodology' | 'judgment' | 'standards-violation';
  severity: 'minor' | 'moderate' | 'major' | 'critical';
  description: string;
  locationReference: string;
  correctionRequired: string;
  resolved: boolean;
  resolvedDate?: Date;
  preparerResponse?: string;
}

export const MAXIMUM_RETURNS: Record<string, number> = {
  'minor': 1,
  'moderate': 2,
  'major': 3,
  'critical': 0,                         // No returns, escalate immediately
};

// ============================================
// 👥 REVIEWER COMPETENCY REQUIREMENTS
// ============================================

export interface ReviewerQualifications {
  reviewerId: string;
  reviewerName: string;
  role: UserRole;
  
  // Experience
  yearsOfExperience: number;
  auditExperience: number;
  specializations: AuditArea[];
  
  // Training
  firmReviewTrainingComplete: boolean;
  supervisoryTrainingComplete: boolean;
  managerCertificationComplete: boolean;
  technicalExpertiseAreas: string[];
  
  // Certifications
  certifications: string[];              // CPA, CA, ACCA, etc.
  
  // Qualifications by level
  qualifiedForPeerReview: boolean;
  qualifiedForSupervisorReview: boolean;
  qualifiedForManagerReview: boolean;
  qualifiedForPartnerReview: boolean;
  
  // Performance
  reviewsCompleted: number;
  averageQualityScore: number;
  errorDetectionRate: number;
  onTimeCompletionRate: number;
}

export const MINIMUM_QUALIFICATIONS: Record<ReviewLevel, { minYears: number; requiredTraining: string[]; mandatory: string[] }> = {
  'self-review': {
    minYears: 0,
    requiredTraining: ['Basic audit methodology'],
    mandatory: ['Completed task'],
  },
  'peer-review': {
    minYears: 1,
    requiredTraining: ['Firm review training'],
    mandatory: ['Same certification level'],
  },
  'supervisor-review': {
    minYears: 3,
    requiredTraining: ['Supervisory training', 'Technical expertise'],
    mandatory: ['Audit experience', 'Area expertise'],
  },
  'manager-review': {
    minYears: 5,
    requiredTraining: ['Manager certification', 'Client management'],
    mandatory: ['Management experience'],
  },
  'partner-review': {
    minYears: 8,
    requiredTraining: ['Partner admission'],
    mandatory: ['Final approval authority'],
  },
};

// ============================================
// 📊 PERFORMANCE MONITORING
// ============================================

export interface ReviewerPerformanceMetrics {
  reviewerId: string;
  reviewerName: string;
  role: UserRole;
  period: { startDate: Date; endDate: Date };
  
  // EFFECTIVENESS METRICS
  effectiveness: {
    errorDetectionRate: number;          // % (target: 85%)
    averageReviewTime: number;           // Hours
    standardReviewTime: number;          // Hours (benchmark)
    returnRate: number;                  // % (acceptable: <15%)
    qualityScoreAverage: number;         // 1-5 scale
  };
  
  // EFFICIENCY METRICS
  efficiency: {
    reviewsCompletedPerWeek: number;
    onTimeCompletionPercentage: number;
    bottlenecksIdentified: number;
    workloadBalance: 'underutilized' | 'optimal' | 'overloaded';
  };
  
  // DEVELOPMENT METRICS
  development: {
    trainingHoursCompleted: number;
    specializedSkillsDeveloped: string[];
    mentoringActivities: number;
    continuousImprovementInitiatives: string[];
  };
  
  overallPerformanceRating: 'exceptional' | 'excellent' | 'satisfactory' | 'needs-improvement' | 'unacceptable';
}

// ============================================
// 🚨 ESCALATION PROCEDURES
// ============================================

export type EscalationPriority = 'immediate' | 'urgent' | 'standard';

export interface EscalationTrigger {
  triggerType: 
    | 'fraud-suspected'
    | 'going-concern'
    | 'regulatory-violation'
    | 'client-relationship-risk'
    | 'material-misstatement'
    | 'control-weakness'
    | 'budget-overrun'
    | 'team-conflict'
    | 'methodology-question'
    | 'judgment-difference'
    | 'quality-concern'
    | 'timeline-delay';
  
  priority: EscalationPriority;
  responseTimeRequired: number;          // Hours
  escalateTo: UserRole[];
  notificationMethod: 'immediate-call' | 'urgent-email' | 'system-notification';
}

export const ESCALATION_RULES: Record<EscalationPriority, { responseHours: number; notifyRoles: UserRole[] }> = {
  'immediate': {
    responseHours: 1,
    notifyRoles: ['partner', 'manager'],
  },
  'urgent': {
    responseHours: 4,
    notifyRoles: ['manager', 'job-incharge'],
  },
  'standard': {
    responseHours: 24,
    notifyRoles: ['job-incharge'],
  },
};

export interface Escalation {
  id: string;
  taskId: string;
  projectId: string;
  escalatedBy: string;
  escalatedByRole: UserRole;
  escalatedTo: string;
  escalatedToRole: UserRole;
  escalationDate: Date;
  trigger: EscalationTrigger;
  description: string;
  urgency: EscalationPriority;
  status: 'open' | 'in-progress' | 'resolved' | 'forwarded';
  responseDeadline: Date;
  actualResponseDate?: Date;
  resolution?: string;
  resolvedBy?: string;
}

// ============================================
// 🎯 COMPLETE REVIEW TASK
// ============================================

export interface ReviewTask {
  // Basic Information
  id: string;
  taskNumber: string;
  taskName: string;
  projectId: string;
  projectName: string;
  auditArea: AuditArea;
  
  // Assignment
  preparerId: string;
  preparerName: string;
  preparedDate: Date;
  
  // Status
  currentStatus: ReviewStatus;
  currentReviewLevel: ReviewLevel;
  currentReviewerId?: string;
  currentReviewerName?: string;
  
  // Complexity & Risk
  complexity: TaskComplexity;
  riskLevel: RiskLevel;
  materialityAmount?: number;
  
  // Reviews
  selfReview?: SelfReviewChecklist;
  peerReview?: PeerReviewChecklist;
  supervisorReview?: SupervisorReviewChecklist;
  managerReview?: ManagerReviewChecklist;
  partnerReview?: PartnerReviewChecklist;
  
  // Tracking
  qualityScore?: QualityScore;
  reviewComments: ReviewComment[];
  auditTrail: ReviewEvent[];
  returns: ReturnForCorrection[];
  escalations: Escalation[];
  
  // Timeline
  createdDate: Date;
  targetCompletionDate: Date;
  actualCompletionDate?: Date;
  totalReviewTime: number;               // Hours
  
  // Attachments
  workpapers: string[];
  supportingDocuments: string[];
}
