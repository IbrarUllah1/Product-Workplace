// Time Tracking Types and Mock Data

export interface TimeEntry {
  id: string;
  userId: string;
  userName: string;
  projectId: string;
  projectName: string;
  taskId?: string;
  taskName?: string;
  description: string;
  startTime: string;
  endTime?: string;
  duration: number; // in minutes
  isBillable: boolean;
  billableRate?: number; // hourly rate in USD
  category: 'planning' | 'fieldwork' | 'testing' | 'review' | 'reporting' | 'admin';
  date: string;
  isApproved?: boolean;
  approvedBy?: string;
  invoiceId?: string;
}

export interface BillingRate {
  userId: string;
  userName: string;
  role: string;
  standardRate: number;
  overtimeRate: number;
  currency: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientId: string;
  clientName: string;
  projectId: string;
  projectName: string;
  timeEntries: string[]; // TimeEntry IDs
  totalHours: number;
  totalAmount: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  issueDate: string;
  dueDate: string;
  paidDate?: string;
}

export interface TimerState {
  isRunning: boolean;
  startTime?: string;
  projectId?: string;
  taskId?: string;
  description?: string;
  category?: string;
  pausedDuration?: number; // accumulated pause time in minutes
}

// Mock Billing Rates
export const mockBillingRates: BillingRate[] = [
  {
    userId: '1',
    userName: 'Sarah Johnson',
    role: 'Senior Auditor',
    standardRate: 150,
    overtimeRate: 225,
    currency: 'USD'
  },
  {
    userId: '2',
    userName: 'Michael Chen',
    role: 'Audit Manager',
    standardRate: 200,
    overtimeRate: 300,
    currency: 'USD'
  },
  {
    userId: '3',
    userName: 'Emily Rodriguez',
    role: 'Staff Auditor',
    standardRate: 100,
    overtimeRate: 150,
    currency: 'USD'
  },
  {
    userId: '4',
    userName: 'David Kim',
    role: 'Staff Auditor',
    standardRate: 100,
    overtimeRate: 150,
    currency: 'USD'
  }
];

// Mock Time Entries
export const mockTimeEntries: TimeEntry[] = [
  {
    id: 'time-1',
    userId: '1',
    userName: 'Sarah Johnson',
    projectId: 'proj-1',
    projectName: 'TechCorp Annual Audit 2025',
    taskId: 'task-1',
    taskName: 'Cash Reconciliation',
    description: 'Completed bank reconciliation for main operating account',
    startTime: '2025-12-19T09:00:00',
    endTime: '2025-12-19T11:30:00',
    duration: 150,
    isBillable: true,
    billableRate: 150,
    category: 'fieldwork',
    date: '2025-12-19',
    isApproved: true,
    approvedBy: 'Michael Chen'
  },
  {
    id: 'time-2',
    userId: '1',
    userName: 'Sarah Johnson',
    projectId: 'proj-1',
    projectName: 'TechCorp Annual Audit 2025',
    taskId: 'task-8',
    taskName: 'Revenue Recognition Testing',
    description: 'Reviewed contract terms and tested revenue recognition compliance',
    startTime: '2025-12-19T13:00:00',
    endTime: '2025-12-19T16:45:00',
    duration: 225,
    isBillable: true,
    billableRate: 150,
    category: 'testing',
    date: '2025-12-19',
    isApproved: true,
    approvedBy: 'Michael Chen'
  },
  {
    id: 'time-3',
    userId: '2',
    userName: 'Michael Chen',
    projectId: 'proj-1',
    projectName: 'TechCorp Annual Audit 2025',
    description: 'Team meeting and progress review',
    startTime: '2025-12-19T10:00:00',
    endTime: '2025-12-19T11:00:00',
    duration: 60,
    isBillable: true,
    billableRate: 200,
    category: 'admin',
    date: '2025-12-19',
    isApproved: true,
    approvedBy: 'Michael Chen'
  },
  {
    id: 'time-4',
    userId: '3',
    userName: 'Emily Rodriguez',
    projectId: 'proj-1',
    projectName: 'TechCorp Annual Audit 2025',
    taskId: 'task-10',
    taskName: 'Inventory Testing',
    description: 'Performed inventory count observation and variance analysis',
    startTime: '2025-12-19T08:30:00',
    endTime: '2025-12-19T12:00:00',
    duration: 210,
    isBillable: true,
    billableRate: 100,
    category: 'fieldwork',
    date: '2025-12-19',
    isApproved: false
  },
  {
    id: 'time-5',
    userId: '4',
    userName: 'David Kim',
    projectId: 'proj-1',
    projectName: 'TechCorp Annual Audit 2025',
    taskId: 'task-11',
    taskName: 'Fixed Assets Review',
    description: 'Reviewed fixed asset register and depreciation calculations',
    startTime: '2025-12-19T09:00:00',
    endTime: '2025-12-19T12:30:00',
    duration: 210,
    isBillable: true,
    billableRate: 100,
    category: 'testing',
    date: '2025-12-19',
    isApproved: false
  },
  {
    id: 'time-6',
    userId: '3',
    userName: 'Emily Rodriguez',
    projectId: 'proj-1',
    projectName: 'TechCorp Annual Audit 2025',
    taskId: 'task-12',
    taskName: 'AP Testing',
    description: 'Tested accounts payable aging and confirmations',
    startTime: '2025-12-19T13:30:00',
    endTime: '2025-12-19T16:00:00',
    duration: 150,
    isBillable: true,
    billableRate: 100,
    category: 'testing',
    date: '2025-12-19',
    isApproved: false
  },
  {
    id: 'time-7',
    userId: '1',
    userName: 'Sarah Johnson',
    projectId: 'proj-1',
    projectName: 'TechCorp Annual Audit 2025',
    description: 'Preparation of audit findings summary',
    startTime: '2025-12-18T14:00:00',
    endTime: '2025-12-18T17:30:00',
    duration: 210,
    isBillable: true,
    billableRate: 150,
    category: 'reporting',
    date: '2025-12-18',
    isApproved: true,
    approvedBy: 'Michael Chen'
  },
  {
    id: 'time-8',
    userId: '2',
    userName: 'Michael Chen',
    projectId: 'proj-1',
    projectName: 'TechCorp Annual Audit 2025',
    description: 'Review of fieldwork documentation and findings',
    startTime: '2025-12-18T10:00:00',
    endTime: '2025-12-18T14:00:00',
    duration: 240,
    isBillable: true,
    billableRate: 200,
    category: 'review',
    date: '2025-12-18',
    isApproved: true,
    approvedBy: 'Michael Chen'
  },
  {
    id: 'time-9',
    userId: '4',
    userName: 'David Kim',
    projectId: 'proj-1',
    projectName: 'TechCorp Annual Audit 2025',
    description: 'Internal training on new audit standards',
    startTime: '2025-12-18T09:00:00',
    endTime: '2025-12-18T10:30:00',
    duration: 90,
    isBillable: false,
    category: 'admin',
    date: '2025-12-18',
    isApproved: true,
    approvedBy: 'Michael Chen'
  },
  {
    id: 'time-10',
    userId: '3',
    userName: 'Emily Rodriguez',
    projectId: 'proj-1',
    projectName: 'TechCorp Annual Audit 2025',
    taskId: 'task-7',
    taskName: 'AR Confirmations',
    description: 'Sent and tracked accounts receivable confirmations',
    startTime: '2025-12-17T09:00:00',
    endTime: '2025-12-17T11:00:00',
    duration: 120,
    isBillable: true,
    billableRate: 100,
    category: 'fieldwork',
    date: '2025-12-17',
    isApproved: true,
    approvedBy: 'Michael Chen'
  },
  {
    id: 'time-11',
    userId: '1',
    userName: 'Sarah Johnson',
    projectId: 'proj-1',
    projectName: 'TechCorp Annual Audit 2025',
    description: 'Audit planning and risk assessment',
    startTime: '2025-12-16T08:00:00',
    endTime: '2025-12-16T12:00:00',
    duration: 240,
    isBillable: true,
    billableRate: 150,
    category: 'planning',
    date: '2025-12-16',
    isApproved: true,
    approvedBy: 'Michael Chen'
  },
  {
    id: 'time-12',
    userId: '2',
    userName: 'Michael Chen',
    projectId: 'proj-1',
    projectName: 'TechCorp Annual Audit 2025',
    description: 'Client kickoff meeting and scope discussion',
    startTime: '2025-12-16T14:00:00',
    endTime: '2025-12-16T16:00:00',
    duration: 120,
    isBillable: true,
    billableRate: 200,
    category: 'planning',
    date: '2025-12-16',
    isApproved: true,
    approvedBy: 'Michael Chen'
  }
];

