// Role-Based Access Control (RBAC) Type Definitions

export type UserRole = 
  | 'team-member'      // EMP- prefix
  | 'manager'          // MGR- prefix
  | 'job-incharge'     // JIC- prefix
  | 'partner'          // PRT- prefix
  | 'client'           // CLI- prefix
  | 'internal-auditor' // INT- prefix
  | 'external-reviewer'// EXT- prefix
  | 'trainee'          // TRN- prefix
  | 'it-admin';        // ADM- prefix

export type EmployeeIdPrefix = 'EMP-' | 'MGR-' | 'JIC-' | 'PRT-' | 'CLI-' | 'INT-' | 'EXT-' | 'TRN-' | 'ADM-';

export interface EmployeeProfile {
  id: string;
  employeeId: string; // e.g., "EMP-2025-001", "MGR-2025-010"
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  team?: string;
  manager?: string;
  permissions: RolePermissions;
  avatar?: string;
  joinDate?: Date;
  lastLogin?: Date;
}

export interface RolePermissions {
  // View Permissions
  canViewOwnTasks: boolean;
  canViewTeamTasks: boolean;
  canViewAllProjects: boolean;
  canViewFinancials: boolean;
  canViewReports: boolean;
  canViewClientData: boolean;
  canViewFirmData: boolean;
  
  // Edit Permissions
  canEditOwnTasks: boolean;
  canEditTeamTasks: boolean;
  canEditProjects: boolean;
  canEditDocuments: boolean;
  canEditFinancials: boolean;
  
  // Action Permissions
  canApproveWork: boolean;
  canAssignTasks: boolean;
  canManageTeam: boolean;
  canManageClients: boolean;
  canGenerateReports: boolean;
  canExportData: boolean;
  canDeleteDocuments: boolean;
  
  // Special Permissions
  canAccessAdminPanel: boolean;
  canManageFirm: boolean;
  canReviewQuality: boolean;
  canPerformAudit: boolean;
  
  // Dashboard Access
  dashboardAccess: string[]; // Routes accessible to this role
}

// Team Member (EMP-) - Task-focused
export interface TeamMemberDashboardData {
  profile: EmployeeProfile;
  assignedTasks: AssignedTask[];
  recentActivity: ActivityItem[];
  timeEntries: TimeEntry[];
  documents: DocumentAccess[];
  notifications: Notification[];
  upcomingDeadlines: Deadline[];
}

export interface AssignedTask {
  id: string;
  title: string;
  description: string;
  project: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'not-started' | 'in-progress' | 'review' | 'completed';
  dueDate: Date;
  estimatedHours: number;
  actualHours?: number;
  assignedBy: string;
  instructions?: string;
}

export interface ActivityItem {
  id: string;
  type: 'task-assigned' | 'task-completed' | 'comment-added' | 'document-uploaded' | 'approval-received';
  title: string;
  description: string;
  timestamp: Date;
  icon?: string;
}

export interface TimeEntry {
  id: string;
  taskId: string;
  taskName: string;
  date: Date;
  hours: number;
  description: string;
  billable: boolean;
  approved: boolean;
}

export interface DocumentAccess {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedBy: string;
  uploadedAt: Date;
  accessLevel: 'view' | 'edit' | 'full';
  project?: string;
}

// Manager (MGR-) - Management-focused
export interface ManagerDashboardData {
  profile: EmployeeProfile;
  teamMembers: TeamMemberSummary[];
  projectOverview: ProjectOverview[];
  pendingApprovals: ApprovalRequest[];
  teamPerformance: TeamPerformanceMetrics;
  resourceAllocation: ResourceAllocation[];
  budgetTracking: BudgetSummary[];
}

export interface TeamMemberSummary {
  id: string;
  name: string;
  role: string;
  utilization: number;
  activeTasks: number;
  completedTasks: number;
  performance: number;
  availability: 'available' | 'busy' | 'on-leave';
}

export interface ProjectOverview {
  id: string;
  name: string;
  client: string;
  status: 'planning' | 'active' | 'review' | 'completed';
  progress: number;
  budget: number;
  spent: number;
  team: string[];
  dueDate: Date;
  riskLevel: 'low' | 'medium' | 'high';
}

