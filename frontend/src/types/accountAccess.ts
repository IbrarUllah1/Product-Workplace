// Complete Account Access Management Types

export type AccountCreationStep =
  | 'manager-request'
  | 'partner-approval'
  | 'it-account-creation'
  | 'first-login'
  | 'profile-completion'
  | 'it-verification'
  | 'manager-final-approval'
  | 'account-activation';

export type AccountStatus =
  | 'pending'
  | 'in-progress'
  | 'completed'
  | 'rejected'
  | 'on-hold'
  | 'active';

export type PositionLevel =
  | 'junior'
  | 'auditor'
  | 'senior'
  | 'specialist'
  | 'manager';

export type Department =
  | 'audit'
  | 'tax'
  | 'advisory'
  | 'compliance';

export type AccessLevel =
  | 'basic'
  | 'standard'
  | 'full'
  | 'restricted';

export type EmploymentType =
  | 'temporary'
  | 'permanent'
  | 'contract'
  | 'intern';

// Step 1: Manager Initiates Request
export interface NewMemberRequest {
  id: string;
  // Basic Information
  fullName: string;
  personalEmail: string;
  phone: string;
  expectedStartDate: Date;
  
  // Position & Access
  position: PositionLevel;
  department: Department;
  requiredAccessLevel: AccessLevel;
  reportsTo: string; // Manager ID
  
  // Manager's Justification
  justification: string;
  projectTeam: string;
  employmentType: EmploymentType;
  
  // Metadata
  requestedBy: string; // Manager ID
  requestedAt: Date;
  status: AccountStatus;
}

// Step 2: Partner Approval
export interface PartnerApprovalDecision {
  requestId: string;
  action: 'approve' | 'request-changes' | 'reject';
  comments: string;
  approvedBy: string; // Partner ID
  approvedAt: Date;
  budgetImpact?: number;
  teamImpact?: string;
}

// Step 3: IT Admin Creates Account
export interface ITAccountCreation {
  requestId: string;
  employeeId: string; // Auto-generated: AUD-2025-001
  officialEmail: string; // first.last@auditfirm.com
  temporaryPassword: string;
  passwordExpiresAt: Date; // 7 days from creation
  systemAccess: {
    portal: boolean;
    email: boolean;
    tools: string[];
  };
  createdBy: string; // IT Admin ID
  createdAt: Date;
  credentialsSent: boolean;
  credentialsSentAt?: Date;
}

// Step 4: First Login
export interface FirstLoginRecord {
  employeeId: string;
  firstLoginAt: Date;
  ipAddress: string;
  deviceInfo: string;
  tempPasswordUsed: boolean;
  redirectedToProfile: boolean;
}

// Step 5: Profile Completion
export interface MemberProfile {
  employeeId: string;
  
  // Personal Details
  personalDetails: {
    fullName: string;
    personalPhone: string;
    emergencyContact: {
      name: string;
      relationship: string;
      phone: string;
    };
    address: {
      street: string;
      city: string;
      state: string;
      zipCode: string;
      country: string;
    };
  };
  
  // Educational Details
  educationalDetails: {
    highestQualification: string;
    university: string;
    yearOfPassing: number;
    certifications: string[];
    documents: {
      fileName: string;
      fileUrl: string;
      uploadedAt: Date;
    }[];
  };
  
  // Professional Details
  professionalDetails: {
    previousExperience: string;
    specializations: string[];
    softwareSkills: string[];
    references: {
      name: string;
      company: string;
      position: string;
      email: string;
      phone: string;
    }[];
  };
  
  submittedAt?: Date;
  status: 'incomplete' | 'submitted' | 'verified' | 'approved';
}

// Step 6: IT Admin Verification
export interface ITVerificationRecord {
  employeeId: string;
  verifiedBy: string; // IT Admin ID
  verifiedAt: Date;
  
  checks: {
    personalDetailsComplete: boolean;
    documentsUploaded: boolean;
    documentAuthenticityCheck: boolean;
    requiredFieldsFilled: boolean;
  };
  
  decision: 'verified' | 'corrections-needed' | 'flagged';
  notes: string;
  flaggedReason?: string;
}

// Step 7: Manager Final Approval
export interface ManagerFinalApproval {
  employeeId: string;
  approvedBy: string; // Manager ID
  approvedAt: Date;
  