// Mock Invoices
export const mockInvoices: Invoice[] = [
  {
    id: 'inv-1',
    invoiceNumber: 'INV-2025-001',
    clientId: 'client-1',
    clientName: 'TechCorp Inc.',
    projectId: 'proj-1',
    projectName: 'TechCorp Annual Audit 2025',
    timeEntries: ['time-7', 'time-8', 'time-10', 'time-11', 'time-12'],
    totalHours: 16.5,
    totalAmount: 2850,
    status: 'paid',
    issueDate: '2025-12-10',
    dueDate: '2025-12-24',
    paidDate: '2025-12-15'
  },
  {
    id: 'inv-2',
    invoiceNumber: 'INV-2025-002',
    clientId: 'client-1',
    clientName: 'TechCorp Inc.',
    projectId: 'proj-1',
    projectName: 'TechCorp Annual Audit 2025',
    timeEntries: ['time-1', 'time-2', 'time-3'],
    totalHours: 7.25,
    totalAmount: 1087.5,
    status: 'sent',
    issueDate: '2025-12-19',
    dueDate: '2025-01-02',
  }
];

// Helper functions
export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
};

export const calculateBillableAmount = (entry: TimeEntry): number => {
  if (!entry.isBillable || !entry.billableRate) return 0;
  return (entry.duration / 60) * entry.billableRate;
};

export const getTodayEntries = (entries: TimeEntry[]): TimeEntry[] => {
  const today = new Date().toISOString().split('T')[0];
  return entries.filter(e => e.date === today);
};

export const getWeekEntries = (entries: TimeEntry[]): TimeEntry[] => {
  const today = new Date();
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
  return entries.filter(e => new Date(e.date) >= weekAgo);
};

export const getTotalHours = (entries: TimeEntry[]): number => {
  return entries.reduce((sum, entry) => sum + entry.duration, 0) / 60;
};

export const getTotalBillable = (entries: TimeEntry[]): number => {
  return entries
    .filter(e => e.isBillable)
    .reduce((sum, entry) => sum + calculateBillableAmount(entry), 0);
};

export const categoryLabels: Record<TimeEntry['category'], string> = {
  planning: 'Planning',
  fieldwork: 'Field Work',
  testing: 'Testing',
  review: 'Review',
  reporting: 'Reporting',
  admin: 'Administrative'
};

export const categoryColors: Record<TimeEntry['category'], string> = {
  planning: 'blue',
  fieldwork: 'green',
  testing: 'purple',
  review: 'orange',
  reporting: 'pink',
  admin: 'gray'
};