export interface ApprovalRequest {
  id: string;
  type: 'timesheet' | 'expense' | 'document' | 'task' | 'leave';
  requestedBy: string;
  requestedAt: Date;
  description: string;
  amount?: number;
  priority: 'normal' | 'high';
}

export interface TeamPerformanceMetrics {
  averageUtilization: number;
  tasksCompleted: number;
  onTimeDelivery: number;
  qualityScore: number;
  clientSatisfaction: number;
}

export interface ResourceAllocation {
  project: string;
  allocatedHours: number;
  usedHours: number;
  remainingHours: number;
  teamMembers: number;
}

export interface BudgetSummary {
  project: string;
  budgeted: number;
  actual: number;
  variance: number;
  variancePercentage: number;
}

// Job Incharge (JIC-) - Project supervision
export interface JobInchargeDashboardData {
  profile: EmployeeProfile;
  supervisedProjects: SupervisedProject[];
  qualityMetrics: QualityMetricsSummary;
  budgetControl: BudgetControlSummary;
  teamWorkload: TeamWorkloadItem[];
  milestones: ProjectMilestone[];
  risks: ProjectRisk[];
}

export interface SupervisedProject {
  id: string;
  name: string;
  client: string;
  jobIncharge: string;
  status: 'on-track' | 'at-risk' | 'delayed' | 'completed';
  phase: string;
  completion: number;
  overallProgress: number;
  qualityScore: number;
  budget: number;
  budgetUtilized: number;
  budgetHealth: 'good' | 'warning' | 'critical';
  team: string[];
  teamSize: number;
  nextMilestone: string;
  deadline: Date;
  dueDate: Date;
}

export interface QualityMetrics {
  project: string;
  reviewScore: number;
  findingsCount: number;
  resolvedFindings: number;
  documentationQuality: number;
  complianceScore: number;
}

export interface QualityMetricsSummary {
  averageScore: number;
  reviewsCompleted: number;
  issuesIdentified: number;
  issuesResolved: number;
  complianceRate: number;
}

export interface BudgetControl {
  project: string;
  phase: string;
  budgeted: number;
  actual: number;
  forecast: number;
  variance: number;
  status: 'under' | 'on-track' | 'over';
}

export interface BudgetControlSummary {
  totalBudget: number;
  totalSpent: number;
  totalRemaining: number;
  utilizationRate: number;
}

export interface TeamWorkloadItem {
  member: string;
  currentLoad: number;
  capacity: number;
  projects: string[];
  status: 'underutilized' | 'optimal' | 'overloaded';
}

export interface ProjectMilestone {
  id: string;
  project: string;
  milestone: string;
  name: string;
  dueDate: Date;
  status: 'upcoming' | 'in-progress' | 'completed' | 'delayed' | 'on-track' | 'at-risk';
  progress: number;
  dependencies: string[];
}

export interface ProjectRisk {
  id: string;
  project: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  impact: string;
  status: 'open' | 'mitigating' | 'resolved';
  probability: 'unlikely' | 'possible' | 'likely';
  mitigation?: string;
  owner?: string;
  identifiedDate: Date;
}

// Client (CLI-) - Simple client view
export interface ClientDashboardData {
  profile: EmployeeProfile;
  myProjects: ClientProject[];
  documents: ClientDocument[];
  communications: Communication[];
  invoices: Invoice[];
  upcomingMeetings: Meeting[];
}

export interface ClientProject {
  id: string;
  name: string;
  type: string;
  status: 'initiated' | 'in-progress' | 'review' | 'completed';
  progress: number;
  startDate: Date;
  expectedCompletion: Date;
  partnerInCharge: string;
  managerContact: string;
}

export interface ClientDocument {
  id: string;
  name: string;
  category: 'report' | 'invoice' | 'correspondence' | 'deliverable';
  uploadedAt: Date;
  size: number;
  status: 'draft' | 'final';
}

export interface Communication {
  id: string;
  type: 'email' | 'meeting' | 'call' | 'message';
  subject: string;
  from: string;
  date: Date;
  summary: string;
}

export interface Invoice {
  id: string;
  number: string;
  amount: number;
  status: 'pending' | 'paid' | 'overdue';
  issueDate: Date;
  dueDate: Date;
  project: string;
}

