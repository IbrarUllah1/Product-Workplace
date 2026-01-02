/**
 * Partner Dashboard Type Definitions
 * Comprehensive types for Partner-level dashboard features
 */

export type RiskLevel = 'low' | 'medium' | 'high';
export type MeetingType = 'final' | 'planning' | 'discussion' | 'kickoff';
export type MeetingStatus = 'confirmed' | 'tentative' | 'completed' | 'cancelled';
export type IssueSeverity = 'high' | 'medium' | 'low';
export type ApprovalType = 'user' | 'vendor' | 'expense' | 'project';
export type ClientRelationshipHealth = 'excellent' | 'good' | 'concerning' | 'critical';

// ========== FINAL APPROVALS ==========

export interface PendingApproval {
  projectId: string;
  projectName: string;
  clientName: string;
  manager: string;
  jobIncharge: string;
  qualityScore: number;
  riskLevel: RiskLevel;
  budgetVariance: number; // Percentage: negative = under budget, positive = over budget
  clientSatisfaction: number; // Out of 5
  documents: ApprovalDocument[];
  readyForApproval: boolean;
  completedDate: Date;
  findings: string[];
  teamWorkStatus: 'completed' | 'pending' | 'in-review';
  managerApproved: boolean;
  jobInchargeApproved: boolean;
}

export interface ApprovalDocument {
  id: string;
  name: string;
  type: 'report' | 'workpaper' | 'letter' | 'evidence';
  url: string;
  uploadedBy: string;
  uploadedDate: Date;
}

export interface ApprovalAction {
  type: 'approve' | 'request-changes' | 'escalate';
  projectId: string;
  comments?: string;
  changesRequired?: string[];
  approvedBy: string;
  approvedDate: Date;
}

// ========== QUALITY METRICS ==========

export interface QualityMetrics {
  overallScore: number;
  industryAverage: number;
  byDepartment: DepartmentQuality[];
  metrics: QualityMetric[];
  trends: QualityTrend[];
  issues: QualityIssue[];
}

export interface DepartmentQuality {
  department: string;
  score: number;
  trend: 'improving' | 'declining' | 'steady';
  status: 'excellent' | 'good' | 'needs-improvement' | 'critical';
}

export interface QualityMetric {
  name: string;
  score: number;
  unit: 'percentage' | 'rating' | 'days' | 'count';
  trend: 'up' | 'down' | 'steady';
  trendValue: number;
  target?: number;
}

export interface QualityTrend {
  month: string;
  score: number;
  projects: number;
  issues: number;
}

export interface QualityIssue {
  id: string;
  description: string;
  severity: IssueSeverity;
  department: string;
  duration: string; // e.g., "3 months"
  affectedProjects: number;
  actionRequired: string;
  assignedTo?: string;
}

// ========== CLIENT MEETINGS ==========

export interface ClientMeeting {
  id: string;
  date: Date;
  time: string;
  client: string;
  clientId: string;
  type: MeetingType;
  title: string;
  description: string;
  attendees: MeetingAttendee[];
  documents: MeetingDocument[];
  status: MeetingStatus;
  location: string;
  duration: number; // Minutes
  agenda: string[];
  meetingLink?: string; // For virtual meetings
  notes?: string;
  actionItems?: ActionItem[];
}

export interface MeetingAttendee {
  name: string;
  role: string;
  email: string;
  required: boolean;
  confirmed: boolean;
}

export interface MeetingDocument {
  id: string;
  name: string;
  type: string;
  url: string;
  attachedBy: string;
}

export interface ActionItem {
  id: string;
  description: string;
  assignedTo: string;
  dueDate: Date;
  status: 'pending' | 'in-progress' | 'completed';
}

export interface ClientRelationship {
  clientId: string;
  clientName: string;
  health: ClientRelationshipHealth;
  relationshipYears: number;
  satisfactionScore: number;
  revenueYTD: number;
  profitability: number;
  issues: string[];
  strengths: string[];
  lastContact: Date;
  nextScheduledMeeting?: Date;
}

// ========== FIRM ANALYTICS ==========

export interface FirmAnalytics {
  financial: FinancialMetrics;
  operational: OperationalMetrics;
  teamMetrics: TeamMetrics;
  clientPortfolio: ClientPortfolio[];
  trends: AnalyticsTrend[];
}

export interface FinancialMetrics {
  revenueYTD: number;
  revenueTarget: number;
  profitMargin: number;
  industryProfitMargin: number;
  realizationRate: number;
  realizationTarget: number;
  collectionPeriod: number; // Days
  clientConcentrationRisk: number; // Percentage of largest client
  monthlyRevenue: MonthlyRevenue[];
}

export interface MonthlyRevenue {
  month: string;
  revenue: number;
  target: number;
  profitability: number;
}

export interface OperationalMetrics {
  teamUtilization: number;
  targetUtilization: number;
  projectOnTime: number;
  targetOnTime: number;
  qualityScore: number;
  targetQuality: number;
  clientRetention: number;
  employeeSatisfaction: number;
}

