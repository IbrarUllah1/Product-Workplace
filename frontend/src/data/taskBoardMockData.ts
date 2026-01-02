// Task Board Mock Data
export type TaskStatus = 'planned' | 'in-progress' | 'review' | 'completed';
export type RiskRating = 'high' | 'medium' | 'low';
export type AuditArea = 'cash' | 'receivables' | 'inventory' | 'payables' | 'fixed-assets' | 'revenue';

export interface AuditTask {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  assignee: {
    id: string;
    name: string;
    avatar?: string;
  };
  dueDate: string;
  auditArea: AuditArea;
  riskRating: RiskRating;
  sampleSize?: number;
  attachedDocuments: string[];
  comments: TaskComment[];
  createdDate: string;
  completedDate?: string;
  findings?: string;
}

export interface TaskComment {
  id: string;
  userId: string;
  userName: string;
  message: string;
  timestamp: string;
}

export interface Finding {
  id: string;
  title: string;
  description: string;
  riskRating: RiskRating;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  auditArea: AuditArea;
  assignedTo: string;
  dueDate: string;
  identifiedDate: string;
  resolvedDate?: string;
  evidenceDocuments: string[]; // Legacy: document names
  linkedDocuments: string[]; // Document IDs from documentMockData
  recommendation: string;
  managementResponse?: string;
}

// Mock Team Members
export const mockTeamMembers = [
  { id: '1', name: 'Sarah Johnson', role: 'Lead Auditor' },
  { id: '2', name: 'Michael Chen', role: 'Senior Auditor' },
  { id: '3', name: 'Emily Rodriguez', role: 'Staff Auditor' },
  { id: '4', name: 'David Kim', role: 'Senior Auditor' },
  { id: '5', name: 'Lisa Thompson', role: 'Staff Auditor' },
];

