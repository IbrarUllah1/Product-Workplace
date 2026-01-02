import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import { useNavigate } from 'react-router-dom';
import {
  Building2, DollarSign, Users, Target,
  Calendar, Settings, Star, ArrowLeft,
  AlertCircle, BarChart3, Shield,
  Award, UserCheck, Briefcase, ClipboardCheck, FileSearch
} from 'lucide-react';
import { getMockPartnerDashboardFull } from '../services/mockPartnerDashboardFull';
import type { PartnerDashboardFull } from '../types/partnerDashboardFull';
import {
  OverviewTab,
  ApprovalsTab,
  FinancialsTab,
  ComplianceTab,
  StrategyTab,
  RightColumn,
  BottomSection,
} from '../components/partner/PartnerDashboardComponents';

type TabView = 'overview' | 'approvals' | 'financials' | 'compliance' | 'strategy';

const PartnerDashboardFull: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabView>('overview');
  const [dashboardData] = useState<PartnerDashboardFull>(getMockPartnerDashboardFull());
  const navigate = useNavigate();

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) return `$${(amount / 1000000).toFixed(1)}M`;
    if (amount >= 1000) return `$${(amount / 1000).toFixed(0)}K`;
    return `$${amount.toFixed(0)}`;
  };

  const getStatusColor = (status: 'exceeding' | 'meeting' | 'below') => {
    switch (status) {
      case 'exceeding': return 'text-green-600 bg-green-50';
      case 'meeting': return 'text-blue-600 bg-blue-50';
      case 'below': return 'text-yellow-600 bg-yellow-50';
    }
  };

  const getRiskColor = (risk: 'low' | 'medium' | 'high') => {
    switch (risk) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-red-600 bg-red-100';
    }
  };

  const getPriorityColor = (priority: 'critical' | 'high' | 'medium') => {
    switch (priority) {
      case 'critical': return 'border-l-4 border-red-600 bg-red-50';
      case 'high': return 'border-l-4 border-orange-600 bg-orange-50';
      case 'medium': return 'border-l-4 border-yellow-600 bg-yellow-50';
    }
  };

  const getUtilizationColor = (status: 'optimal' | 'high' | 'critical' | 'low') => {
    switch (status) {
      case 'optimal': return 'bg-green-100 text-green-800';
      case 'high': return 'bg-yellow-100 text-yellow-800';
      case 'critical': return 'bg-red-100 text-red-800';
      case 'low': return 'bg-purple-100 text-purple-800';
    }
  };

  return (
    <Layout title="Partner Dashboard">
      {/* Top Navigation Bar */}
      <div className="mb-6 flex items-center justify-between bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft size={20} />
            <span>Back to Firm Overview</span>
          </button>
          <div className="h-6 w-px bg-gray-300"></div>
          <div className="flex items-center gap-2 font-bold text-xl">
            <Building2 className="text-blue-600" size={24} />
            <span>PARTNER DASHBOARD</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
            <Star size={18} />
            Favorites
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
            <Settings size={18} />
            Settings
          </button>
          <div className="flex items-center gap-3 px-4 py-2 bg-blue-50 rounded-lg">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
              JS
            </div>
            <div>
              <div className="font-semibold">John Smith</div>
              <div className="text-sm text-gray-600">Partner</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Layout */}
      <div className="grid grid-cols-12 gap-6">
        {/* LEFT COLUMN (30%) - FIRM OVERVIEW */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
          {/* 1. FIRM HEALTH METRICS */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Building2 className="text-blue-600" size={24} />
                <h2 className="font-bold text-lg">{dashboardData.firmOverview.name}</h2>
              </div>
              <p className="text-sm text-gray-600">
                Est. {dashboardData.firmOverview.established} • {dashboardData.firmOverview.employees} Employees • {dashboardData.firmOverview.offices} Offices
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-blue-50 p-3 rounded-lg">
                <div className="text-xs text-gray-600 mb-1">Active Clients</div>
                <div className="text-2xl font-bold text-blue-600">{dashboardData.firmOverview.activeClients}</div>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <div className="text-xs text-gray-600 mb-1">Active Projects</div>
                <div className="text-2xl font-bold text-green-600">{dashboardData.firmOverview.activeProjects}</div>
              </div>
              <div className="bg-purple-50 p-3 rounded-lg">
                <div className="text-xs text-gray-600 mb-1">YTD Revenue</div>
                <div className="text-2xl font-bold text-purple-600">{formatCurrency(dashboardData.firmOverview.ytdRevenue)}</div>
              </div>
              <div className="bg-orange-50 p-3 rounded-lg">
                <div className="text-xs text-gray-600 mb-1">Profit Margin</div>
                <div className="text-2xl font-bold text-orange-600">{dashboardData.firmOverview.profitMargin}%</div>
              </div>
              <div className="bg-cyan-50 p-3 rounded-lg">
                <div className="text-xs text-gray-600 mb-1">Realization</div>
                <div className="text-2xl font-bold text-cyan-600">{dashboardData.firmOverview.realizationRate}%</div>
              </div>
              <div className="bg-indigo-50 p-3 rounded-lg">
                <div className="text-xs text-gray-600 mb-1">Collection Days</div>
                <div className="text-2xl font-bold text-indigo-600">{dashboardData.firmOverview.collectionDays}</div>
              </div>
            </div>
          </div>

          {/* 2. URGENT PARTNER ACTIONS */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="text-red-600" size={20} />
              <h3 className="font-bold">URGENT PARTNER ACTIONS ({dashboardData.urgentActions.length})</h3>
            </div>

            <div className="space-y-3">
              {dashboardData.urgentActions.map((action) => (
                <div key={action.id} className={`p-3 rounded-lg ${getPriorityColor(action.priority)}`}>
                  <div className="font-semibold text-sm mb-1">{action.title}</div>
                  <div className="text-sm text-gray-700 mb-2 whitespace-pre-line">{action.description}</div>
                  {action.details && (
                    <div className="text-xs text-gray-600 mb-2">{action.details}</div>
                  )}
                  <div className="flex gap-2">
                    {action.actions.map((btn, idx) => (
                      <button
                        key={idx}
                        className={`px-3 py-1 text-xs rounded ${
                          btn.variant === 'danger'
                            ? 'bg-red-600 text-white hover:bg-red-700'
                            : btn.variant === 'primary'
                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                            : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. KEY FIRM DATES */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="text-blue-600" size={20} />
              <h3 className="font-bold">KEY DATES & DEADLINES</h3>
            </div>

            <div className="space-y-2">
              {dashboardData.keyDates.map((date, idx) => (
                <div key={idx} className="flex items-start gap-2 text-sm">
                  <div className={`font-semibold min-w-[60px] ${date.priority === 'high' ? 'text-red-600' : 'text-gray-600'}`}>
                    {date.date}:
                  </div>
                  <div className="text-gray-700">{date.event}</div>
                </div>
              ))}
            </div>
          </div>
          {/* 4. ACCESS ALL DASHBOARDS */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg shadow-sm border border-blue-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="text-blue-600" size={20} />
              <h3 className="font-bold">ACCESS ALL DASHBOARDS</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              As a Partner, you have full access to view all team member dashboards
            </p>

            <div className="space-y-2">
              <button
                onClick={() => navigate('/team-member-dashboard')}
                className="w-full flex items-center gap-3 p-3 bg-white hover:bg-blue-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-all"
              >
                <UserCheck className="text-cyan-600" size={18} />
                <span className="font-medium text-sm">Team Member Dashboard</span>
              </button>
              
              <button
                onClick={() => navigate('/manager-dashboard')}
                className="w-full flex items-center gap-3 p-3 bg-white hover:bg-blue-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-all"
              >
                <Shield className="text-blue-600" size={18} />
                <span className="font-medium text-sm">Manager Dashboard</span>
              </button>
              
              <button
                onClick={() => navigate('/job-incharge-dashboard')}
                className="w-full flex items-center gap-3 p-3 bg-white hover:bg-blue-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-all"
              >
                <Briefcase className="text-indigo-600" size={18} />
                <span className="font-medium text-sm">Job Incharge Dashboard</span>
              </button>
              
              <button
                onClick={() => navigate('/internal-auditor-dashboard')}
                className="w-full flex items-center gap-3 p-3 bg-white hover:bg-blue-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-all"
              >
                <ClipboardCheck className="text-green-600" size={18} />
                <span className="font-medium text-sm">Internal Auditor Dashboard</span>
              </button>
              
              <button
                onClick={() => navigate('/external-reviewer-dashboard')}
                className="w-full flex items-center gap-3 p-3 bg-white hover:bg-blue-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-all"
              >
                <FileSearch className="text-purple-600" size={18} />
                <span className="font-medium text-sm">External Reviewer Dashboard</span>
              </button>
            </div>
          </div>
          {/* 4. QUICK FIRM ACTIONS */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Target className="text-green-600" size={20} />
              <h3 className="font-bold">QUICK FIRM ACTIONS</h3>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {[
                { icon: Users, label: 'Add New Partner', color: 'blue' },
                { icon: DollarSign, label: 'View Financial Reports', color: 'green' },
                { icon: Users, label: 'Review All Teams', color: 'purple' },
                { icon: Shield, label: 'Compliance Check', color: 'red' },
                { icon: BarChart3, label: 'Firm Analytics', color: 'indigo' },
                { icon: Target, label: 'Strategic Planning', color: 'orange' },
                { icon: Building2, label: 'Office Management', color: 'cyan' },
                { icon: Award, label: 'Set Quarterly Goals', color: 'pink' },
              ].map((action, idx) => {
                const Icon = action.icon;
                return (
                  <button
                    key={idx}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors"
                  >
                    <Icon size={16} className={`text-${action.color}-600`} />
                    {action.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* CENTER COLUMN (50%) - CORE PARTNER FUNCTIONS */}
        <div className="col-span-12 lg:col-span-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            {/* Tabbed Interface */}
            <div className="border-b border-gray-200">
              <div className="flex">
                {[
                  { id: 'overview', label: 'OVERVIEW' },
                  { id: 'approvals', label: 'APPROVALS', badge: dashboardData.approvals.pendingProjects.length },
                  { id: 'financials', label: 'FINANCIALS' },
                  { id: 'compliance', label: 'COMPLIANCE', badge: dashboardData.compliance.issues.length },
                  { id: 'strategy', label: 'STRATEGY' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as TabView)}
                    className={`flex-1 px-4 py-3 font-semibold text-sm relative ${
                      activeTab === tab.id
                        ? 'text-blue-600 border-b-2 border-blue-600'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    {tab.label}
                    {tab.badge && (
                      <span className="ml-2 px-2 py-0.5 text-xs bg-red-600 text-white rounded-full">
                        {tab.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content - Will continue in next part */}
            <div className="p-6">
              {activeTab === 'overview' && (
                <OverviewTab dashboardData={dashboardData} formatCurrency={formatCurrency} getUtilizationColor={getUtilizationColor} />
              )}
              {activeTab === 'approvals' && (
                <ApprovalsTab dashboardData={dashboardData} getRiskColor={getRiskColor} formatCurrency={formatCurrency} />
              )}
              {activeTab === 'financials' && (
                <FinancialsTab dashboardData={dashboardData} formatCurrency={formatCurrency} getStatusColor={getStatusColor} />
              )}
              {activeTab === 'compliance' && (
                <ComplianceTab dashboardData={dashboardData} />
              )}
              {activeTab === 'strategy' && (
                <StrategyTab dashboardData={dashboardData} formatCurrency={formatCurrency} />
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (20%) - PARTNER TOOLS & ALERTS */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
          <RightColumn dashboardData={dashboardData} />
        </div>
      </div>

      {/* Bottom Section - Firm Administration */}
      <div className="mt-6">
        <BottomSection dashboardData={dashboardData} formatCurrency={formatCurrency} />
      </div>
    </Layout>
  );
};

export default PartnerDashboardFull;