export interface TeamMetrics {
  totalMembers: number;
  utilizationByMember: MemberUtilization[];
  performanceRatings: PerformanceRating[];
  capacity: CapacityMetric;
}

export interface MemberUtilization {
  name: string;
  role: string;
  utilization: number;
  status: 'optimal' | 'underutilized' | 'overloaded';
  currentProjects: number;
  availableHours: number;
}

export interface PerformanceRating {
  name: string;
  role: string;
  rating: number;
  trend: 'improving' | 'declining' | 'steady';
}

export interface CapacityMetric {
  availableHours: number;
  allocatedHours: number;
  utilizationPercentage: number;
  forecastedDemand: number;
}

export interface ClientPortfolio {
  clientId: string;
  clientName: string;
  profitability: number;
  satisfaction: number;
  risk: RiskLevel;
  revenueContribution: number;
  serviceTypes: string[];
  relationshipManager: string;
}

export interface AnalyticsTrend {
  metric: string;
  period: string;
  value: number;
  change: number;
  changeType: 'increase' | 'decrease' | 'stable';
}

// ========== ADMINISTRATION ==========

export interface Administration {
  firmSettings: FirmSettings;
  userManagement: UserManagement;
  complianceStatus: ComplianceStatus;
  subscription: SubscriptionInfo;
  pendingApprovals: PendingAdminApproval[];
}

export interface FirmSettings {
  firmName: string;
  logo: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  taxId: string;
  licenseNumber: string;
  foundedYear: number;
  partners: string[];
}

export interface UserManagement {
  activeUsers: number;
  totalUsers: number;
  pendingApprovals: number;
  recentActivity: UserActivity[];
  roles: RoleDefinition[];
}

export interface UserActivity {
  userId: string;
  userName: string;
  action: string;
  timestamp: Date;
  ipAddress?: string;
}

export interface RoleDefinition {
  roleId: string;
  roleName: string;
  permissions: string[];
  userCount: number;
}

export interface ComplianceStatus {
  licenses: {
    valid: number;
    expiring: number;
    expiringDetails: LicenseInfo[];
  };
  insurance: {
    valid: boolean;
    provider: string;
    policyNumber: string;
    expiry: Date;
    coverage: number;
  };
  regulatory: {
    compliant: boolean;
    lastAudit: Date;
    nextAudit: Date;
    issues: ComplianceIssue[];
  };
  standards: {
    libraryVersion: string;
    lastUpdated: Date;
    applicableStandards: string[];
  };
}

export interface LicenseInfo {
  type: string;
  holder: string;
  number: string;
  expiryDate: Date;
  status: 'active' | 'expiring' | 'expired';
}

export interface ComplianceIssue {
  id: string;
  description: string;
  severity: IssueSeverity;
  deadline: Date;
  assignedTo: string;
  status: 'open' | 'in-progress' | 'resolved';
}

export interface SubscriptionInfo {
  plan: string;
  users: number;
  maxUsers: number;
  features: string[];
  nextBilling: Date;
  amount: number;
  paymentMethod: string;
  usage: UsageMetrics;
  invoiceHistory: Invoice[];
}

export interface UsageMetrics {
  storage: { used: number; limit: number };
  projects: { count: number; limit: number };
  apiCalls: { count: number; limit: number };
}

export interface Invoice {
  id: string;
  date: Date;
  amount: number;
  status: 'paid' | 'pending' | 'overdue';
  downloadUrl: string;
}

export interface PendingAdminApproval {
  id: string;
  type: ApprovalType;
  description: string;
  requestedBy: string;
  requestDate: Date;
  priority: 'high' | 'medium' | 'low';
  details: Record<string, any>;
}

// ========== MAIN DASHBOARD INTERFACE ==========

export interface PartnerDashboard {
  pendingApprovals: PendingApproval[];
  qualityMetrics: QualityMetrics;
  upcomingMeetings: ClientMeeting[];
  clientRelationships: ClientRelationship[];
  firmAnalytics: FirmAnalytics;
  administration: Administration;
  notifications: DashboardNotification[];
  quickStats: QuickStats;
}

export interface DashboardNotification {
  id: string;
  type: 'approval' | 'quality' | 'meeting' | 'compliance' | 'alert';
  title: string;
  message: string;
  severity: IssueSeverity;
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
}

export interface QuickStats {
  pendingApprovals: number;
  upcomingMeetings: number;
  qualityIssues: number;
  complianceAlerts: number;
  revenueProgress: number; // Percentage of target
  utilizationRate: number;
}

// ========== PARTNER ACTION TYPES ==========

export type PartnerAction = 
  | 'final-signoff'
  | 'review-quality'
  | 'team-overview'
  | 'financials'
  | 'compliance-check'
  | 'firm-analytics';

export interface PartnerActionMenu {
  action: PartnerAction;
  label: string;
  icon: string;
  badge?: number;
  submenu?: PartnerActionSubmenuItem[];
}

export interface PartnerActionSubmenuItem {
  label: string;
  count?: number;
  action: () => void;
  urgent?: boolean;
}