// Mock Audit Tasks
export const mockAuditTasks: AuditTask[] = [
  // CASH - 8 tasks
  {
    id: 'task-1',
    title: 'Verify bank reconciliations',
    description: 'Review and verify all bank reconciliations for the period ending Dec 31, 2025',
    status: 'completed',
    assignee: { id: '1', name: 'Sarah Johnson' },
    dueDate: 'Dec 15, 2025',
    auditArea: 'cash',
    riskRating: 'high',
    sampleSize: 12,
    attachedDocuments: ['Bank_Statement_Dec.pdf', 'Reconciliation_Summary.xlsx'],
    comments: [
      { id: 'c1', userId: '1', userName: 'Sarah Johnson', message: 'All reconciliations verified. No discrepancies found.', timestamp: '2 days ago' }
    ],
    createdDate: 'Dec 1, 2025',
    completedDate: 'Dec 15, 2025',
    findings: 'No issues identified'
  },
  {
    id: 'task-2',
    title: 'Test cash receipt controls',
    description: 'Sample test cash receipt controls and verify proper segregation of duties',
    status: 'review',
    assignee: { id: '2', name: 'Michael Chen' },
    dueDate: 'Dec 20, 2025',
    auditArea: 'cash',
    riskRating: 'medium',
    sampleSize: 25,
    attachedDocuments: ['Cash_Receipt_Log.xlsx'],
    comments: [
      { id: 'c2', userId: '2', userName: 'Michael Chen', message: 'Testing complete. Minor control weakness identified.', timestamp: '1 hour ago' }
    ],
    createdDate: 'Dec 3, 2025'
  },
  {
    id: 'task-3',
    title: 'Confirm petty cash balances',
    description: 'Physically count and confirm petty cash balances at all locations',
    status: 'in-progress',
    assignee: { id: '3', name: 'Emily Rodriguez' },
    dueDate: 'Dec 19, 2025',
    auditArea: 'cash',
    riskRating: 'low',
    sampleSize: 5,
    attachedDocuments: ['Petty_Cash_Policy.pdf'],
    comments: [],
    createdDate: 'Dec 10, 2025'
  },
  {
    id: 'task-4',
    title: 'Review cash disbursement approvals',
    description: 'Verify proper authorization for cash disbursements over $10,000',
    status: 'planned',
    assignee: { id: '4', name: 'David Kim' },
    dueDate: 'Dec 22, 2025',
    auditArea: 'cash',
    riskRating: 'high',
    sampleSize: 15,
    attachedDocuments: [],
    comments: [],
    createdDate: 'Dec 12, 2025'
  },

  // RECEIVABLES - 7 tasks
  {
    id: 'task-5',
    title: 'Send accounts receivable confirmations',
    description: 'Prepare and send positive confirmations to top 20 customers',
    status: 'completed',
    assignee: { id: '1', name: 'Sarah Johnson' },
    dueDate: 'Dec 10, 2025',
    auditArea: 'receivables',
    riskRating: 'high',
    sampleSize: 20,
    attachedDocuments: ['AR_Confirmation_List.xlsx', 'Confirmation_Template.pdf'],
    comments: [
      { id: 'c3', userId: '1', userName: 'Sarah Johnson', message: 'All confirmations sent. Received 18 responses.', timestamp: '1 week ago' }
    ],
    createdDate: 'Nov 25, 2025',
    completedDate: 'Dec 10, 2025'
  },
  {
    id: 'task-6',
    title: 'Analyze aging report',
    description: 'Review AR aging report and evaluate allowance for doubtful accounts',
    status: 'in-progress',
    assignee: { id: '2', name: 'Michael Chen' },
    dueDate: 'Dec 20, 2025',
    auditArea: 'receivables',
    riskRating: 'medium',
    sampleSize: 50,
    attachedDocuments: ['AR_Aging_Report.xlsx'],
    comments: [
      { id: 'c4', userId: '2', userName: 'Michael Chen', message: 'Several accounts over 90 days. Need to discuss with management.', timestamp: '3 hours ago' }
    ],
    createdDate: 'Dec 8, 2025'
  },
  {
    id: 'task-7',
    title: 'Test credit approval process',
    description: 'Verify credit limits are properly approved and documented',
    status: 'planned',
    assignee: { id: '3', name: 'Emily Rodriguez' },
    dueDate: 'Dec 21, 2025',
    auditArea: 'receivables',
    riskRating: 'medium',
    sampleSize: 30,
    attachedDocuments: [],
    comments: [],
    createdDate: 'Dec 12, 2025'
  },
  {
    id: 'task-8',
    title: 'Review revenue recognition policies',
    description: 'Ensure revenue recognition policies comply with accounting standards',
    status: 'planned',
    assignee: { id: '1', name: 'Sarah Johnson' },
    dueDate: 'Dec 23, 2025',
    auditArea: 'receivables',
    riskRating: 'high',
    attachedDocuments: ['Revenue_Policy_2025.pdf'],
    comments: [],
    createdDate: 'Dec 13, 2025'
  },

  // INVENTORY - 8 tasks
  {
    id: 'task-9',
    title: 'Observe physical inventory count',
    description: 'Attend physical inventory count and perform test counts',
    status: 'completed',
    assignee: { id: '4', name: 'David Kim' },
    dueDate: 'Dec 12, 2025',
    auditArea: 'inventory',
    riskRating: 'high',
    sampleSize: 100,
    attachedDocuments: ['Inventory_Count_Instructions.pdf', 'Test_Counts.xlsx'],
    comments: [
      { id: 'c5', userId: '4', userName: 'David Kim', message: 'Count observation complete. Minor variances noted.', timestamp: '5 days ago' }
    ],
    createdDate: 'Nov 28, 2025',
    completedDate: 'Dec 12, 2025'
  },
  {
    id: 'task-10',
    title: 'Test inventory valuation',
    description: 'Verify inventory is valued at lower of cost or market',
    status: 'in-progress',
    assignee: { id: '5', name: 'Lisa Thompson' },
    dueDate: 'Dec 20, 2025',
    auditArea: 'inventory',
    riskRating: 'high',
    sampleSize: 50,
    attachedDocuments: ['Inventory_Valuation_Report.xlsx'],
    comments: [],
    createdDate: 'Dec 13, 2025'
  },
  {
    id: 'task-11',
    title: 'Review obsolete inventory',
    description: 'Identify and evaluate obsolete or slow-moving inventory',
    status: 'planned',
    assignee: { id: '2', name: 'Michael Chen' },
    dueDate: 'Dec 22, 2025',
    auditArea: 'inventory',
    riskRating: 'medium',
    sampleSize: 25,
    attachedDocuments: [],
    comments: [],
    createdDate: 'Dec 14, 2025'
  },
  {
    id: 'task-12',
    title: 'Test inventory receiving procedures',
    description: 'Verify proper controls over inventory receiving and recording',
    status: 'planned',
    assignee: { id: '3', name: 'Emily Rodriguez' },
    dueDate: 'Dec 24, 2025',
    auditArea: 'inventory',
    riskRating: 'medium',
    attachedDocuments: [],
    comments: [],
    createdDate: 'Dec 15, 2025'
  },

  // PAYABLES - 6 tasks
  {
    id: 'task-13',
    title: 'Verify accounts payable completeness',
    description: 'Test for unrecorded liabilities by reviewing subsequent disbursements',
    status: 'completed',
    assignee: { id: '1', name: 'Sarah Johnson' },
    dueDate: 'Dec 16, 2025',
    auditArea: 'payables',
    riskRating: 'high',
    sampleSize: 40,
    attachedDocuments: ['AP_Listing_Dec31.xlsx', 'Jan_Disbursements.xlsx'],
    comments: [
      { id: 'c6', userId: '1', userName: 'Sarah Johnson', message: 'Testing complete. All liabilities properly recorded.', timestamp: '3 days ago' }
    ],
    createdDate: 'Dec 5, 2025',
    completedDate: 'Dec 16, 2025'
  },
  {
    id: 'task-14',
    title: 'Test purchase order approvals',
    description: 'Verify purchase orders are properly authorized per policy',
    status: 'review',
    assignee: { id: '4', name: 'David Kim' },
    dueDate: 'Dec 19, 2025',
    auditArea: 'payables',
    riskRating: 'medium',
    sampleSize: 35,
    attachedDocuments: ['PO_Sample.xlsx'],
    comments: [
      { id: 'c7', userId: '4', userName: 'David Kim', message: 'Found 2 POs without proper approval. Need follow-up.', timestamp: '2 hours ago' }
    ],
    createdDate: 'Dec 9, 2025'
  },
  {
    id: 'task-15',
    title: 'Reconcile vendor statements',
    description: 'Reconcile key vendor statements to accounts payable subsidiary ledger',
    status: 'in-progress',
    assignee: { id: '2', name: 'Michael Chen' },
    dueDate: 'Dec 21, 2025',
    auditArea: 'payables',
    riskRating: 'medium',
    sampleSize: 15,
    attachedDocuments: ['Vendor_Statements.pdf'],
    comments: [],
    createdDate: 'Dec 11, 2025'
  },
  {
    id: 'task-16',
    title: 'Review accrued expenses',
    description: 'Verify accrued expenses are reasonable and properly calculated',
    status: 'planned',
    assignee: { id: '5', name: 'Lisa Thompson' },
    dueDate: 'Dec 23, 2025',
    auditArea: 'payables',
    riskRating: 'low',
    attachedDocuments: [],
    comments: [],
    createdDate: 'Dec 12, 2025'
  },

  // FIXED ASSETS - 3 tasks
  {
    id: 'task-17',
    title: 'Verify fixed asset additions',
    description: 'Test additions to fixed assets for proper authorization and capitalization',
    status: 'in-progress',
    assignee: { id: '3', name: 'Emily Rodriguez' },
    dueDate: 'Dec 22, 2025',
    auditArea: 'fixed-assets',
    riskRating: 'medium',
    sampleSize: 20,
    attachedDocuments: ['Fixed_Asset_Register.xlsx'],
    comments: [],
    createdDate: 'Dec 14, 2025'
  },
  {
    id: 'task-18',
    title: 'Test depreciation calculations',
    description: 'Recalculate depreciation for sample of assets',
    status: 'planned',
    assignee: { id: '2', name: 'Michael Chen' },
    dueDate: 'Dec 25, 2025',
    auditArea: 'fixed-assets',
    riskRating: 'low',
    sampleSize: 30,
    attachedDocuments: [],
    comments: [],
    createdDate: 'Dec 16, 2025'
  }
];

