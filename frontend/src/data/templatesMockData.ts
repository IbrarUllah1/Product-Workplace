// Audit Templates Types and Mock Data

export type TemplateCategory = 
  | 'planning'
  | 'risk-assessment'
  | 'internal-controls'
  | 'substantive-testing'
  | 'reporting'
  | 'compliance'
  | 'other';

export type TemplateType = 'checklist' | 'procedure' | 'workpaper' | 'memo';

export interface ChecklistItem {
  id: string;
  text: string;
  isCompleted: boolean;
  assignedTo?: string;
  dueDate?: string;
  notes?: string;
  reference?: string; // Document or standard reference
}

export interface ProcedureStep {
  id: string;
  stepNumber: number;
  description: string;
  guidance?: string;
  requiredEvidence?: string[];
  estimatedTime?: number; // in minutes
}

export interface AuditTemplate {
  id: string;
  name: string;
  description: string;
  type: TemplateType;
  category: TemplateCategory;
  isStandard: boolean; // ACCA/CA standard template
  createdBy: string;
  createdAt: string;
  lastModified: string;
  usageCount: number;
  tags: string[];
  
  // Template content
  checklistItems?: ChecklistItem[];
  procedureSteps?: ProcedureStep[];
  content?: string; // For memos/workpapers
  
  // Metadata
  applicableStandards?: string[]; // ISA, ACCA, etc.
  riskLevel?: 'low' | 'medium' | 'high';
  estimatedDuration?: number; // in hours
}

export interface TemplateUsage {
  id: string;
  templateId: string;
  projectId: string;
  projectName: string;
  usedBy: string;
  usedAt: string;
  status: 'in-progress' | 'completed';
  completionPercentage?: number;
}

