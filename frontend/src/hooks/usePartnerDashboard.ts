import { useState, useEffect, useCallback } from 'react';
import { PartnerDashboard, FirmAnalytics, Administration } from '../types/partnerDashboard';
import { partnerApi } from '../services/partnerApi';
import { getMockPartnerDashboard } from '../services/mockPartnerData';

// Toggle between mock and real API
const USE_MOCK_DATA = (import.meta as any).env?.VITE_USE_MOCK_DATA === 'true';

export const usePartnerDashboard = () => {
  const [dashboardData, setDashboardData] = useState<PartnerDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch dashboard data
  const fetchDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      if (USE_MOCK_DATA) {
        // Use mock data for development
        const mockData = getMockPartnerDashboard();
        setDashboardData(mockData);
      } else {
        // Use real API
        const data = await partnerApi.getDashboard();
        setDashboardData(data);
      }
    } catch (err: any) {
      console.error('Failed to fetch dashboard data:', err);
      setError(err.response?.data?.message || 'Failed to load dashboard data');
      
      // Fallback to mock data on error
      if (!USE_MOCK_DATA) {
        console.warn('Falling back to mock data due to API error');
        const mockData = getMockPartnerDashboard();
        setDashboardData(mockData);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Refresh dashboard data
  const refresh = useCallback(async () => {
    setRefreshing(true);
    await fetchDashboard();
    setRefreshing(false);
  }, [fetchDashboard]);

  // Initial load
  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  // Approval actions
  const handleApprove = useCallback(async (projectId: string, comments?: string) => {
    try {
      if (!USE_MOCK_DATA) {
        await partnerApi.approveProject(projectId, comments);
      }
      
      // Update local state
      setDashboardData(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          pendingApprovals: prev.pendingApprovals.filter(a => a.projectId !== projectId),
          quickStats: {
            ...prev.quickStats,
            pendingApprovals: prev.quickStats.pendingApprovals - 1,
          },
        };
      });

      return { success: true, message: `✅ Project ${projectId} approved successfully!` };
    } catch (err: any) {
      console.error('Failed to approve project:', err);
      return { success: false, message: err.response?.data?.message || 'Failed to approve project' };
    }
  }, []);

  const handleRequestChanges = useCallback(async (projectId: string, comments: string, changesRequired: string[]) => {
    try {
      if (!USE_MOCK_DATA) {
        await partnerApi.requestChanges(projectId, comments, changesRequired);
      }

      // Update local state
      setDashboardData(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          pendingApprovals: prev.pendingApprovals.map(a =>
            a.projectId === projectId
              ? { ...a, changesRequested: true }
              : a
          ),
        };
      });

      return { success: true, message: `📝 Change request sent for project ${projectId}` };
    } catch (err: any) {
      console.error('Failed to request changes:', err);
      return { success: false, message: err.response?.data?.message || 'Failed to request changes' };
    }
  }, []);

  const handleEscalate = useCallback(async (projectId: string, reason: string) => {
    try {
      if (!USE_MOCK_DATA) {
        await partnerApi.escalateProject(projectId, reason);
      }

      // Update local state
      setDashboardData(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          pendingApprovals: prev.pendingApprovals.filter(a => a.projectId !== projectId),
          quickStats: {
            ...prev.quickStats,
            pendingApprovals: prev.quickStats.pendingApprovals - 1,
          },
        };
      });

      return { success: true, message: `⚠️ Project ${projectId} escalated to committee` };
    } catch (err: any) {
      console.error('Failed to escalate project:', err);
      return { success: false, message: err.response?.data?.message || 'Failed to escalate project' };
    }
  }, []);

  // Quality actions
  const handleRunQualityReport = useCallback(async () => {
    try {
      if (!USE_MOCK_DATA) {
        const result = await partnerApi.runQualityReport();
        return { success: true, message: '📊 Quality report generated', data: result };
      }
      return { success: true, message: '📊 Generating comprehensive quality report...' };
    } catch (err: any) {
      console.error('Failed to run quality report:', err);
      return { success: false, message: err.response?.data?.message || 'Failed to generate report' };
    }
  }, []);

  const handleScheduleTraining = useCallback(async (issueId: string, topic: string, attendees: string[], date: string) => {
    try {
      if (!USE_MOCK_DATA) {
        await partnerApi.scheduleTraining(issueId, { topic, attendees, date });
      }
      return { success: true, message: `📅 Training scheduled: ${topic}` };
    } catch (err: any) {
      console.error('Failed to schedule training:', err);
      return { success: false, message: err.response?.data?.message || 'Failed to schedule training' };
    }
  }, []);

  // Meeting actions
  const handleScheduleMeeting = useCallback(async (clientId: string, meetingData: any) => {
    try {
      if (!USE_MOCK_DATA) {
        const newMeeting = await partnerApi.scheduleMeeting({ clientId, ...meetingData });
        
        // Update local state
        setDashboardData(prev => {
          if (!prev) return prev;
          return {
            ...prev,
            upcomingMeetings: [...prev.upcomingMeetings, newMeeting],
            quickStats: {
              ...prev.quickStats,
              upcomingMeetings: prev.quickStats.upcomingMeetings + 1,
            },
          };
        });
      }
      return { success: true, message: `📅 Meeting scheduled with client ${clientId}` };
    } catch (err: any) {
      console.error('Failed to schedule meeting:', err);
      return { success: false, message: err.response?.data?.message || 'Failed to schedule meeting' };
    }
  }, []);

  const handleJoinMeeting = useCallback(async (meetingId: string) => {
    try {
      if (!USE_MOCK_DATA) {
        const result = await partnerApi.joinMeeting(meetingId);
        window.open(result.meetingLink, '_blank');
        return { success: true, message: '🎥 Opening meeting link...' };
      }
      return { success: true, message: `🎥 Joining meeting: ${meetingId}` };
    } catch (err: any) {
      console.error('Failed to join meeting:', err);
      return { success: false, message: err.response?.data?.message || 'Failed to join meeting' };
    }
  }, []);

  // Analytics actions
  const handleExportReport = useCallback(async (format: 'pdf' | 'excel' | 'png', analytics: FirmAnalytics) => {
    try {
      if (!USE_MOCK_DATA) {
        const result = await partnerApi.exportReport(format, analytics);
        window.open(result.downloadUrl, '_blank');
        return { success: true, message: `📥 Downloading ${format.toUpperCase()} report...` };
      }
      return { success: true, message: `📥 Exporting analytics report as ${format.toUpperCase()}...` };
    } catch (err: any) {
      console.error('Failed to export report:', err);
      return { success: false, message: err.response?.data?.message || 'Failed to export report' };
    }
  }, []);

  // Administration actions
  const handleUpdateFirmSettings = useCallback(async (settings: Administration['firmSettings']) => {
    try {
      if (!USE_MOCK_DATA) {
        await partnerApi.updateFirmSettings(settings);
      }

      // Update local state
      setDashboardData(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          administration: {
            ...prev.administration,
            firmSettings: settings,
          },
        };
      });

      return { success: true, message: '✅ Firm settings updated successfully!' };
    } catch (err: any) {
      console.error('Failed to update firm settings:', err);
      return { success: false, message: err.response?.data?.message || 'Failed to update settings' };
    }
  }, []);

  const handleApproveUser = useCallback(async (userId: string, role: string) => {
    try {
      if (!USE_MOCK_DATA) {
        await partnerApi.approveUser(userId, role);
      }

      // Update local state
      setDashboardData(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          administration: {
            ...prev.administration,
            userManagement: {
              ...prev.administration.userManagement,
              pendingApprovals: prev.administration.userManagement.pendingApprovals.filter(u => u.userId !== userId),
              activeUsers: prev.administration.userManagement.activeUsers + 1,
            },
          },
        };
      });

      return { success: true, message: `✅ User ${userId} approved!` };
    } catch (err: any) {
      console.error('Failed to approve user:', err);
      return { success: false, message: err.response?.data?.message || 'Failed to approve user' };
    }
  }, []);

  const handleRunComplianceCheck = useCallback(async () => {
    try {
      if (!USE_MOCK_DATA) {
        const result = await partnerApi.runComplianceCheck();
        return { success: true, message: '🔍 Compliance check completed', data: result };
      }
      return { success: true, message: '🔍 Running comprehensive compliance check...' };
    } catch (err: any) {
      console.error('Failed to run compliance check:', err);
      return { success: false, message: err.response?.data?.message || 'Failed to run compliance check' };
    }
  }, []);

  return {
    dashboardData,
    loading,
    error,
    refreshing,
    refresh,
    actions: {
      handleApprove,
      handleRequestChanges,
      handleEscalate,
      handleRunQualityReport,
      handleScheduleTraining,
      handleScheduleMeeting,
      handleJoinMeeting,
      handleExportReport,
      handleUpdateFirmSettings,
      handleApproveUser,
      handleRunComplianceCheck,
    },
  };
};

export default usePartnerDashboard;
