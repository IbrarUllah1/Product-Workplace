// Notification Service - Automated notifications for all workflow steps

import type { AccountCreationStep, AccountCreationWorkflow } from '../types/accountAccess';

export interface NotificationPayload {
  recipient: {
    email: string;
    phone?: string;
    name: string;
  };
  subject: string;
  message: string;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  channels: ('email' | 'sms' | 'in-app')[];
}

export class NotificationService {
  /**
   * Send notification for manager request submission
   */
  static async notifyManagerRequestSubmitted(workflow: AccountCreationWorkflow): Promise<void> {
    const notification: NotificationPayload = {
      recipient: {
        email: 'partner@auditfirm.com', // TODO: Get actual partner email
        name: 'Partner'
      },
      subject: 'New Team Member Request - Approval Required',
      message: `
        A new team member request has been submitted by Manager.
        
        Candidate: ${workflow.newMemberName}
        Position: ${workflow.request?.position}
        Department: ${workflow.request?.department}
        
        Please review and approve this request in the Partner Dashboard.
        
        View Request: https://portal.auditfirm.com/partner/approvals/${workflow.requestId}
      `,
      priority: 'high',
      channels: ['email', 'in-app']
    };

    await this.sendNotification(notification);
  }

  /**
   * Send notification after partner approval
   */
  static async notifyPartnerApproved(workflow: AccountCreationWorkflow): Promise<void> {
    // Notify IT Admin
    const itNotification: NotificationPayload = {
      recipient: {
        email: 'it-admin@auditfirm.com',
        name: 'IT Admin'
      },
      subject: 'Account Creation Required',
      message: `
        A new team member request has been approved by Partner.
        
        Candidate: ${workflow.newMemberName}
        Position: ${workflow.request?.position}
        Department: ${workflow.request?.department}
        
        Please create the account and send credentials.
        
        Create Account: https://portal.auditfirm.com/it/dashboard
      `,
      priority: 'high',
      channels: ['email', 'in-app']
    };

    // Notify Manager
    const managerNotification: NotificationPayload = {
      recipient: {
        email: workflow.request?.personalEmail || '',
        name: 'Manager'
      },
      subject: 'Team Member Request Approved',
      message: `
        Good news! Your request for ${workflow.newMemberName} has been approved by Partner.
        
        Next Step: IT Admin will create the account and send credentials.
        
        Track Progress: https://portal.auditfirm.com/status/${workflow.requestId}
      `,
      priority: 'normal',
      channels: ['email', 'in-app']
    };

    await Promise.all([
      this.sendNotification(itNotification),
      this.sendNotification(managerNotification)
    ]);
  }

  /**
   * Send notification when partner rejects request
   */
  static async notifyPartnerRejected(
    workflow: AccountCreationWorkflow,
    reason: string
  ): Promise<void> {
    const notification: NotificationPayload = {
      recipient: {
        email: workflow.request?.personalEmail || '',
        name: 'Manager'
      },
      subject: 'Team Member Request - Action Required',
      message: `
        Your request for ${workflow.newMemberName} requires attention.
        
        Status: ${reason.includes('reject') ? 'Rejected' : 'Additional Information Needed'}
        
        Partner's Comments:
        ${reason}
        
        Please review and take appropriate action.
        
        View Details: https://portal.auditfirm.com/manager/requests/${workflow.requestId}
      `,
      priority: 'high',
      channels: ['email', 'in-app']
    };

    await this.sendNotification(notification);
  }

  /**
   * Send credentials to new member after account creation
   */
  static async notifyAccountCreated(
    workflow: AccountCreationWorkflow,
    credentials: { employeeId: string; temporaryPassword: string; expiryDate: Date }
  ): Promise<void> {
    const notification: NotificationPayload = {
      recipient: {
        email: workflow.request?.personalEmail || '',
        phone: workflow.request?.phone,
        name: workflow.newMemberName
      },
      subject: 'Welcome to Audit Firm - Your Account is Ready!',
      message: `
        Welcome to Audit Firm, ${workflow.newMemberName}!
        
        Your account has been created successfully.
        
        🔑 Login Credentials:
        Employee ID: ${credentials.employeeId}
        Temporary Password: ${credentials.temporaryPassword}
        Portal: https://portal.auditfirm.com/login
        
        ⚠️ Important:
        - Your temporary password expires on ${credentials.expiryDate.toLocaleDateString()} at ${credentials.expiryDate.toLocaleTimeString()}
        - You must complete your profile after first login
        - You will be required to set a permanent password
        
        📋 Next Steps:
        1. Login using the credentials above
        2. Complete your personal profile
        3. Upload required documents
        4. Wait for verification
        5. Set your permanent password
        
        If you need assistance, contact IT Support at it-support@auditfirm.com
        
        We're excited to have you on the team!
      `,
      priority: 'urgent',
      channels: ['email', 'sms', 'in-app']
    };

    await this.sendNotification(notification);
  }