export interface Meeting {
  id: string;
  title: string;
  date: Date;
  attendees: string[];
  location: string;
  agenda: string;
}

// Internal Auditor (INT-) - Compliance-focused
export interface InternalAuditorDashboardData {
  profile: EmployeeProfile;
  auditProjects: AuditProject[];
  findings: AuditFinding[];
  complianceChecks: ComplianceCheck[];
  auditTrails: AuditTrail[];
  riskAssessments: RiskAssessment[];
}

export interface AuditProject {
  id: string;
  name: string;
  auditType: 'internal' | 'quality' | 'compliance';
  status: 'planning' | 'fieldwork' | 'reporting' | 'completed' | 'in-progress';
  startDate: Date;
  completionDate?: Date;
  auditee: string;
  scope: string;
  findingsCount: number;
  priority?: 'low' | 'medium' | 'high' | 'critical';
  department?: string;
  leadAuditor?: string;
  progress?: number;
  findings?: number;
  dueDate?: Date;
}

export interface AuditFinding {
  id: string;
  project: string;
  category: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  recommendation: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed' | 'in-remediation';
  dueDate: Date;
  assignedTo: string;
  title?: string;
  auditProject?: string;
  area?: string;
  identifiedDate?: Date;
  remediation?: string;
}

export interface ComplianceCheck {
  id: string;
  area: string;
  requirement: string;
  status: 'compliant' | 'non-compliant' | 'partial' | 'pass' | 'fail';
  lastChecked: Date;
  nextCheck: Date;
  notes: string;
  regulation?: string;
  description?: string;
  issues?: string[];
}

export interface AuditTrail {
  id: string;
  action: string;
  user: string;
  timestamp: Date;
  details: string;
  ipAddress?: string;
  entity?: string;
  description?: string;
  changes?: string;
}

export interface RiskAssessment {
  id: string;
  area: string;
  riskDescription: string;
  inherentRisk: 'low' | 'medium' | 'high';
  controlEffectiveness: 'effective' | 'partial' | 'ineffective';
  residualRisk: 'low' | 'medium' | 'high';
  recommendation: string;
}

// External Reviewer (EXT-) - Quality review
export interface ExternalReviewerDashboardData {
  profile: EmployeeProfile;
  reviewAssignments: ReviewAssignment[];
  qualityReviews: QualityReview[];
  peerReviews: PeerReview[];
  recommendations: ReviewRecommendation[];
  industryBenchmarks: IndustryBenchmark[];
}

export interface ReviewAssignment {
  id: string;
  projectName: string;
  auditFirm: string;
  reviewType: 'peer-review' | 'quality-control' | 'compliance';
  status: 'assigned' | 'in-review' | 'completed';
  dueDate: Date;
  priority: 'normal' | 'high' | 'urgent';
}

export interface QualityReview {
  id: string;
  project: string;
  reviewDate: Date;
  overallRating: number;
  workpaperQuality: number;
  documentationCompleteness: number;
  complianceAdherence: number;
  deficienciesFound: number;
  status: 'in-progress' | 'completed';
}

export interface PeerReview {
  id: string;
  reviewee: string;
  reviewType: string;
  findings: string[];
  strengths: string[];
  improvements: string[];
  overallScore: number;
  reviewDate: Date;
}

export interface ReviewRecommendation {
  id: string;
  project: string;
  category: string;
  recommendation: string;
  priority: 'immediate' | 'high' | 'medium' | 'low';
  status: 'pending' | 'accepted' | 'implemented';
}

export interface IndustryBenchmark {
  metric: string;
  industryAverage: number;
  firmPerformance: number;
  variance: number;
  ranking: string;
}

// Shared types
export interface Notification {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
}

export interface Deadline {
  id: string;
  title: string;
  dueDate: Date;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  project?: string;
  hoursRemaining: number;
}

// Role detection utility types
export interface RoleDetectionResult {
  employeeId: string;
  detectedRole: UserRole;
  prefix: EmployeeIdPrefix;
  isValid: boolean;
  errorMessage?: string;
}

export interface RoleDashboardRoute {
  role: UserRole;
  path: string;
  component: string;
  icon: string;
  label: string;
}
