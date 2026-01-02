import { generateNotificationId } from './idGenerator';
import type { Notification } from '../types/firmManagement';

/**
 * Notification Service
 * Centralized service for creating and managing notifications across all firm management workflows
 */

class NotificationService {
  private notifications: Notification[] = [];
  private listeners: ((notifications: Notification[]) => void)[] = [];

  /**
   * Subscribe to notification updates
   */
  subscribe(listener: (notifications: Notification[]) => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  /**
   * Notify all subscribers of changes
   */
  private notifyListeners() {
    this.listeners.forEach(listener => listener([...this.notifications]));
  }

  /**
   * Add a new notification
   */
  addNotification(notification: Omit<Notification, 'id' | 'createdAt' | 'read'>) {
    const newNotification: Notification = {
      ...notification,
      id: generateNotificationId(),
      createdAt: new Date(),
      read: false
    };
    
    this.notifications.unshift(newNotification); // Add to beginning
    this.notifyListeners();
    return newNotification;
  }

  /**
   * Get all notifications for a user
   */
  getNotifications(userId: string, filter?: 'all' | 'unread' | 'action-required'): Notification[] {
    let filtered = this.notifications.filter(n => n.recipientId === userId);
    
    if (filter === 'unread') {
      filtered = filtered.filter(n => !n.read);
    } else if (filter === 'action-required') {
      filtered = filtered.filter(n => n.actionRequired);
    }
    
    return filtered;
  }

  /**
   * Mark notification as read
   */
  markAsRead(notificationId: string) {
    const notification = this.notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.read = true;
      this.notifyListeners();
    }
  }

  /**
   * Mark all notifications as read for a user
   */
  markAllAsRead(userId: string) {
    this.notifications
      .filter(n => n.recipientId === userId)
      .forEach(n => n.read = true);
    this.notifyListeners();
  }

  /**
   * Delete notification
   */
  deleteNotification(notificationId: string) {
    this.notifications = this.notifications.filter(n => n.id !== notificationId);
    this.notifyListeners();
  }

  /**
   * Get unread count for a user
   */
  getUnreadCount(userId: string): number {
    return this.notifications.filter(n => n.recipientId === userId && !n.read).length;
  }

  /**
   * Get action required count for a user
   */
  getActionRequiredCount(userId: string): number {
    return this.notifications.filter(n => n.recipientId === userId && n.actionRequired && !n.read).length;
  }

  // ============================================
  // Workflow-Specific Notification Creators
  // ============================================

  /**
   * Team Member Request - Notify Partner
   */
  notifyPartnerTeamMemberRequest(
    partnerId: string,
    requestId: string,
    memberName: string,
    role: string,
    requestedBy: string
  ) {
    return this.addNotification({
      type: 'approval',
      recipientId: partnerId,
      title: 'New Team Member Request',
      message: `${requestedBy} has requested approval for ${memberName} (${role})`,
      priority: 'medium',
      actionRequired: true,
      relatedEntityType: 'team-member-request',
      relatedEntityId: requestId
    });
  }

  /**
   * Team Member Approved - Notify Manager and New Member
   */
  notifyTeamMemberApproved(
    managerId: string,
    newMemberId: string,
    memberName: string,
    employeeId: string,
    temporaryPassword: string
  ) {
    // Notify manager
    this.addNotification({
      type: 'approval',
      recipientId: managerId,
      title: 'Team Member Request Approved',
      message: `${memberName} has been approved and credentials generated`,
      priority: 'low',
      actionRequired: false,
      relatedEntityType: 'team-member',
      relatedEntityId: newMemberId
    });

    // Notify new member
    return this.addNotification({
      type: 'system',
      recipientId: newMemberId,
      title: 'Welcome to the Team!',
      message: `Your account has been created. Employee ID: ${employeeId}. Temporary password: ${temporaryPassword}. Please complete your onboarding checklist.`,
      priority: 'high',
      actionRequired: true,
      relatedEntityType: 'onboarding',
      relatedEntityId: newMemberId
    });
  }

