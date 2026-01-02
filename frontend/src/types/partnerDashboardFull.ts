// Complete Partner Dashboard Type Definitions

export interface FirmOverview {
  name: string;
  established: number;
  employees: number;
  offices: number;
  activeClients: number;
  activeProjects: number;
  ytdRevenue: number;
  profitMargin: number;
  realizationRate: number;
  collectionDays: number;
}

export interface UrgentAction {
  id: string;
  title: string;
  priority: 'critical' | 'high' | 'medium';
  type: 'risk' | 'approval' | 'team' | 'client';
  description: string;
  details?: string;
  actions: Array<{
    label: string;
    variant: 'primary' | 'secondary' | 'danger';
  }>;
}

export interface PendingProjectApproval {
  id: string;
  name: string;
  client: string;
  manager: string;
  managerApproved: boolean;
  qualityScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  budgetStatus: 'under' | 'on' | 'over';
  budgetVariance: number;
  clientSatisfaction: number;
  documents: string[];
  findings?: string[];
  needsAttention?: boolean;
  recommendation?: string;
}

export interface NewRequest {
  id: string;
  type: 'partner' | 'office' | 'purchase' | 'hire';
  title: string;
  details: string;
  amount?: number;
  requestedBy: string;
  date: string;
}

export interface FinancialMetric {
  name: string;
  actual: number;
  target: number;
  status: 'exceeding' | 'meeting' | 'below';
  trend: 'up' | 'down' | 'stable';
  variance: number;
  unit: 'currency' | 'percentage' | 'days' | 'number';
}

export interface ServiceLine {
  name: string;
  revenue: number;
  margin: number;
  percentage: number;
}

export interface TopClient {
  name: string;
  revenue: number;
  margin: number;
  satisfaction: number;
  riskLevel: 'low' | 'medium' | 'high';
}

export interface RegulatoryStatus {
  name: string;
  status: 'compliant' | 'pending' | 'non-compliant';
  expiry?: string;
  lastReview?: string;
}

export interface QualityMetricDetail {
  name: string;
  score: number;
  target: number;
  status: 'good' | 'warning' | 'critical';
  trend: 'improving' | 'declining' | 'steady';
}

export interface ComplianceIssue {
  id: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  actionRequired: string;
  assignedTo?: string;
  dueDate?: string;
}

export interface PartnerAlert {
  id: string;
  title: string;
  description: string;
  time: string;
  actionable: boolean;
  link?: string;
}

export interface PartnerMeeting {
  id: string;
  time: string;
  title: string;
  type: 'client' | 'internal' | 'partner' | 'board';
  participants: string[];
  location?: string;
  priority: 'high' | 'normal';
}

export interface OtherPartner {
  id: string;
  name: string;
  status: 'available' | 'in-meeting' | 'on-leave' | 'remote';
  statusUntil?: string;
}

export interface RevenueDataPoint {
  month: string;
  amount: number;
  target: number;
}

export interface TeamMember {
  id: string;
  name: string;
  utilization: number;
  status: 'optimal' | 'high' | 'critical' | 'low';
  team: string;
  projects: number;
}

export interface StrategicInitiative {
  id: string;
  title: string;
  quarter: string;
  year: number;
  budget: number;
  status: 'planning' | 'in-progress' | 'completed';
  progress: number;
}

export interface PartnerDashboardFull {
  firmOverview: FirmOverview;
  urgentActions: UrgentAction[];
  keyDates: Array<{
    date: string;
    event: string;
    priority: 'high' | 'normal';
  }>;
  approvals: {
    pendingProjects: PendingProjectApproval[];
    newRequests: NewRequest[];
  };
  financials: {
    metrics: FinancialMetric[];
    revenueData: RevenueDataPoint[];
    serviceLines: ServiceLine[];
    topClients: TopClient[];
    quarterlyForecast: {
      q3: number;
      q4: number;
      target: number;
      projected: number;
    };
  };
  compliance: {
    regulatoryStatus: RegulatoryStatus[];
    qualityMetrics: {
      overall: number;
      target: number;
      details: QualityMetricDetail[];
    };
    issues: ComplianceIssue[];
  };
  strategy: {
    growthObjectives: {
      revenueGrowth: number;
      targetRevenue: number;
      newServiceLines: string[];
      expansion: string;
      teamGrowth: number;
      technology: string;
    };
    competitivePositioning: {
      marketShare: number;
      differentiators: string[];
      threats: string[];
      opportunities: string[];
    };
    initiatives: StrategicInitiative[];
  };
  alerts: {
    critical: PartnerAlert[];
    important: PartnerAlert[];
    informational: PartnerAlert[];
  };
  meetings: {
    today: PartnerMeeting[];
    thisWeek: PartnerMeeting[];
  };
  otherPartners: OtherPartner[];
  teamUtilization: {
    optimal: number;
    high: number;
    critical: number;
    low: number;
    criticalTeams: string[];
    lowUtilizationTeams: string[];
    members: TeamMember[];
  };
  clientPortfolio: {
    green: number;
    yellow: number;
    red: number;
  };
  administration: {
    userManagement: {
      total: number;
      active: number;
      inactive: number;
      pendingApprovals: number;
      accessReviews: number;
    };
    subscription: {
      plan: string;
      users: { current: number; max: number };
      nextPayment: string;
      amount: number;
      utilization: number;
    };
    licenses: {
      pcaob: boolean;
      stateLicenses: boolean;
      insurance: { coverage: number; expiry: string };
      softwareLicenses: boolean;
    };
  };
}