  reviewedItems: {
    profileInformation: boolean;
    educationalQualifications: boolean;
    professionalBackground: boolean;
    itVerificationStatus: boolean;
  };
  
  decision: 'approved' | 'request-updates' | 'schedule-interview';
  comments: string;
  interviewScheduled?: Date;
}

// Step 8: Account Activation
export interface AccountActivation {
  employeeId: string;
  activatedAt: Date;
  
  accessGranted: {
    dashboard: boolean;
    assignedProjects: string[];
    teamDistributionLists: string[];
    toolsAccess: string[];
  };
  
  onboarding: {
    welcomeEmailSent: boolean;
    welcomeTourCompleted: boolean;
    teamIntroductionScheduled: Date;
  };
  
  passwordChanged: boolean;
  passwordChangedAt?: Date;
  
  status: 'active' | 'inactive' | 'suspended';
}

// Complete Account Creation Workflow
export interface AccountCreationWorkflow {
  requestId: string;
  newMemberName: string;
  currentStep: AccountCreationStep;
  overallStatus: AccountStatus;
  
  steps: {
    [key in AccountCreationStep]: {
      status: AccountStatus;
      startedAt?: Date;
      completedAt?: Date;
      assignedTo?: string;
      timeElapsed?: string;
    };
  };
  
  request?: NewMemberRequest;
  partnerApproval?: PartnerApprovalDecision;
  itAccountCreation?: ITAccountCreation;
  firstLogin?: FirstLoginRecord;
  profile?: MemberProfile;
  itVerification?: ITVerificationRecord;
  managerApproval?: ManagerFinalApproval;
  activation?: AccountActivation;
  
  timeline: AccountTimelineEvent[];
  estimatedCompletion: string; // "1-3 days"
}

export interface AccountTimelineEvent {
  id: string;
  step: AccountCreationStep;
  action: string;
  actor: {
    id: string;
    name: string;
    role: string;
  };
  timestamp: Date;
  details?: string;
}

// Access Level Definitions
export interface AccessPermissions {
  preActivation: {
    login: boolean;
    profileCompletion: boolean;
    dashboardAccess: boolean;
    clientData: boolean;
    projectAccess: boolean;
  };
  postActivation: {
    [key in PositionLevel]: {
      viewTasks: boolean;
      submitWork: boolean;
      basicTools: boolean;
      teamChat: boolean;
      auditTools: boolean;
      clientDocuments: boolean;
      reportGeneration: boolean;
      teamManagement: boolean;
      clientManagement: boolean;
      financialData: boolean;
      projectApproval: boolean;
      specializedTools: boolean;
      advancedAnalytics: boolean;
    };
  };
}

// Workflow Step Configurations
export interface AccountCreationStepConfig {
  step: AccountCreationStep;
  stepNumber: number;
  label: string;
  description: string;
  responsible: string[];
  estimatedTime: string;
  nextStep: AccountCreationStep | null;
  previousStep: AccountCreationStep | null;
}

export const ACCOUNT_CREATION_STEPS: AccountCreationStepConfig[] = [
  {
    step: 'manager-request',
    stepNumber: 1,
    label: 'Manager Initiates Request',
    description: 'Manager creates new member request with justification',
    responsible: ['manager'],
    estimatedTime: '30 minutes',
    nextStep: 'partner-approval',
    previousStep: null,
  },
  {
    step: 'partner-approval',
    stepNumber: 2,
    label: 'Partner Approval',
    description: 'Partner reviews and approves/rejects request',
    responsible: ['partner'],
    estimatedTime: '2-4 hours',
    nextStep: 'it-account-creation',
    previousStep: 'manager-request',
  },
  {
    step: 'it-account-creation',
    stepNumber: 3,
    label: 'IT Admin Creates Account',
    description: 'IT creates employee ID, email, and temporary password',
    responsible: ['admin'],
    estimatedTime: '1-2 hours',
    nextStep: 'first-login',
    previousStep: 'partner-approval',
  },
  {
    step: 'first-login',
    stepNumber: 4,
    label: 'New Member First Login',
    description: 'Member logs in with temporary credentials',
    responsible: ['team-member'],
    estimatedTime: 'Immediate',
    nextStep: 'profile-completion',
    previousStep: 'it-account-creation',
  },
  {
    step: 'profile-completion',
    stepNumber: 5,
    label: 'Profile Completion',
    description: 'Member completes personal, educational, and professional details',
    responsible: ['team-member'],
    estimatedTime: '24 hours',
    nextStep: 'it-verification',
    previousStep: 'first-login',
  },
  {
    step: 'it-verification',
    stepNumber: 6,
    label: 'IT Admin Verifies Data',
    description: 'IT admin verifies profile completeness and documents',
    responsible: ['admin'],
    estimatedTime: '2-4 hours',
    nextStep: 'manager-final-approval',
    previousStep: 'profile-completion',
  },
  {
    step: 'manager-final-approval',
    stepNumber: 7,
    label: 'Manager Final Approval',
    description: 'Manager reviews complete profile and grants final approval',
    responsible: ['manager'],
    estimatedTime: '1-2 hours',
    nextStep: 'account-activation',
    previousStep: 'it-verification',
  },
  {
    step: 'account-activation',
    stepNumber: 8,
    label: 'Account Activation',
    description: 'System activates full access and sends welcome email',
    responsible: ['admin'],
    estimatedTime: 'Immediate',
    nextStep: null,
    previousStep: 'manager-final-approval',
  },
];