  /**
   * Send reminder for profile completion
   */
  static async notifyProfileCompletionReminder(
    workflow: AccountCreationWorkflow,
    hoursElapsed: number
  ): Promise<void> {
    let urgency: 'normal' | 'high' | 'urgent' = 'normal';
    let message = '';

    if (hoursElapsed < 24) {
      urgency = 'normal';
      message = 'Please complete your profile at your earliest convenience.';
    } else if (hoursElapsed < 48) {
      urgency = 'high';
      message = '⏰ Reminder: Please complete your profile within the next 24 hours.';
    } else if (hoursElapsed < 72) {
      urgency = 'urgent';
      message = '🚨 Urgent: Your profile completion is overdue. Please complete it immediately to avoid account suspension.';
    } else {
      urgency = 'urgent';
      message = '🔒 Critical: Your account will be locked if profile is not completed within 24 hours.';
    }

    const notification: NotificationPayload = {
      recipient: {
        email: workflow.itAccountCreation?.officialEmail || '',
        phone: workflow.request?.phone,
        name: workflow.newMemberName
      },
      subject: `Profile Completion ${urgency === 'urgent' ? '- URGENT' : 'Reminder'}`,
      message: `
        Hello ${workflow.newMemberName},
        
        ${message}
        
        Your onboarding process is waiting for your profile information.
        
        Complete Profile: https://portal.auditfirm.com/account-access/complete-profile
        
        Time Elapsed: ${hoursElapsed} hours
        
        If you're having trouble, contact IT Support at it-support@auditfirm.com
      `,
      priority: urgency,
      channels: urgency === 'urgent' ? ['email', 'sms', 'in-app'] : ['email', 'in-app']
    };

    await this.sendNotification(notification);

    // Notify manager after 48 hours
    if (hoursElapsed >= 48) {
      await this.notifyManagerAboutDelay(workflow, 'profile-completion', hoursElapsed);
    }
  }

  /**
   * Notify about document verification status
   */
  static async notifyDocumentVerification(
    workflow: AccountCreationWorkflow,
    status: 'verified' | 'rejected',
    notes: string
  ): Promise<void> {
    if (status === 'verified') {
      // Notify member
      const memberNotification: NotificationPayload = {
        recipient: {
          email: workflow.itAccountCreation?.officialEmail || '',
          name: workflow.newMemberName
        },
        subject: '✅ Documents Verified Successfully',
        message: `
          Great news, ${workflow.newMemberName}!
          
          Your documents have been verified by IT Admin.
          
          Next Step: Your manager will provide final approval.
          
          Track Progress: https://portal.auditfirm.com/account-access/status
        `,
        priority: 'normal',
        channels: ['email', 'in-app']
      };

      // Notify manager for final approval
      const managerNotification: NotificationPayload = {
        recipient: {
          email: 'manager@auditfirm.com', // TODO: Get actual manager email
          name: 'Manager'
        },
        subject: 'Final Approval Required - New Team Member',
        message: `
          ${workflow.newMemberName}'s profile has been verified.
          
          Please review and provide final approval.
          
          Review Profile: https://portal.auditfirm.com/manager/final-approval/${workflow.requestId}
        `,
        priority: 'high',
        channels: ['email', 'in-app']
      };

      await Promise.all([
        this.sendNotification(memberNotification),
        this.sendNotification(managerNotification)
      ]);
    } else {
      // Notify member about rejection
      const notification: NotificationPayload = {
        recipient: {
          email: workflow.itAccountCreation?.officialEmail || '',
          name: workflow.newMemberName
        },
        subject: '⚠️ Document Verification - Action Required',
        message: `
          Hello ${workflow.newMemberName},
          
          Your documents require re-upload for the following reasons:
          
          ${notes}
          
          Please login and upload the correct documents.
          
          Upload Documents: https://portal.auditfirm.com/account-access/complete-profile
          
          If you need assistance, contact IT Support.
        `,
        priority: 'high',
        channels: ['email', 'sms', 'in-app']
      };

      await this.sendNotification(notification);
    }
  }

