// Account Creation Service - IT Admin Functions

import type { ITAccountCreation, NewMemberRequest } from '../types/accountAccess';

export class AccountCreationService {
  /**
   * Generate unique employee ID based on department and timestamp
   */
  static generateEmployeeId(department: string): string {
    const deptCode = department.substring(0, 3).toUpperCase();
    const year = new Date().getFullYear();
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 100).toString().padStart(2, '0');
    
    return `${deptCode}${year}${timestamp}${random}`;
  }

  /**
   * Generate official work email from full name
   */
  static generateWorkEmail(fullName: string, domain: string = 'auditfirm.com'): string {
    const nameParts = fullName.toLowerCase().trim().split(' ');
    
    if (nameParts.length === 1) {
      return `${nameParts[0]}@${domain}`;
    }
    
    // Format: first.last@domain or first.middle.last@domain
    const email = nameParts.join('.').replace(/[^a-z.]/g, '');
    return `${email}@${domain}`;
  }

  /**
   * Generate secure temporary password
   * Requirements: 12+ chars, uppercase, lowercase, number, special char
   */
  static generateTemporaryPassword(length: number = 12): string {
    const uppercase = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
    const lowercase = 'abcdefghjkmnpqrstuvwxyz';
    const numbers = '23456789';
    const special = '!@#$%^&*';
    
    const allChars = uppercase + lowercase + numbers + special;
    
    let password = '';
    
    // Ensure at least one of each type
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += special[Math.floor(Math.random() * special.length)];
    
    // Fill remaining characters
    for (let i = password.length; i < length; i++) {
      password += allChars[Math.floor(Math.random() * allChars.length)];
    }
    
    // Shuffle the password
    return password.split('').sort(() => Math.random() - 0.5).join('');
  }

  /**
   * Calculate password expiry date (default 7 days)
   */
  static calculatePasswordExpiry(days: number = 7): Date {
    const expiry = new Date();
    expiry.setDate(expiry.getDate() + days);
    return expiry;
  }

  /**
   * Create complete IT account with credentials
   */
  static async createAccount(request: NewMemberRequest): Promise<ITAccountCreation> {
    const employeeId = this.generateEmployeeId(request.department);
    const officialEmail = this.generateWorkEmail(request.fullName);
    const temporaryPassword = this.generateTemporaryPassword();
    const passwordExpiresAt = this.calculatePasswordExpiry();

    const accountData: ITAccountCreation = {
      requestId: request.id,
      employeeId,
      officialEmail,
      temporaryPassword,
      passwordExpiresAt,
      systemAccess: {
        portal: true,
        email: true,
        tools: this.getDefaultTools(request.position)
      },
      createdBy: 'IT Admin', // TODO: Get from auth context
      createdAt: new Date(),
      credentialsSent: false
    };

    return accountData;
  }

  /**
   * Get default tool access based on position level
   */
  private static getDefaultTools(position: string): string[] {
    const toolMap: Record<string, string[]> = {
      junior: ['Basic Audit Tools', 'Document Viewer', 'Time Tracker'],
      auditor: ['Audit Management System', 'Document Manager', 'Time Tracker', 'Report Builder'],
      senior: ['Audit Management System', 'Advanced Analytics', 'Document Manager', 'Time Tracker', 'Report Builder', 'Team Dashboard'],
      specialist: ['Specialized Tools', 'Advanced Analytics', 'Audit Management System', 'Document Manager', 'Report Builder'],
      manager: ['All Tools', 'Team Management', 'Budget Control', 'Client Portal', 'Advanced Analytics', 'Admin Dashboard']
    };

    return toolMap[position.toLowerCase()] || toolMap.junior;
  }

  /**
   * Send credentials via email and SMS
   */
  static async sendCredentials(
    email: string,
    phone: string,
    employeeId: string,
    temporaryPassword: string,
    expiryDate: Date
  ): Promise<boolean> {
    try {
      // TODO: Implement actual email/SMS service integration
      const emailPayload = {
        to: email,
        subject: 'Welcome to Audit Firm - Account Credentials',
        body: `
          Welcome to Audit Firm!
          
          Your account has been created successfully.
          
          Login Credentials:
          - Employee ID: ${employeeId}
          - Temporary Password: ${temporaryPassword}
          - Login Portal: https://portal.auditfirm.com
          
          Important:
          - Your temporary password expires on ${expiryDate.toLocaleDateString()}
          - You will be required to change your password on first login
          - Please complete your profile after logging in
          
          If you have any questions, contact IT Support at it-support@auditfirm.com
          
          Best regards,
          IT Administration Team
        `
      };

      const smsPayload = {
        to: phone,
        message: `Welcome to Audit Firm! Your Employee ID: ${employeeId}. Check your email for login details. Password expires: ${expiryDate.toLocaleDateString()}`
      };

      // Simulate API calls
      console.log('Sending email:', emailPayload);
      console.log('Sending SMS:', smsPayload);

      // TODO: Replace with actual API calls
      // await fetch('/api/notifications/email', { method: 'POST', body: JSON.stringify(emailPayload) });
      // await fetch('/api/notifications/sms', { method: 'POST', body: JSON.stringify(smsPayload) });

      return true;
    } catch (error) {
      console.error('Failed to send credentials:', error);
      return false;
    }
  }

  /**
   * Regenerate expired temporary password
   */
  static async regeneratePassword(employeeId: string, extendHours: number = 24): Promise<{
    newPassword: string;
    newExpiry: Date;
  }> {
    const newPassword = this.generateTemporaryPassword();
    const newExpiry = new Date();
    newExpiry.setHours(newExpiry.getHours() + extendHours);

    // TODO: Update database with new password
    console.log(`Password regenerated for ${employeeId}`);

    return { newPassword, newExpiry };
  }

  /**
   * Validate password strength
   */
  static validatePasswordStrength(password: string): {
    isValid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];

    if (password.length < 12) {
      errors.push('Password must be at least 12 characters long');
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter');
    }
    if (!/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter');
    }
    if (!/[0-9]/.test(password)) {
      errors.push('Password must contain at least one number');
    }
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      errors.push('Password must contain at least one special character');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Check if temporary password is expired
   */
  static isPasswordExpired(expiryDate: Date): boolean {
    return new Date() > new Date(expiryDate);
  }

  /**
   * Get remaining time before password expires
   */
  static getPasswordExpiryTime(expiryDate: Date): {
    hours: number;
    minutes: number;
    isExpired: boolean;
  } {
    const now = new Date();
    const expiry = new Date(expiryDate);
    const diff = expiry.getTime() - now.getTime();

    if (diff <= 0) {
      return { hours: 0, minutes: 0, isExpired: true };
    }

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    return { hours, minutes, isExpired: false };
  }
}

export default AccountCreationService;