// Mock Findings
export const mockFindings: Finding[] = [
  {
    id: 'finding-1',
    title: 'Inadequate segregation of duties in cash receipts',
    description: 'The same employee records cash receipts and performs bank reconciliations, creating a risk of misappropriation.',
    riskRating: 'high',
    status: 'open',
    auditArea: 'cash',
    assignedTo: 'Sarah Johnson',
    dueDate: 'Jan 15, 2026',
    identifiedDate: 'Dec 12, 2025',
    evidenceDocuments: ['Cash_Receipt_Process_Documentation.pdf'],
    linkedDocuments: ['doc-1', 'doc-3'], // Links to AR Aging Report and Controls Matrix
    recommendation: 'Implement segregation of duties by assigning bank reconciliation to a different employee. Consider rotating duties quarterly.',
    managementResponse: 'Management agrees. Will reassign responsibilities by Jan 10, 2026.'
  },
  {
    id: 'finding-2',
    title: 'Allowance for doubtful accounts may be understated',
    description: 'Analysis of historical collection rates suggests the current allowance may not adequately cover potential losses.',
    riskRating: 'medium',
    status: 'in-progress',
    auditArea: 'receivables',
    assignedTo: 'Michael Chen',
    dueDate: 'Dec 28, 2025',
    identifiedDate: 'Dec 14, 2025',
    evidenceDocuments: ['AR_Analysis.xlsx', 'Historical_Write-offs.xlsx'],
    linkedDocuments: ['doc-1', 'doc-2'], // Links to AR Aging and Revenue Analysis
    recommendation: 'Increase allowance by approximately $75,000 based on 3-year collection history analysis.',
    managementResponse: 'Under review. Will provide updated calculation by Dec 22.'
  },
  {
    id: 'finding-3',
    title: 'Inventory count variances exceed materiality',
    description: 'Physical inventory count revealed variances totaling $42,000, exceeding the $25,000 materiality threshold.',
    riskRating: 'high',
    status: 'in-progress',
    auditArea: 'inventory',
    assignedTo: 'David Kim',
    dueDate: 'Dec 20, 2025',
    identifiedDate: 'Dec 12, 2025',
    evidenceDocuments: ['Inventory_Variance_Report.xlsx', 'Count_Sheets.pdf'],
    linkedDocuments: ['doc-4', 'doc-7'], // Links to Inventory Count Results and supporting docs
    recommendation: 'Investigate root cause of variances. Consider implementing cycle counting program and improving inventory tracking controls.',
    managementResponse: 'Investigation ongoing. Preliminary findings indicate system calculation error.'
  },
  {
    id: 'finding-4',
    title: 'Missing purchase order approvals',
    description: 'Two purchase orders totaling $85,000 were issued without proper managerial approval.',
    riskRating: 'medium',
    status: 'open',
    auditArea: 'payables',
    assignedTo: 'David Kim',
    dueDate: 'Jan 5, 2026',
    identifiedDate: 'Dec 17, 2025',
    evidenceDocuments: ['PO_Exception_Report.xlsx'],
    linkedDocuments: ['doc-3'], // Links to Controls Matrix
    recommendation: 'Enforce purchase order approval policy. Consider implementing automated approval workflow in ERP system.',
    managementResponse: 'Verbal approvals were obtained but not documented. Will improve process.'
  },
  {
    id: 'finding-5',
    title: 'Obsolete inventory not adequately reserved',
    description: 'Identified $120,000 of inventory with no movement in 18+ months without adequate reserve.',
    riskRating: 'medium',
    status: 'open',
    auditArea: 'inventory',
    assignedTo: 'Michael Chen',
    dueDate: 'Dec 30, 2025',
    identifiedDate: 'Dec 16, 2025',
    evidenceDocuments: ['Slow_Moving_Inventory_Report.xlsx'],
    linkedDocuments: [],
    recommendation: 'Establish reserve of approximately $90,000 (75% of identified obsolete inventory value).',
    managementResponse: 'Pending review.'
  },
  {
    id: 'finding-6',
    title: 'Bank reconciliations not timely prepared',
    description: 'November bank reconciliations were not completed until December 15, violating the 10-day policy.',
    riskRating: 'low',
    status: 'resolved',
    auditArea: 'cash',
    assignedTo: 'Sarah Johnson',
    dueDate: 'Dec 20, 2025',
    identifiedDate: 'Dec 13, 2025',
    resolvedDate: 'Dec 18, 2025',
    evidenceDocuments: ['Bank_Rec_Completion_Log.xlsx'],
    linkedDocuments: [],
    recommendation: 'Adhere to 10-day completion policy. Consider automating reconciliation process.',
    managementResponse: 'Process improved. December reconciliations completed on time.'
  },
  {
    id: 'finding-7',
    title: 'Customer credit limits not consistently enforced',
    description: 'Five customers exceeded credit limits without documented approval.',
    riskRating: 'low',
    status: 'in-progress',
    auditArea: 'receivables',
    assignedTo: 'Emily Rodriguez',
    dueDate: 'Jan 10, 2026',
    identifiedDate: 'Dec 15, 2025',
    evidenceDocuments: ['Credit_Limit_Exception_Report.xlsx'],
    linkedDocuments: [],
    recommendation: 'Implement system controls to prevent shipments when credit limits are exceeded without override approval.',
    managementResponse: 'Working with IT to implement system controls.'
  },
  {
    id: 'finding-8',
    title: 'Capitalization policy not consistently applied',
    description: 'Two asset purchases under the $5,000 capitalization threshold were capitalized.',
    riskRating: 'low',
    status: 'closed',
    auditArea: 'fixed-assets',
    assignedTo: 'Emily Rodriguez',
    linkedDocuments: [],
    dueDate: 'Dec 18, 2025',
    identifiedDate: 'Dec 14, 2025',
    resolvedDate: 'Dec 17, 2025',
    evidenceDocuments: ['Asset_Purchase_Documentation.pdf'],
    recommendation: 'Retrain accounting staff on capitalization policy. Consider adding review step for asset purchases.',
    managementResponse: 'Items expensed. Staff training completed.'
  }
];

// Audit Area Labels
export const auditAreaLabels: Record<AuditArea, string> = {
  'cash': 'Cash & Cash Equivalents',
  'receivables': 'Accounts Receivable',
  'inventory': 'Inventory',
  'payables': 'Accounts Payable',
  'fixed-assets': 'Fixed Assets',
  'revenue': 'Revenue'
};

// Status Labels
export const statusLabels: Record<TaskStatus, string> = {
  'planned': 'Planned',
  'in-progress': 'In Progress',
  'review': 'Review',
  'completed': 'Completed'
};

// Risk Rating Labels
export const riskRatingLabels: Record<RiskRating, string> = {
  'high': 'High',
  'medium': 'Medium',
  'low': 'Low'
};
