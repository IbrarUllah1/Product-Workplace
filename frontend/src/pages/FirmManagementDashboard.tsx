import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import { Users, TrendingUp, RefreshCw, AlertCircle } from 'lucide-react';
import { PartnerActionsBar } from '../components/partner/PartnerActionsBar';
import { FinalApprovalsDashboard } from '../components/partner/FinalApprovalsDashboard';
import { QualityReviewDashboard } from '../components/partner/QualityReviewDashboard';
import { ClientMeetingsPanel } from '../components/partner/ClientMeetingsPanel';
import { FirmAnalyticsDashboard } from '../components/partner/FirmAnalyticsDashboard';
import { AdministrationPanel } from '../components/partner/AdministrationPanel';
import { usePartnerDashboard } from '../hooks/usePartnerDashboard';
import { ApprovalAction, QualityIssue } from '../types/partnerDashboard';

type DashboardView = 'final-signoff' | 'review-quality' | 'team-overview' | 'financials' | 'compliance-check' | 'firm-analytics';

const FirmManagementDashboard: React.FC = () => {
  const [activeView, setActiveView] = useState<DashboardView>('final-signoff');
  const { dashboardData, loading, error, refreshing, refresh, actions } = usePartnerDashboard();

  // Handlers
  const handleActionClick = (action: string) => {
    setActiveView(action as DashboardView);
  };

  const handleApprove = async (action: ApprovalAction) => {
    const result = await actions.handleApprove(action.projectId, action.comments);
    alert(result.message);
  };

  const handleRequestChanges = async (action: ApprovalAction) => {
    const result = await actions.handleRequestChanges(action.projectId, action.comments || '', action.changesRequired || []);
    alert(result.message);
  };

  const handleEscalate = async (projectId: string) => {
    const result = await actions.handleEscalate(projectId, 'High risk - requires partner committee review');
    alert(result.message);
  };

  const handleRunQualityReport = async () => {
    const result = await actions.handleRunQualityReport();
    alert(result.message);
  };

  const handleScheduleTraining = async (issue: QualityIssue) => {
    const result = await actions.handleScheduleTraining(
      issue.id,
      issue.description,
      [issue.assignedTo || 'unassigned'],
      new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    );
    alert(result.message);
  };

  const handleReviewStandards = () => {
    alert('📖 Opening audit standards library...');
  };

  const handleScheduleMeeting = async (clientId: string) => {
    const result = await actions.handleScheduleMeeting(clientId, {
      date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: '10:00',
      duration: 60,
      type: 'planning',
      attendees: [],
      agenda: ['Discuss project status', 'Review findings'],
    });
    alert(result.message);
  };

  const handleJoinMeeting = async (meetingId: string) => {
    const result = await actions.handleJoinMeeting(meetingId);
    alert(result.message);
  };

  const handleReviewMaterials = (meetingId: string) => {
    alert(`📄 Opening materials for meeting: ${meetingId}`);
  };

  const handleRescheduleMeeting = (meetingId: string) => {
    alert(`📅 Rescheduling meeting: ${meetingId}`);
  };

  const handleExportReport = async (format: 'pdf' | 'excel' | 'png') => {
    if (!dashboardData) return;
    const result = await actions.handleExportReport(format, dashboardData.firmAnalytics);
    alert(result.message);
  };

  const handleUpdateFirmSettings = async (settings: any) => {
    const result = await actions.handleUpdateFirmSettings(settings);
    alert(result.message);
  };

  const handleApproveUser = async (userId: string) => {
    const result = await actions.handleApproveUser(userId, 'team-member');
    alert(result.message);
  };

  const handleRunComplianceCheck = async () => {
    const result = await actions.handleRunComplianceCheck();
    alert(result.message);
  };

  const handleUpdateSubscription = () => {
    alert('💳 Opening subscription upgrade options...');
  };

  // Loading state
  if (loading) {
    return (
      <Layout title="Partner Dashboard">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <RefreshCw className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Loading Partner Dashboard...</p>
          </div>
        </div>
      </Layout>
    );
  }

  // Error state
  if (error && !dashboardData) {
    return (
      <Layout title="Partner Dashboard">
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <p className="text-red-600 font-semibold mb-2">Failed to Load Dashboard</p>
            <p className="text-gray-600 mb-4">{error}</p>
            <button
              onClick={refresh}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  if (!dashboardData) return null;

  return (
    <Layout title="Partner Dashboard">
      {/* Refresh button */}
      <div className="flex justify-end mb-4">
        <button
          onClick={refresh}
          disabled={refreshing}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          {refreshing ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {/* Partner Actions Bar - Always Visible */}
      <PartnerActionsBar
        onActionClick={handleActionClick}
        pendingApprovals={dashboardData.quickStats.pendingApprovals}
        qualityIssues={dashboardData.quickStats.qualityIssues}
        complianceAlerts={dashboardData.quickStats.complianceAlerts}
      />

      {/* Dashboard Content */}
      <div className="p-6 space-y-6">
        {/* Final Sign-Off Section */}
        {activeView === 'final-signoff' && (
          <FinalApprovalsDashboard
            approvals={dashboardData.pendingApprovals}
            onApprove={handleApprove}
            onRequestChanges={handleRequestChanges}
            onEscalate={handleEscalate}
          />
        )}

        {/* Quality Review Section */}
        {activeView === 'review-quality' && (
          <QualityReviewDashboard
            metrics={dashboardData.qualityMetrics}
            onRunQualityReport={handleRunQualityReport}
            onScheduleTraining={handleScheduleTraining}
            onReviewStandards={handleReviewStandards}
          />
        )}

        {/* Team Overview Section */}
        {activeView === 'team-overview' && (
          <div className="bg-white rounded-xl border-2 border-gray-200 p-8 text-center">
            <Users className="w-16 h-16 text-purple-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Team Overview</h3>
            <p className="text-gray-600 mb-4">
              Comprehensive team performance metrics and capacity planning
            </p>
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">
                  {dashboardData.firmAnalytics.operational.teamUtilization}%
                </div>
                <div className="text-sm text-blue-700 mt-1">Team Utilization</div>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600">
                  {dashboardData.firmAnalytics.teamMetrics.totalMembers}
                </div>
                <div className="text-sm text-green-700 mt-1">Total Members</div>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600">
                  {dashboardData.firmAnalytics.operational.employeeSatisfaction}/5
                </div>
                <div className="text-sm text-purple-700 mt-1">Satisfaction</div>
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-6">
              See Team Utilization Heatmap in Firm Analytics section
            </p>
          </div>
        )}

        {/* Financials Section */}
        {activeView === 'financials' && (
          <div className="bg-white rounded-xl border-2 border-gray-200 p-8 text-center">
            <TrendingUp className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Financial Overview</h3>
            <div className="grid md:grid-cols-4 gap-4 mt-6">
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  ${(dashboardData.firmAnalytics.financial.revenueYTD / 1000000).toFixed(1)}M
                </div>
                <div className="text-sm text-green-700 mt-1">Revenue YTD</div>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {dashboardData.firmAnalytics.financial.profitMargin}%
                </div>
                <div className="text-sm text-blue-700 mt-1">Profit Margin</div>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {dashboardData.firmAnalytics.financial.realizationRate}%
                </div>
                <div className="text-sm text-purple-700 mt-1">Realization</div>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">
                  {dashboardData.firmAnalytics.financial.collectionPeriod}
                </div>
                <div className="text-sm text-orange-700 mt-1">Days Collection</div>
              </div>
            </div>
            <button
              onClick={() => setActiveView('firm-analytics')}
              className="mt-6 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              View Full Analytics
            </button>
          </div>
        )}

        {/* Compliance Check Section */}
        {activeView === 'compliance-check' && (
          <AdministrationPanel
            administration={dashboardData.administration}
            onUpdateFirmSettings={handleUpdateFirmSettings}
            onApproveUser={handleApproveUser}
            onRunComplianceCheck={handleRunComplianceCheck}
            onUpdateSubscription={handleUpdateSubscription}
          />
        )}

        {/* Firm Analytics Section */}
        {activeView === 'firm-analytics' && (
          <div className="space-y-6">
            <FirmAnalyticsDashboard
              analytics={dashboardData.firmAnalytics}
              onExportReport={handleExportReport}
            />
            
            <ClientMeetingsPanel
              meetings={dashboardData.upcomingMeetings}
              relationships={dashboardData.clientRelationships}
              onScheduleMeeting={handleScheduleMeeting}
              onJoinMeeting={handleJoinMeeting}
              onReviewMaterials={handleReviewMaterials}
              onRescheduleMeeting={handleRescheduleMeeting}
            />
          </div>
        )}
      </div>
    </Layout>
  );
};

export default FirmManagementDashboard;

