import { AuditProject, Folder, Document, TeamMember } from '../types/folder';

// Mock team members
const mockTeam: TeamMember[] = [
  { id: '1', name: 'Sarah Johnson', role: 'auditor' },
  { id: '2', name: 'Mike Chen', role: 'auditor' },
  { id: '3', name: 'Emily Davis', role: 'auditor' },
  { id: '4', name: 'John Parker', role: 'manager' },
  { id: '5', name: 'Lisa Williams', role: 'partner' },
];

// Generate mock documents
const createMockDocument = (
  id: string,
  name: string,
  status: Document['status'],
  assignedTo?: TeamMember,
  reviewedBy?: TeamMember
): Document => ({
  id,
  name,
  type: name.endsWith('.xlsx') ? 'excel' : name.endsWith('.pdf') ? 'pdf' : name.endsWith('.docx') ? 'word' : 'other',
  size: Math.floor(Math.random() * 5000000) + 100000, // 100KB to 5MB
  uploadedBy: mockTeam[0],
  uploadedAt: new Date(2025, 11, Math.floor(Math.random() * 20) + 1),
  modifiedAt: new Date(2025, 11, Math.floor(Math.random() * 23) + 1),
  status,
  version: 1,
  assignedTo,
  reviewedBy,
  tags: [],
});

