import axios from 'axios';
import { PartnerDashboard, PendingApproval, QualityMetrics, ClientMeeting, ClientRelationship, FirmAnalytics, Administration } from '../types/partnerDashboard';

const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Partner Dashboard API Service
export const partnerApi = {
  // Get complete dashboard data
  getDashboard: async (): Promise<PartnerDashboard> => {
    const response = await api.get('/partner/dashboard');
    return response.data;
  },

  // Pending Approvals
  getApprovals: async (): Promise<PendingApproval[]> => {
    const response = await api.get('/partner/approvals');
    return response.data;
  },

  approveProject: async (projectId: string, comments?: string): Promise<void> => {
    await api.post(`/partner/approvals/${projectId}/approve`, { comments });
  },

  requestChanges: async (projectId: string, comments: string, changesRequired: string[]): Promise<void> => {
    await api.post(`/partner/approvals/${projectId}/request-changes`, {
      comments,
      changesRequired,
    });
  },

  escalateProject: async (projectId: string, reason: string): Promise<void> => {
    await api.post(`/partner/approvals/${projectId}/escalate`, { reason });
  },

  bulkApprove: async (projectIds: string[]): Promise<void> => {
    await api.post('/partner/approvals/bulk-approve', { projectIds });
  },

  // Quality Metrics
  getQualityMetrics: async (): Promise<QualityMetrics> => {
    const response = await api.get('/partner/quality-metrics');
    return response.data;
  },

  runQualityReport: async (): Promise<{ reportUrl: string }> => {
    const response = await api.post('/partner/quality/run-report');
    return response.data;
  },

  scheduleTraining: async (issueId: string, trainingDetails: {
    topic: string;
    attendees: string[];
    date: string;
  }): Promise<void> => {
    await api.post(`/partner/quality/schedule-training/${issueId}`, trainingDetails);
  },

  reviewStandards: async (): Promise<{ standardsLibraryUrl: string }> => {
    const response = await api.get('/partner/quality/standards');
    return response.data;
  },

  // Client Meetings
  getMeetings: async (): Promise<ClientMeeting[]> => {
    const response = await api.get('/partner/meetings');
    return response.data;
  },

  scheduleMeeting: async (meetingData: {
    clientId: string;
    date: string;
    time: string;
    duration: number;
    type: string;
    attendees: string[];
    agenda: string[];
  }): Promise<ClientMeeting> => {
    const response = await api.post('/partner/meetings', meetingData);
    return response.data;
  },

  joinMeeting: async (meetingId: string): Promise<{ meetingLink: string }> => {
    const response = await api.get(`/partner/meetings/${meetingId}/join`);
    return response.data;
  },

  reviewMeetingMaterials: async (meetingId: string): Promise<{ documents: any[] }> => {
    const response = await api.get(`/partner/meetings/${meetingId}/materials`);
    return response.data;
  },

  rescheduleMeeting: async (meetingId: string, newDate: string, newTime: string): Promise<void> => {
    await api.put(`/partner/meetings/${meetingId}/reschedule`, { newDate, newTime });
  },

  // Client Relationships
  getRelationships: async (): Promise<ClientRelationship[]> => {
    const response = await api.get('/partner/relationships');
    return response.data;
  },

  updateRelationship: async (clientId: string, updates: Partial<ClientRelationship>): Promise<void> => {
    await api.put(`/partner/relationships/${clientId}`, updates);
  },

  // Firm Analytics
  getAnalytics: async (period?: '6-months' | '12-months' | 'ytd'): Promise<FirmAnalytics> => {
    const response = await api.get('/partner/analytics', {
      params: { period: period || '6-months' },
    });
    return response.data;
  },

  exportReport: async (format: 'pdf' | 'excel' | 'png', data: FirmAnalytics): Promise<{ downloadUrl: string }> => {
    const response = await api.post('/partner/analytics/export', {
      format,
      data,
    });
    return response.data;
  },

  // Administration
  getAdministration: async (): Promise<Administration> => {
    const response = await api.get('/partner/administration');
    return response.data;
  },

  updateFirmSettings: async (settings: Administration['firmSettings']): Promise<void> => {
    await api.put('/partner/administration/firm-settings', settings);
  },

  approveUser: async (userId: string, role: string): Promise<void> => {
    await api.post(`/partner/administration/users/${userId}/approve`, { role });
  },

  rejectUser: async (userId: string, reason: string): Promise<void> => {
    await api.post(`/partner/administration/users/${userId}/reject`, { reason });
  },

  runComplianceCheck: async (): Promise<{ report: any }> => {
    const response = await api.post('/partner/administration/compliance/check');
    return response.data;
  },

  updateSubscription: async (planId: string): Promise<void> => {
    await api.put('/partner/administration/subscription', { planId });
  },

  updatePaymentMethod: async (paymentMethodId: string): Promise<void> => {
    await api.put('/partner/administration/payment-method', { paymentMethodId });
  },

  downloadInvoice: async (invoiceId: string): Promise<{ downloadUrl: string }> => {
    const response = await api.get(`/partner/administration/invoices/${invoiceId}/download`);
    return response.data;
  },

  // Quick Stats
  getQuickStats: async (): Promise<{
    pendingApprovals: number;
    upcomingMeetings: number;
    qualityIssues: number;
    complianceAlerts: number;
    revenueProgress: number;
    utilizationRate: number;
  }> => {
    const response = await api.get('/partner/quick-stats');
    return response.data;
  },
};

export default partnerApi;