  /**
   * Notify manager final approval status
   */
  static async notifyManagerFinalApproval(
    workflow: AccountCreationWorkflow,
    approved: boolean,
    comments: string
  ): Promise<void> {
    if (approved) {
      const notification: NotificationPayload = {
        recipient: {
          email: workflow.itAccountCreation?.officialEmail || '',
          name: workflow.newMemberName
        },
        subject: '🎉 Account Approved - Set Your Password!',
        message: `
          Congratulations, ${workflow.newMemberName}!
          
          Your manager has approved your account.
          
          Final Step: Set your permanent password to activate your account.
          
          Set Password: https://portal.auditfirm.com/account-access/change-password
          
          ${comments ? `Manager's Message:\n${comments}\n\n` : ''}
          
          Once you set your password, you'll have full access to all systems!
        `,
        priority: 'high',
        channels: ['email', 'sms', 'in-app']
      };

      await this.sendNotification(notification);
    } else {
      const notification: NotificationPayload = {
        recipient: {
          email: workflow.itAccountCreation?.officialEmail || '',
          name: workflow.newMemberName
        },
        subject: 'Account Approval - Action Required',
        message: `
          Hello ${workflow.newMemberName},
          
          Your manager has requested updates to your profile.
          
          Reason:
          ${comments}
          
          Please update your profile accordingly.
          
          Update Profile: https://portal.auditfirm.com/account-access/complete-profile
        `,
        priority: 'high',
        channels: ['email', 'in-app']
      };

      await this.sendNotification(notification);
    }
  }

  /**
   * Notify about account activation
   */
  static async notifyAccountActivated(workflow: AccountCreationWorkflow): Promise<void> {
    const notification: NotificationPayload = {
      recipient: {
        email: workflow.itAccountCreation?.officialEmail || '',
        name: workflow.newMemberName
      },
      subject: '🎉 Welcome to the Team - Account Activated!',
      message: `
        Welcome aboard, ${workflow.newMemberName}!
        
        Your account is now fully activated with all access permissions.
        
        🔓 You now have access to:
        - Team Dashboard
        - Project Management Tools
        - Document Management System
        - Communication Platforms
        - All assigned tools and resources
        
        🚀 Getting Started:
        1. Complete the welcome tour
        2. Meet your team members
        3. Review assigned projects
        4. Set up your workspace preferences
        
        📅 Upcoming:
        - Team introduction meeting: Check your calendar
        - Onboarding session with your manager
        - Training schedule will be shared soon
        
        If you have any questions, don't hesitate to reach out!
        
        Go to Dashboard: https://portal.auditfirm.com/dashboard
        
        We're thrilled to have you on the team!
      `,
      priority: 'high',
      channels: ['email', 'in-app']
    };

    await this.sendNotification(notification);

    // Notify team members
    await this.notifyTeamAboutNewMember(workflow);
  }

  /**
   * Notify manager about delays
   */
  private static async notifyManagerAboutDelay(
    workflow: AccountCreationWorkflow,
    delayType: string,
    hoursElapsed: number
  ): Promise<void> {
    const notification: NotificationPayload = {
      recipient: {
        email: 'manager@auditfirm.com', // TODO: Get actual manager email
        name: 'Manager'
      },
      subject: `Onboarding Delay - ${workflow.newMemberName}`,
      message: `
        The onboarding process for ${workflow.newMemberName} is delayed.
        
        Issue: ${delayType.replace('-', ' ')}
        Time Elapsed: ${hoursElapsed} hours
        
        Please follow up with the candidate if necessary.
        
        Track Progress: https://portal.auditfirm.com/manager/team
      `,
      priority: 'normal',
      channels: ['email', 'in-app']
    };

    await this.sendNotification(notification);
  }

  /**
   * Notify team about new member
   */
  private static async notifyTeamAboutNewMember(workflow: AccountCreationWorkflow): Promise<void> {
    // TODO: Get team members list
    const teamNotification: NotificationPayload = {
      recipient: {
        email: 'team@auditfirm.com',
        name: 'Team'
      },
      subject: `Welcome Our New Team Member - ${workflow.newMemberName}!`,
      message: `
        We're excited to announce that ${workflow.newMemberName} has joined our team!
        
        Position: ${workflow.request?.position}
        Department: ${workflow.request?.department}
        Start Date: ${workflow.request?.expectedStartDate ? new Date(workflow.request.expectedStartDate).toLocaleDateString() : 'TBD'}
        
        Please welcome them and help them get settled in!
      `,
      priority: 'low',
      channels: ['email', 'in-app']
    };

    await this.sendNotification(teamNotification);
  }

  /**
   * Send auto-reminders based on workflow step
   */
  static async sendAutoReminder(step: AccountCreationStep, hoursElapsed: number): Promise<void> {
    // Auto-reminder logic for each step
    const reminderThresholds = {
      'partner-approval': 24,
      'it-account-creation': 12,
      'profile-completion': 24,
      'it-verification': 24,
      'manager-final-approval': 24
    };

    if (hoursElapsed >= (reminderThresholds[step] || 24)) {
      console.log(`Sending auto-reminder for step: ${step}, elapsed: ${hoursElapsed} hours`);
      // TODO: Implement specific reminder logic
    }
  }

  /**
   * Core notification sending function
   */
  private static async sendNotification(payload: NotificationPayload): Promise<void> {
    try {
      // TODO: Replace with actual notification service API
      console.log('Sending notification:', payload);

      // Simulate API calls for different channels
      if (payload.channels.includes('email')) {
        // await fetch('/api/notifications/email', { ... });
      }
      if (payload.channels.includes('sms') && payload.recipient.phone) {
        // await fetch('/api/notifications/sms', { ... });
      }
      if (payload.channels.includes('in-app')) {
        // await fetch('/api/notifications/in-app', { ... });
      }

    } catch (error) {
      console.error('Failed to send notification:', error);
      throw error;
    }
  }
}

export default NotificationService;