// Create folder structure
export const createMockProjectStructure = (): AuditProject => {
  // 00_Project Admin
  const projectAdminFolder: Folder = {
    id: 'folder-admin',
    name: '00_Project Admin',
    type: 'admin',
    icon: '📋',
    color: 'blue',
    createdAt: new Date(2025, 9, 1),
    modifiedAt: new Date(2025, 11, 20),
    completionPercentage: 100,
    documents: [
      createMockDocument('doc-1', 'Engagement Letter (Signed).pdf', 'approved'),
      createMockDocument('doc-2', 'Client Information.docx', 'approved'),
      createMockDocument('doc-3', 'Team Assignments.xlsx', 'approved'),
      createMockDocument('doc-4', 'Timeline & Budget.xlsx', 'approved'),
    ],
  };

  // 01_Planning
  const planningFolder: Folder = {
    id: 'folder-planning',
    name: '01_Planning',
    type: 'planning',
    icon: '📝',
    color: 'green',
    createdAt: new Date(2025, 9, 15),
    modifiedAt: new Date(2025, 11, 18),
    completionPercentage: 95,
    documents: [
      createMockDocument('doc-5', 'Risk Assessment.docx', 'approved', undefined, mockTeam[3]),
      createMockDocument('doc-6', 'Audit Strategy.docx', 'approved', undefined, mockTeam[3]),
      createMockDocument('doc-7', 'Materiality Calculation.xlsx', 'approved', undefined, mockTeam[3]),
      createMockDocument('doc-8', 'Planning Memo.docx', 'under-review', mockTeam[0], mockTeam[3]),
    ],
  };

  // 02_Fieldwork - Cash & Bank
  const cashBankFolder: Folder = {
    id: 'folder-cash',
    name: 'Cash & Bank',
    type: 'audit-area',
    icon: '💰',
    assignedTo: mockTeam[0], // Sarah
    reviewedBy: mockTeam[3], // John
    createdAt: new Date(2025, 10, 1),
    modifiedAt: new Date(2025, 11, 22),
    completionPercentage: 85,
    documents: [
      createMockDocument('doc-9', 'Workpaper C-1: Bank Reconciliation.xlsx', 'approved', mockTeam[0], mockTeam[3]),
      createMockDocument('doc-10', 'Workpaper C-2: Cash Count.xlsx', 'under-review', mockTeam[0], mockTeam[3]),
      createMockDocument('doc-11', 'Review Notes (Manager John).docx', 'approved', mockTeam[3]),
    ],
  };

  // 02_Fieldwork - Accounts Receivable
  const arFolder: Folder = {
    id: 'folder-ar',
    name: 'Accounts Receivable',
    type: 'audit-area',
    icon: '📊',
    assignedTo: mockTeam[1], // Mike
    reviewedBy: mockTeam[3], // John
    createdAt: new Date(2025, 10, 1),
    modifiedAt: new Date(2025, 11, 23),
    completionPercentage: 65,
    documents: [
      createMockDocument('doc-12', 'Workpaper AR-1: Aging Analysis.xlsx', 'submitted', mockTeam[1]),
      createMockDocument('doc-13', 'Workpaper AR-2: Confirmations.xlsx', 'in-progress', mockTeam[1]),
      createMockDocument('doc-14', 'Review Notes (Manager John).docx', 'draft', mockTeam[3]),
    ],
  };

  // 02_Fieldwork - Inventory
  const inventoryFolder: Folder = {
    id: 'folder-inventory',
    name: 'Inventory',
    type: 'audit-area',
    icon: '📦',
    assignedTo: mockTeam[2], // Emily
    reviewedBy: mockTeam[3], // John
    createdAt: new Date(2025, 10, 1),
    modifiedAt: new Date(2025, 11, 21),
    completionPercentage: 40,
    documents: [
      createMockDocument('doc-15', 'Workpaper I-1: Count Sheets.xlsx', 'in-progress', mockTeam[2]),
      createMockDocument('doc-16', 'Workpaper I-2: Valuation.xlsx', 'draft', mockTeam[2]),
      createMockDocument('doc-17', 'Review Notes (Manager John).docx', 'draft', mockTeam[3]),
    ],
  };

  // 02_Fieldwork (parent folder)
  const fieldworkFolder: Folder = {
    id: 'folder-fieldwork',
    name: '02_Fieldwork',
    type: 'fieldwork',
    icon: '🔍',
    color: 'purple',
    createdAt: new Date(2025, 10, 1),
    modifiedAt: new Date(2025, 11, 23),
    completionPercentage: 63,
    children: [cashBankFolder, arFolder, inventoryFolder],
    documents: [],
  };

  // 03_Reporting
  const reportingFolder: Folder = {
    id: 'folder-reporting',
    name: '03_Reporting',
    type: 'reporting',
    icon: '📄',
    color: 'orange',
    createdAt: new Date(2025, 11, 1),
    modifiedAt: new Date(2025, 11, 20),
    completionPercentage: 10,
    documents: [
      createMockDocument('doc-18', 'Draft Financial Statements.xlsx', 'in-progress', mockTeam[3]),
      createMockDocument('doc-19', 'Audit Opinion.docx', 'draft', mockTeam[4]),
      createMockDocument('doc-20', 'Management Letter.docx', 'draft', mockTeam[3]),
      createMockDocument('doc-21', 'Final Reports.pdf', 'draft', mockTeam[4]),
    ],
  };

  // 04_Archive
  const archiveFolder: Folder = {
    id: 'folder-archive',
    name: '04_Archive',
    type: 'archive',
    icon: '🗄️',
    color: 'gray',
    description: 'Completed & Locked Files',
    isLocked: true,
    createdAt: new Date(2025, 11, 15),
    modifiedAt: new Date(2025, 11, 15),
    completionPercentage: 0,
    documents: [],
  };

  // Root folder
  const rootFolder: Folder = {
    id: 'folder-root',
    name: 'ABC Corp - Q4 2025 Audit',
    type: 'project-root',
    icon: '📁',
    createdAt: new Date(2025, 9, 1),
    modifiedAt: new Date(2025, 11, 23),
    completionPercentage: 68,
    children: [
      projectAdminFolder,
      planningFolder,
      fieldworkFolder,
      reportingFolder,
      archiveFolder,
    ],
    documents: [],
  };

  // Create project
  const project: AuditProject = {
    id: 'project-1',
    name: 'ABC Corp - Q4 2025 Audit',
    client: 'ABC Corporation',
    period: 'Q4 2025',
    status: 'fieldwork',
    startDate: new Date(2025, 9, 1),
    endDate: new Date(2026, 0, 31),
    teamLead: mockTeam[3],
    team: [mockTeam[0], mockTeam[1], mockTeam[2], mockTeam[3], mockTeam[4]],
    rootFolder,
  };

  return project;
};