// Mock Templates
export const mockTemplates: AuditTemplate[] = [
  {
    id: 'template-1',
    name: 'Cash & Bank Reconciliation Checklist',
    description: 'Comprehensive checklist for cash and bank account reconciliation procedures',
    type: 'checklist',
    category: 'substantive-testing',
    isStandard: true,
    createdBy: 'System',
    createdAt: '2025-01-01',
    lastModified: '2025-12-01',
    usageCount: 47,
    tags: ['cash', 'bank', 'reconciliation', 'ISA-505'],
    applicableStandards: ['ISA 505', 'ISA 330'],
    riskLevel: 'medium',
    estimatedDuration: 3,
    checklistItems: [
      {
        id: 'item-1',
        text: 'Obtain bank statements for all accounts',
        isCompleted: false,
        reference: 'ISA 505.7'
      },
      {
        id: 'item-2',
        text: 'Perform bank reconciliation for each account',
        isCompleted: false,
        reference: 'ISA 330.18'
      },
      {
        id: 'item-3',
        text: 'Review outstanding checks over 90 days',
        isCompleted: false,
        assignedTo: 'staff-auditor'
      },
      {
        id: 'item-4',
        text: 'Verify deposits in transit',
        isCompleted: false
      },
      {
        id: 'item-5',
        text: 'Send bank confirmation letters',
        isCompleted: false,
        reference: 'ISA 505'
      },
      {
        id: 'item-6',
        text: 'Review bank fees and interest calculations',
        isCompleted: false
      },
      {
        id: 'item-7',
        text: 'Test cut-off procedures',
        isCompleted: false,
        reference: 'ISA 330.20'
      },
      {
        id: 'item-8',
        text: 'Document findings and conclude',
        isCompleted: false
      }
    ]
  },
  {
    id: 'template-2',
    name: 'Revenue Recognition Testing Procedure',
    description: 'Step-by-step procedure for testing revenue recognition under ASC 606',
    type: 'procedure',
    category: 'substantive-testing',
    isStandard: true,
    createdBy: 'System',
    createdAt: '2025-01-01',
    lastModified: '2025-11-15',
    usageCount: 63,
    tags: ['revenue', 'ASC-606', 'testing', 'substantive'],
    applicableStandards: ['ASC 606', 'ISA 330'],
    riskLevel: 'high',
    estimatedDuration: 8,
    procedureSteps: [
      {
        id: 'step-1',
        stepNumber: 1,
        description: 'Identify performance obligations in contracts',
        guidance: 'Review contract terms to identify distinct goods or services promised to the customer',
        requiredEvidence: ['Sales contracts', 'Master agreements'],
        estimatedTime: 60
      },
      {
        id: 'step-2',
        stepNumber: 2,
        description: 'Determine transaction price',
        guidance: 'Calculate total consideration expected, including variable consideration',
        requiredEvidence: ['Invoices', 'Payment terms'],
        estimatedTime: 45
      },
      {
        id: 'step-3',
        stepNumber: 3,
        description: 'Allocate transaction price to performance obligations',
        guidance: 'Use standalone selling prices or estimation methods',
        requiredEvidence: ['Price lists', 'Historical sales data'],
        estimatedTime: 90
      },
      {
        id: 'step-4',
        stepNumber: 4,
        description: 'Assess timing of revenue recognition',
        guidance: 'Determine if revenue is recognized over time or at a point in time',
        requiredEvidence: ['Delivery documentation', 'Acceptance certificates'],
        estimatedTime: 60
      },
      {
        id: 'step-5',
        stepNumber: 5,
        description: 'Test sample transactions',
        guidance: 'Select a sample of revenue transactions for detailed testing',
        requiredEvidence: ['Sales orders', 'Shipping docs', 'Customer confirmations'],
        estimatedTime: 180
      },
      {
        id: 'step-6',
        stepNumber: 6,
        description: 'Review disclosure requirements',
        guidance: 'Ensure all ASC 606 disclosure requirements are met',
        requiredEvidence: ['Financial statements', 'Footnotes'],
        estimatedTime: 45
      }
    ]
  },
  {
    id: 'template-3',
    name: 'Internal Controls Assessment Checklist',
    description: 'Comprehensive checklist for evaluating internal controls over financial reporting',
    type: 'checklist',
    category: 'internal-controls',
    isStandard: true,
    createdBy: 'System',
    createdAt: '2025-01-01',
    lastModified: '2025-10-20',
    usageCount: 89,
    tags: ['internal-controls', 'COSO', 'risk-assessment'],
    applicableStandards: ['ISA 315', 'COSO Framework'],
    riskLevel: 'high',
    estimatedDuration: 12,
    checklistItems: [
      { id: 'ic-1', text: 'Document control environment', isCompleted: false },
      { id: 'ic-2', text: 'Assess risk assessment process', isCompleted: false },
      { id: 'ic-3', text: 'Evaluate control activities', isCompleted: false },
      { id: 'ic-4', text: 'Review information and communication systems', isCompleted: false },
      { id: 'ic-5', text: 'Test monitoring activities', isCompleted: false },
      { id: 'ic-6', text: 'Identify control deficiencies', isCompleted: false },
      { id: 'ic-7', text: 'Assess severity of deficiencies', isCompleted: false },
      { id: 'ic-8', text: 'Document management responses', isCompleted: false }
    ]
  },
  {
    id: 'template-4',
    name: 'Inventory Count Observation Procedure',
    description: 'Detailed procedure for observing physical inventory counts',
    type: 'procedure',
    category: 'substantive-testing',
    isStandard: true,
    createdBy: 'System',
    createdAt: '2025-01-01',
    lastModified: '2025-09-10',
    usageCount: 34,
    tags: ['inventory', 'observation', 'ISA-501'],
    applicableStandards: ['ISA 501'],
    riskLevel: 'high',
    estimatedDuration: 6,
    procedureSteps: [
      {
        id: 'inv-1',
        stepNumber: 1,
        description: 'Plan inventory observation',
        guidance: 'Coordinate with client, understand count procedures',
        estimatedTime: 30
      },
      {
        id: 'inv-2',
        stepNumber: 2,
        description: 'Perform test counts',
        guidance: 'Select sample items and perform independent counts',
        requiredEvidence: ['Count sheets', 'Test count documentation'],
        estimatedTime: 180
      },
      {
        id: 'inv-3',
        stepNumber: 3,
        description: 'Observe client count procedures',
        guidance: 'Monitor client team for proper procedures',
        estimatedTime: 120
      },
      {
        id: 'inv-4',
        stepNumber: 4,
        description: 'Document observations and exceptions',
        guidance: 'Note any discrepancies or control weaknesses',
        estimatedTime: 60
      },
      {
        id: 'inv-5',
        stepNumber: 5,
        description: 'Follow up on exceptions',
        guidance: 'Investigate and resolve variances',
        estimatedTime: 90
      }
    ]
  },
  {
    id: 'template-5',
    name: 'Audit Planning Memorandum',
    description: 'Standard template for audit planning memorandum',
    type: 'memo',
    category: 'planning',
    isStandard: true,
    createdBy: 'System',
    createdAt: '2025-01-01',
    lastModified: '2025-08-05',
    usageCount: 112,
    tags: ['planning', 'memo', 'documentation'],
    applicableStandards: ['ISA 300', 'ISA 315'],
    riskLevel: 'medium',
    estimatedDuration: 4,
    content: `# Audit Planning Memorandum

## 1. Client Background
[Describe client business, industry, operations]

## 2. Audit Objectives
[State primary objectives of the audit engagement]

## 3. Scope of Audit
[Define scope, including components, locations, periods]

## 4. Risk Assessment Summary
- Inherent risks identified
- Control risks
- Detection risk approach

## 5. Materiality
- Overall materiality: $[amount]
- Performance materiality: $[amount]
- Specific materiality for classes: [list]

## 6. Audit Strategy
[Describe overall audit approach - substantive vs. controls reliance]

## 7. Planned Audit Procedures
[List key audit areas and planned procedures]

## 8. Team and Timeline
- Engagement partner: [name]
- Manager: [name]
- Senior: [name]
- Staff: [names]
- Key dates: [list]

## 9. Independence and Ethics
[Confirm independence, ethical requirements]

## 10. Quality Control
[Describe quality control procedures for engagement]`
  },
  {
    id: 'template-6',
    name: 'Accounts Receivable Testing Checklist',
    description: 'Checklist for accounts receivable substantive testing',
    type: 'checklist',
    category: 'substantive-testing',
    isStandard: false,
    createdBy: 'Sarah Johnson',
    createdAt: '2025-03-15',
    lastModified: '2025-11-20',
    usageCount: 28,
    tags: ['receivables', 'confirmations', 'aging'],
    applicableStandards: ['ISA 505', 'ISA 330'],
    riskLevel: 'medium',
    estimatedDuration: 5,
    checklistItems: [
      { id: 'ar-1', text: 'Obtain aged trial balance', isCompleted: false },
      { id: 'ar-2', text: 'Agree to general ledger', isCompleted: false },
      { id: 'ar-3', text: 'Send customer confirmations', isCompleted: false },
      { id: 'ar-4', text: 'Review confirmation responses', isCompleted: false },
      { id: 'ar-5', text: 'Perform alternative procedures for non-responses', isCompleted: false },
      { id: 'ar-6', text: 'Review aging and collectibility', isCompleted: false },
      { id: 'ar-7', text: 'Test allowance for doubtful accounts', isCompleted: false },
      { id: 'ar-8', text: 'Review subsequent cash receipts', isCompleted: false }
    ]
  },
  {
    id: 'template-7',
    name: 'Compliance Testing - SOX 404',
    description: 'Testing procedures for Sarbanes-Oxley Section 404 compliance',
    type: 'procedure',
    category: 'compliance',
    isStandard: true,
    createdBy: 'System',
    createdAt: '2025-01-01',
    lastModified: '2025-07-30',
    usageCount: 56,
    tags: ['SOX', 'compliance', 'ICFR'],
    applicableStandards: ['SOX 404', 'PCAOB AS 2201'],
    riskLevel: 'high',
    estimatedDuration: 16,
    procedureSteps: [
      {
        id: 'sox-1',
        stepNumber: 1,
        description: 'Identify key controls',
        guidance: 'Document controls over significant accounts and disclosures',
        estimatedTime: 240
      },
      {
        id: 'sox-2',
        stepNumber: 2,
        description: 'Test design effectiveness',
        guidance: 'Evaluate if controls are designed appropriately',
        estimatedTime: 180
      },
      {
        id: 'sox-3',
        stepNumber: 3,
        description: 'Test operating effectiveness',
        guidance: 'Perform tests of controls throughout the period',
        estimatedTime: 360
      },
      {
        id: 'sox-4',
        stepNumber: 4,
        description: 'Evaluate deficiencies',
        guidance: 'Classify deficiencies as deficiency, significant deficiency, or material weakness',
        estimatedTime: 120
      },
      {
        id: 'sox-5',
        stepNumber: 5,
        description: 'Draft management report',
        guidance: 'Prepare report on internal controls assessment',
        estimatedTime: 180
      }
    ]
  },
  {
    id: 'template-8',
    name: 'Risk Assessment Workpaper',
    description: 'Template for documenting risk assessment procedures and conclusions',
    type: 'workpaper',
    category: 'risk-assessment',
    isStandard: true,
    createdBy: 'System',
    createdAt: '2025-01-01',
    lastModified: '2025-06-15',
    usageCount: 94,
    tags: ['risk', 'assessment', 'planning'],
    applicableStandards: ['ISA 315', 'ISA 330'],
    riskLevel: 'high',
    estimatedDuration: 6,
    content: `# Risk Assessment Workpaper

## Account/Area: [Name]

### 1. Understanding of Account/Process
[Describe the nature of transactions, processes, and controls]

### 2. Identified Risks
| Risk | Likelihood | Impact | Combined |
|------|-----------|--------|----------|
| [Description] | [H/M/L] | [H/M/L] | [H/M/L] |

### 3. Fraud Risk Considerations
[Assess fraud risks related to this area]

### 4. Control Environment
[Document relevant controls]

### 5. Planned Response
[Describe audit procedures to address risks]

### 6. Conclusion
[State overall risk assessment conclusion]

**Prepared by:** [Name] **Date:** [Date]
**Reviewed by:** [Name] **Date:** [Date]`
  }
];

