// Unique ID Generation System for Firm Management

/**
 * Employee ID Format: AUD-2025-001
 * Department-Year-Sequential
 */
export const generateEmployeeId = (department: 'audit' | 'tax' | 'advisory' | 'quality', year: number = new Date().getFullYear()): string => {
  const deptCodes = {
    'audit': 'AUD',
    'tax': 'TAX',
    'advisory': 'ADY',
    'quality': 'QC'
  };
  
  // In production, this would query the database for the next sequential number
  const sequential = Math.floor(Math.random() * 999) + 1;
  const sequentialStr = sequential.toString().padStart(3, '0');
  
  return `${deptCodes[department]}-${year}-${sequentialStr}`;
};

/**
 * Project ID Format: ABC-2025-Q4-AUD-001
 * ClientCode-Year-Period-Type-Sequential
 */
export const generateProjectId = (
  clientCode: string,
  period: string,
  auditType: 'AUD' | 'TAX' | 'ADY' | 'REV',
  year: number = new Date().getFullYear()
): string => {
  const sequential = Math.floor(Math.random() * 999) + 1;
  const sequentialStr = sequential.toString().padStart(3, '0');
  
  return `${clientCode.toUpperCase()}-${year}-${period}-${auditType}-${sequentialStr}`;
};

/**
 * Task ID Format: TASK-2025-12-001
 * TASK-Year-Month-Sequential
 */
export const generateTaskId = (year: number = new Date().getFullYear(), month: number = new Date().getMonth() + 1): string => {
  const sequential = Math.floor(Math.random() * 9999) + 1;
  const sequentialStr = sequential.toString().padStart(4, '0');
  const monthStr = month.toString().padStart(2, '0');
  
  return `TASK-${year}-${monthStr}-${sequentialStr}`;
};

/**
 * Generate temporary password for new members
 */
export const generateTemporaryPassword = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%';
  let password = '';
  for (let i = 0; i < 12; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
};

/**
 * Notification ID Format: NOTIF-timestamp
 */
export const generateNotificationId = (): string => {
  return `NOTIF-${Date.now()}`;
};