// Helper Functions
export function getStepConfig(step: AccountCreationStep): AccountCreationStepConfig | undefined {
  return ACCOUNT_CREATION_STEPS.find(s => s.step === step);
}

export function getAccessPermissions(
  position: PositionLevel,
  isActivated: boolean
): Partial<AccessPermissions['postActivation'][PositionLevel]> {
  if (!isActivated) {
    return {
      viewTasks: false,
      submitWork: false,
      basicTools: false,
      teamChat: false,
      auditTools: false,
      clientDocuments: false,
      reportGeneration: false,
      teamManagement: false,
    };
  }

  const accessMatrix: AccessPermissions['postActivation'] = {
    junior: {
      viewTasks: true,
      submitWork: true,
      basicTools: true,
      teamChat: true,
      auditTools: false,
      clientDocuments: false,
      reportGeneration: false,
      teamManagement: false,
      clientManagement: false,
      financialData: false,
      projectApproval: false,
      specializedTools: false,
      advancedAnalytics: false,
    },
    auditor: {
      viewTasks: true,
      submitWork: true,
      basicTools: true,
      teamChat: true,
      auditTools: true,
      clientDocuments: true,
      reportGeneration: true,
      teamManagement: false,
      clientManagement: false,
      financialData: false,
      projectApproval: false,
      specializedTools: false,
      advancedAnalytics: false,
    },
    senior: {
      viewTasks: true,
      submitWork: true,
      basicTools: true,
      teamChat: true,
      auditTools: true,
      clientDocuments: true,
      reportGeneration: true,
      teamManagement: true,
      clientManagement: false,
      financialData: false,
      projectApproval: false,
      specializedTools: false,
      advancedAnalytics: false,
    },
    specialist: {
      viewTasks: true,
      submitWork: true,
      basicTools: true,
      teamChat: true,
      auditTools: true,
      clientDocuments: true,
      reportGeneration: true,
      teamManagement: false,
      clientManagement: false,
      financialData: false,
      projectApproval: false,
      specializedTools: true,
      advancedAnalytics: true,
    },
    manager: {
      viewTasks: true,
      submitWork: true,
      basicTools: true,
      teamChat: true,
      auditTools: true,
      clientDocuments: true,
      reportGeneration: true,
      teamManagement: true,
      clientManagement: true,
      financialData: true,
      projectApproval: true,
      specializedTools: true,
      advancedAnalytics: true,
    },
  };

  return accessMatrix[position];
}

export function calculateProgress(workflow: AccountCreationWorkflow): number {
  const completedSteps = Object.values(workflow.steps).filter(
    s => s.status === 'completed'
  ).length;
  return Math.round((completedSteps / ACCOUNT_CREATION_STEPS.length) * 100);
}

export function getEstimatedTimeRemaining(workflow: AccountCreationWorkflow): string {
  const currentStepIndex = ACCOUNT_CREATION_STEPS.findIndex(
    s => s.step === workflow.currentStep
  );
  const remainingSteps = ACCOUNT_CREATION_STEPS.slice(currentStepIndex + 1);
  
  if (remainingSteps.length === 0) return 'Complete';
  if (remainingSteps.length <= 2) return 'Few hours';
  if (remainingSteps.length <= 4) return '1 day';
  return '1-3 days';
}