// Mock Template Usage
export const mockTemplateUsage: TemplateUsage[] = [
  {
    id: 'usage-1',
    templateId: 'template-1',
    projectId: 'proj-1',
    projectName: 'TechCorp Annual Audit 2025',
    usedBy: 'Sarah Johnson',
    usedAt: '2025-12-15',
    status: 'in-progress',
    completionPercentage: 75
  },
  {
    id: 'usage-2',
    templateId: 'template-2',
    projectId: 'proj-1',
    projectName: 'TechCorp Annual Audit 2025',
    usedBy: 'Emily Rodriguez',
    usedAt: '2025-12-10',
    status: 'completed',
    completionPercentage: 100
  }
];

// Helper functions
export const getCategoryLabel = (category: TemplateCategory): string => {
  const labels: Record<TemplateCategory, string> = {
    'planning': 'Planning',
    'risk-assessment': 'Risk Assessment',
    'internal-controls': 'Internal Controls',
    'substantive-testing': 'Substantive Testing',
    'reporting': 'Reporting',
    'compliance': 'Compliance',
    'other': 'Other'
  };
  return labels[category];
};

export const getTypeLabel = (type: TemplateType): string => {
  const labels: Record<TemplateType, string> = {
    'checklist': 'Checklist',
    'procedure': 'Procedure',
    'workpaper': 'Workpaper',
    'memo': 'Memo'
  };
  return labels[type];
};

export const calculateProgress = (items: ChecklistItem[]): number => {
  if (!items || items.length === 0) return 0;
  const completed = items.filter(item => item.isCompleted).length;
  return Math.round((completed / items.length) * 100);
};

export const getTemplatesByCategory = (templates: AuditTemplate[], category: TemplateCategory): AuditTemplate[] => {
  return templates.filter(t => t.category === category);
};

export const getPopularTemplates = (templates: AuditTemplate[], limit: number = 5): AuditTemplate[] => {
  return [...templates]
    .sort((a, b) => b.usageCount - a.usageCount)
    .slice(0, limit);
};