  /**
   * Team Member Rejected - Notify Manager
   */
  notifyTeamMemberRejected(
    managerId: string,
    memberName: string,
    reason: string
  ) {
    return this.addNotification({
      type: 'system',
      recipientId: managerId,
      title: 'Team Member Request Rejected',
      message: `Request for ${memberName} was rejected. Reason: ${reason}`,
      priority: 'medium',
      actionRequired: false,
      relatedEntityType: 'team-member-request',
      relatedEntityId: 'rejected'
    });
  }

  /**
   * Project Assignment - Notify Job Incharge
   */
  notifyProjectAssignment(
    jobInchargeId: string,
    projectId: string,
    projectName: string,
    assignedBy: string,
    deadline: Date
  ) {
    const daysUntilDeadline = Math.ceil((deadline.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    
    return this.addNotification({
      type: 'assignment',
      recipientId: jobInchargeId,
      title: 'New Project Assigned',
      message: `${assignedBy} assigned "${projectName}" to you. Deadline: ${deadline.toLocaleDateString()} (${daysUntilDeadline} days)`,
      priority: daysUntilDeadline <= 7 ? 'high' : 'medium',
      actionRequired: true,
      relatedEntityType: 'project',
      relatedEntityId: projectId
    });
  }

  /**
   * Project Accepted - Notify Manager
   */
  notifyProjectAccepted(
    managerId: string,
    projectId: string,
    projectName: string,
    jobInchargeName: string
  ) {
    return this.addNotification({
      type: 'approval',
      recipientId: managerId,
      title: 'Project Accepted',
      message: `${jobInchargeName} accepted "${projectName}" and will begin task breakdown`,
      priority: 'low',
      actionRequired: false,
      relatedEntityType: 'project',
      relatedEntityId: projectId
    });
  }

  /**
   * Project Declined - Notify Manager
   */
  notifyProjectDeclined(
    managerId: string,
    projectId: string,
    projectName: string,
    jobInchargeName: string,
    reason: string
  ) {
    return this.addNotification({
      type: 'system',
      recipientId: managerId,
      title: 'Project Declined',
      message: `${jobInchargeName} declined "${projectName}". Reason: ${reason}`,
      priority: 'high',
      actionRequired: true,
      relatedEntityType: 'project',
      relatedEntityId: projectId
    });
  }

  /**
   * Task Assignment - Notify Team Member
   */
  notifyTaskAssignment(
    teamMemberId: string,
    taskId: string,
    taskName: string,
    assignedBy: string,
    deadline: Date,
    priority: string
  ) {
    const daysUntilDeadline = Math.ceil((deadline.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    
    return this.addNotification({
      type: 'assignment',
      recipientId: teamMemberId,
      title: 'New Task Assigned',
      message: `${assignedBy} assigned "${taskName}" to you. Deadline: ${deadline.toLocaleDateString()}`,
      priority: priority === 'urgent' || daysUntilDeadline <= 2 ? 'urgent' : priority as any,
      actionRequired: true,
      relatedEntityType: 'task',
      relatedEntityId: taskId
    });
  }

  /**
   * Task Accepted - Notify Job Incharge
   */
  notifyTaskAccepted(
    jobInchargeId: string,
    taskId: string,
    taskName: string,
    teamMemberName: string
  ) {
    return this.addNotification({
      type: 'system',
      recipientId: jobInchargeId,
      title: 'Task Accepted',
      message: `${teamMemberName} accepted "${taskName}" and has started working`,
      priority: 'low',
      actionRequired: false,
      relatedEntityType: 'task',
      relatedEntityId: taskId
    });
  }

  /**
   * Task Declined - Notify Job Incharge
   */
  notifyTaskDeclined(
    jobInchargeId: string,
    taskId: string,
    taskName: string,
    teamMemberName: string,
    reason: string
  ) {
    return this.addNotification({
      type: 'system',
      recipientId: jobInchargeId,
      title: 'Task Declined',
      message: `${teamMemberName} declined "${taskName}". Reason: ${reason}`,
      priority: 'high',
      actionRequired: true,
      relatedEntityType: 'task',
      relatedEntityId: taskId
    });
  }

  /**
   * Task Clarification Requested - Notify Job Incharge
   */
  notifyTaskClarificationRequested(
    jobInchargeId: string,
    taskId: string,
    taskName: string,
    teamMemberName: string,
    clarification: string
  ) {
    return this.addNotification({
      type: 'system',
      recipientId: jobInchargeId,
      title: 'Clarification Requested',
      message: `${teamMemberName} requested clarification on "${taskName}": ${clarification}`,
      priority: 'medium',
      actionRequired: true,
      relatedEntityType: 'task',
      relatedEntityId: taskId
    });
  }

  /**
   * Work Submitted - Notify Job Incharge
   */
  notifyWorkSubmitted(
    jobInchargeId: string,
    taskId: string,
    taskName: string,
    teamMemberName: string,
    hoursSpent: number
  ) {
    return this.addNotification({
      type: 'review',
      recipientId: jobInchargeId,
      title: 'Work Submitted for Review',
      message: `${teamMemberName} submitted "${taskName}" (${hoursSpent}h spent). Please review.`,
      priority: 'medium',
      actionRequired: true,
      relatedEntityType: 'task',
      relatedEntityId: taskId
    });
  }

  /**
   * Work Approved - Notify Team Member
   */
  notifyWorkApproved(
    teamMemberId: string,
    taskId: string,
    taskName: string,
    reviewerName: string
  ) {
    return this.addNotification({
      type: 'approval',
      recipientId: teamMemberId,
      title: 'Work Approved',
      message: `${reviewerName} approved your work on "${taskName}". Great job!`,
      priority: 'low',
      actionRequired: false,
      relatedEntityType: 'task',
      relatedEntityId: taskId
    });
  }

  /**
   * Revision Requested - Notify Team Member
   */
  notifyRevisionRequested(
    teamMemberId: string,
    taskId: string,
    taskName: string,
    reviewerName: string,
    comments: string
  ) {
    return this.addNotification({
      type: 'review',
      recipientId: teamMemberId,
      title: 'Revision Requested',
      message: `${reviewerName} requested revisions on "${taskName}". Comments: ${comments}`,
      priority: 'high',
      actionRequired: true,
      relatedEntityType: 'task',
      relatedEntityId: taskId
    });
  }

  /**
   * Deadline Approaching - Notify Team Member
   */
  notifyDeadlineApproaching(
    teamMemberId: string,
    taskId: string,
    taskName: string,
    deadline: Date,
    daysLeft: number
  ) {
    return this.addNotification({
      type: 'deadline',
      recipientId: teamMemberId,
      title: 'Task Deadline Approaching',
      message: `"${taskName}" is due on ${deadline.toLocaleDateString()} (${daysLeft} days left)`,
      priority: daysLeft <= 1 ? 'urgent' : 'high',
      actionRequired: true,
      relatedEntityType: 'task',
      relatedEntityId: taskId
    });
  }

  /**
   * Task Overdue - Notify Team Member and Job Incharge
   */
  notifyTaskOverdue(
    teamMemberId: string,
    jobInchargeId: string,
    taskId: string,
    taskName: string,
    daysOverdue: number
  ) {
    // Notify team member
    this.addNotification({
      type: 'deadline',
      recipientId: teamMemberId,
      title: 'Task Overdue',
      message: `"${taskName}" is ${daysOverdue} days overdue. Please submit immediately.`,
      priority: 'urgent',
      actionRequired: true,
      relatedEntityType: 'task',
      relatedEntityId: taskId
    });

    // Notify job incharge
    return this.addNotification({
      type: 'deadline',
      recipientId: jobInchargeId,
      title: 'Overdue Task Alert',
      message: `Task "${taskName}" is ${daysOverdue} days overdue`,
      priority: 'urgent',
      actionRequired: true,
      relatedEntityType: 'task',
      relatedEntityId: taskId
    });
  }

  /**
   * Onboarding Checklist Complete - Notify Partner
   */
  notifyOnboardingComplete(
    partnerId: string,
    memberId: string,
    memberName: string
  ) {
    return this.addNotification({
      type: 'system',
      recipientId: partnerId,
      title: 'Onboarding Completed',
      message: `${memberName} completed their onboarding checklist and is ready for assignments`,
      priority: 'low',
      actionRequired: false,
      relatedEntityType: 'team-member',
      relatedEntityId: memberId
    });
  }
}

// Export singleton instance
export const notificationService = new NotificationService();
