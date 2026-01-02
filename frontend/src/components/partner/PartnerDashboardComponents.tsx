import React from 'react';
import {
  TrendingUp, ArrowUp, ArrowDown, Minus, AlertCircle, CheckCircle,
  Clock, Users, Target, DollarSign, Shield, Award, Briefcase, BarChart3,
  Phone, Mail, Calendar, Bell, AlertTriangle, Settings
} from 'lucide-react';
import type { PartnerDashboardFull } from '../../types/partnerDashboardFull';

// OVERVIEW TAB COMPONENT
export const OverviewTab: React.FC<{
  dashboardData: PartnerDashboardFull;
  formatCurrency: (amount: number) => string;
  getUtilizationColor: (status: 'optimal' | 'high' | 'critical' | 'low') => string;
}> = ({ dashboardData, formatCurrency, getUtilizationColor }) => {
  return (
    <div className="space-y-6">
      {/* Revenue Trend Chart */}
      <div>
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <TrendingUp className="text-green-600" size={20} />
          6-MONTH REVENUE TREND
        </h3>
        <div className="space-y-2">
          {dashboardData.financials.revenueData.map((data) => (
            <div key={data.month} className="flex items-center gap-3">
              <div className="w-16 text-sm font-medium text-gray-600">{data.month}</div>
              <div className="flex-1 bg-gray-200 rounded-full h-8 relative overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    data.amount >= data.target ? 'bg-green-500' : 'bg-yellow-500'
                  }`}
                  style={{ width: `${(data.amount / 600000) * 100}%` }}
                ></div>
                <div className="absolute inset-0 flex items-center px-3 text-xs font-semibold text-gray-800">
                  {formatCurrency(data.amount)} {data.amount >= data.target ? '✓' : ''}
                </div>
              </div>
              <div className="w-24 text-xs text-gray-600">Target: {formatCurrency(data.target)}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Team Utilization Heatmap */}
      <div>
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Users className="text-blue-600" size={20} />
          TEAM UTILIZATION HEATMAP
        </h3>
        <div className="grid grid-cols-4 gap-3 mb-3">
          <div className="text-center p-2 bg-green-50 rounded">
            <div className="text-2xl font-bold text-green-600">{dashboardData.teamUtilization.optimal}</div>
            <div className="text-xs text-gray-600">Optimal</div>
          </div>
          <div className="text-center p-2 bg-yellow-50 rounded">
            <div className="text-2xl font-bold text-yellow-600">{dashboardData.teamUtilization.high}</div>
            <div className="text-xs text-gray-600">High</div>
          </div>
          <div className="text-center p-2 bg-red-50 rounded">
            <div className="text-2xl font-bold text-red-600">{dashboardData.teamUtilization.critical}</div>
            <div className="text-xs text-gray-600">Critical</div>
          </div>
          <div className="text-center p-2 bg-purple-50 rounded">
            <div className="text-2xl font-bold text-purple-600">{dashboardData.teamUtilization.low}</div>
            <div className="text-xs text-gray-600">Low</div>
          </div>
        </div>
        <div className="space-y-2">
          {dashboardData.teamUtilization.members.map((member) => (
            <div key={member.id} className="flex items-center gap-3">
              <div className="w-32 text-sm font-medium text-gray-700">{member.name}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-6 overflow-hidden">
                    <div
                      className={`h-full ${getUtilizationColor(member.status)}`}
                      style={{ width: `${member.utilization}%` }}
                    ></div>
                  </div>
                  <div className="w-12 text-sm font-semibold">{member.utilization}%</div>
                </div>
              </div>
              <div className="w-32 text-xs text-gray-600">{member.projects} projects</div>
            </div>
          ))}
        </div>
      </div>

      {/* Client Portfolio Health */}
      <div>
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Target className="text-purple-600" size={20} />
          CLIENT PORTFOLIO HEALTH
        </h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-green-50 rounded-lg border-2 border-green-200">
            <div className="text-3xl font-bold text-green-600 mb-2">{dashboardData.clientPortfolio.green}</div>
            <div className="text-sm font-medium text-gray-700">GREEN</div>
            <div className="text-xs text-gray-600">Profitable & Low Risk</div>
          </div>
          <div className="text-center p-4 bg-yellow-50 rounded-lg border-2 border-yellow-200">
            <div className="text-3xl font-bold text-yellow-600 mb-2">{dashboardData.clientPortfolio.yellow}</div>
            <div className="text-sm font-medium text-gray-700">YELLOW</div>
            <div className="text-xs text-gray-600">Moderate Issues</div>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-lg border-2 border-red-200">
            <div className="text-3xl font-bold text-red-600 mb-2">{dashboardData.clientPortfolio.red}</div>
            <div className="text-sm font-medium text-gray-700">RED</div>
            <div className="text-xs text-gray-600">High Risk/Low Profit</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// APPROVALS TAB COMPONENT
export const ApprovalsTab: React.FC<{
  dashboardData: PartnerDashboardFull;
  getRiskColor: (risk: 'low' | 'medium' | 'high') => string;
  formatCurrency: (amount: number) => string;
}> = ({ dashboardData, getRiskColor, formatCurrency }) => {
  return (
    <div className="space-y-6">
      {/* Pending Project Approvals */}
      <div>
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <CheckCircle className="text-blue-600" size={20} />
          PENDING PROJECT APPROVALS ({dashboardData.approvals.pendingProjects.length})
        </h3>
        <div className="space-y-4">
          {dashboardData.approvals.pendingProjects.map((project) => (
            <div
              key={project.id}
              className={`border-2 rounded-lg p-4 ${
                project.needsAttention ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-bold text-lg">{project.client}</h4>
                  <p className="text-sm text-gray-600">{project.name}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getRiskColor(project.riskLevel)}`}>
                  {project.riskLevel.toUpperCase()} RISK
                </span>
              </div>

              <div className="grid grid-cols-4 gap-3 mb-3">
                <div className="text-center p-2 bg-blue-50 rounded">
                  <div className="text-lg font-bold text-blue-600">{project.qualityScore}%</div>
                  <div className="text-xs text-gray-600">Quality Score</div>
                </div>
                <div className="text-center p-2 bg-purple-50 rounded">
                  <div className="text-lg font-bold text-purple-600">{project.budgetVariance}%</div>
                  <div className="text-xs text-gray-600">{project.budgetStatus}</div>
                </div>
                <div className="text-center p-2 bg-green-50 rounded">
                  <div className="text-lg font-bold text-green-600">{project.clientSatisfaction}/5</div>
                  <div className="text-xs text-gray-600">Satisfaction</div>
                </div>
                <div className="text-center p-2 bg-orange-50 rounded">
                  <div className="text-lg font-bold text-orange-600">{project.findings?.length || 0}</div>
                  <div className="text-xs text-gray-600">Findings</div>
                </div>
              </div>

              {project.findings && project.findings.length > 0 && (
                <div className="mb-3 text-sm">
                  <div className="font-semibold mb-1">Key Findings:</div>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {project.findings.map((finding, idx) => (
                      <li key={idx}>{finding}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.recommendation && (
                <div className="mb-3 p-3 bg-yellow-50 rounded text-sm">
                  <div className="font-semibold mb-1">⚠️ Partner Recommendation:</div>
                  <div className="text-gray-700">{project.recommendation}</div>
                </div>
              )}

              <div className="text-sm text-gray-600 mb-3">
                Manager: {project.manager} {project.managerApproved && '✓ Approved'}
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 font-semibold">
                  ✓ APPROVE & SIGN-OFF
                </button>
                <button className="flex-1 bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700 font-semibold">
                  REQUEST CHANGES
                </button>
                <button className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded hover:bg-gray-100 font-semibold">
                  DELEGATE
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New Partner Requests */}
      <div>
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <AlertCircle className="text-purple-600" size={20} />
          NEW PARTNER REQUESTS ({dashboardData.approvals.newRequests.length})
        </h3>
        <div className="space-y-3">
          {dashboardData.approvals.newRequests.map((request) => (
            <div key={request.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-bold">{request.title}</h4>
                  <p className="text-sm text-gray-600">{request.type}</p>
                </div>
                {request.amount && (
                  <div className="text-lg font-bold text-green-600">{formatCurrency(request.amount)}</div>
                )}
              </div>
              <p className="text-sm text-gray-700 mb-3">{request.details}</p>
              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-600">
                  Requested by {request.requestedBy} • {request.date}
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700">
                    APPROVE
                  </button>
                  <button className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700">
                    DECLINE
                  </button>
                  <button className="px-3 py-1 border border-gray-300 text-gray-700 text-sm rounded hover:bg-gray-100">
                    REVIEW
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Batch Actions */}
      <div className="flex gap-3 p-4 bg-gray-50 rounded-lg">
        <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 font-semibold">
          APPROVE ALL
        </button>
        <button className="flex-1 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 font-semibold">
          EXPORT REPORT
        </button>
        <button className="flex-1 border-2 border-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-100 font-semibold">
          SCHEDULE REVIEW
        </button>
      </div>
    </div>
  );
};

// FINANCIALS TAB COMPONENT
export const FinancialsTab: React.FC<{
  dashboardData: PartnerDashboardFull;
  formatCurrency: (amount: number) => string;
  getStatusColor: (status: 'exceeding' | 'meeting' | 'below') => string;
}> = ({ dashboardData, formatCurrency, getStatusColor }) => {
  return (
    <div className="space-y-6">
      {/* Financial Metrics Table */}
      <div>
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <DollarSign className="text-green-600" size={20} />
          KEY FINANCIAL METRICS
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b-2 border-gray-300">
                <th className="text-left p-3 font-bold">METRIC</th>
                <th className="text-right p-3 font-bold">ACTUAL</th>
                <th className="text-right p-3 font-bold">TARGET</th>
                <th className="text-right p-3 font-bold">VARIANCE</th>
                <th className="text-center p-3 font-bold">STATUS</th>
                <th className="text-center p-3 font-bold">TREND</th>
              </tr>
            </thead>
            <tbody>
              {dashboardData.financials.metrics.map((metric, idx) => (
                <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-3 font-medium">{metric.name}</td>
                  <td className="p-3 text-right font-bold">
                    {metric.unit === 'currency' && formatCurrency(metric.actual)}
                    {metric.unit === 'percentage' && `${metric.actual}%`}
                    {metric.unit === 'days' && `${metric.actual} days`}
                    {metric.unit === 'number' && metric.actual}
                  </td>
                  <td className="p-3 text-right text-gray-600">
                    {metric.unit === 'currency' && formatCurrency(metric.target)}
                    {metric.unit === 'percentage' && `${metric.target}%`}
                    {metric.unit === 'days' && `${metric.target} days`}
                    {metric.unit === 'number' && metric.target}
                  </td>
                  <td className={`p-3 text-right font-semibold ${
                    metric.variance > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {metric.variance > 0 ? '+' : ''}{metric.variance}
                    {metric.unit === 'currency' ? 'K' : metric.unit === 'percentage' ? '%' : ''}
                  </td>
                  <td className="p-3 text-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(metric.status)}`}>
                      {metric.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    {metric.trend === 'up' && <ArrowUp className="text-green-600 mx-auto" size={18} />}
                    {metric.trend === 'down' && <ArrowDown className="text-red-600 mx-auto" size={18} />}
                    {metric.trend === 'stable' && <Minus className="text-gray-600 mx-auto" size={18} />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Service Line Breakdown */}
      <div>
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <BarChart3 className="text-blue-600" size={20} />
          SERVICE LINE BREAKDOWN
        </h3>
        <div className="space-y-3">
          {dashboardData.financials.serviceLines.map((line, idx) => (
            <div key={idx}>
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold">{line.name}</span>
                <span className="text-sm text-gray-600">
                  {formatCurrency(line.revenue)} • {line.margin}% margin • {line.percentage}% of total
                </span>
              </div>
              <div className="h-6 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${
                    idx === 0 ? 'bg-blue-500' :
                    idx === 1 ? 'bg-green-500' :
                    idx === 2 ? 'bg-purple-500' : 'bg-orange-500'
                  }`}
                  style={{ width: `${line.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top 5 Clients */}
      <div>
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Award className="text-purple-600" size={20} />
          TOP 5 CLIENTS BY REVENUE
        </h3>
        <div className="space-y-2">
          {dashboardData.financials.topClients.map((client, idx) => (
            <div key={idx} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">
                {idx + 1}
              </div>
              <div className="flex-1">
                <div className="font-semibold">{client.name}</div>
                <div className="text-sm text-gray-600">
                  {formatCurrency(client.revenue)} • {client.margin}% margin • {client.satisfaction}/5 ⭐ • {client.riskLevel} risk
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quarterly Forecast */}
      <div className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-200">
        <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
          <TrendingUp className="text-green-600" size={20} />
          QUARTERLY FORECAST
        </h3>
        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-sm text-gray-600 mb-1">Q3 Actual</div>
            <div className="text-xl font-bold text-blue-600">{formatCurrency(dashboardData.financials.quarterlyForecast.q3)}</div>
          </div>
          <div>
            <div className="text-sm text-gray-600 mb-1">Q4 Forecast</div>
            <div className="text-xl font-bold text-purple-600">{formatCurrency(dashboardData.financials.quarterlyForecast.q4)}</div>
          </div>
          <div>
            <div className="text-sm text-gray-600 mb-1">Annual Target</div>
            <div className="text-xl font-bold text-gray-700">{formatCurrency(dashboardData.financials.quarterlyForecast.target)}</div>
          </div>
          <div>
            <div className="text-sm text-gray-600 mb-1">Projected vs Target</div>
            <div className="text-xl font-bold text-green-600">
              {formatCurrency(dashboardData.financials.quarterlyForecast.projected)} (+{((dashboardData.financials.quarterlyForecast.projected - dashboardData.financials.quarterlyForecast.target) / dashboardData.financials.quarterlyForecast.target * 100).toFixed(1)}%)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// COMPLIANCE TAB COMPONENT
export const ComplianceTab: React.FC<{
  dashboardData: PartnerDashboardFull;
}> = ({ dashboardData }) => {
  return (
    <div className="space-y-6">
      {/* Regulatory Compliance Status */}
      <div>
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Shield className="text-blue-600" size={20} />
          REGULATORY COMPLIANCE STATUS
        </h3>
        <div className="grid grid-cols-1 gap-3">
          {dashboardData.compliance.regulatoryStatus.map((reg, idx) => (
            <div
              key={idx}
              className={`flex items-center justify-between p-4 rounded-lg border-2 ${
                reg.status === 'compliant'
                  ? 'bg-green-50 border-green-200'
                  : reg.status === 'pending'
                  ? 'bg-yellow-50 border-yellow-200'
                  : 'bg-red-50 border-red-200'
              }`}
            >
              <div>
                <div className="font-bold">{reg.name}</div>
                <div className="text-sm text-gray-600">
                  Last Review: {reg.lastReview}
                  {reg.expiry && ` • Expiry: ${reg.expiry}`}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {reg.status === 'compliant' && <CheckCircle className="text-green-600" size={24} />}
                {reg.status === 'pending' && <Clock className="text-yellow-600" size={24} />}
                {reg.status === 'non-compliant' && <AlertCircle className="text-red-600" size={24} />}
                <span className="font-bold text-sm">{reg.status.toUpperCase()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quality Metrics Gauge */}
      <div>
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Award className="text-purple-600" size={20} />
          OVERALL QUALITY METRICS
        </h3>
        <div className="text-center mb-6">
          <div className="inline-block relative">
            <svg width="200" height="120" viewBox="0 0 200 120">
              <path
                d="M 20 100 A 80 80 0 0 1 180 100"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="20"
              />
              <path
                d="M 20 100 A 80 80 0 0 1 180 100"
                fill="none"
                stroke={dashboardData.compliance.qualityMetrics.overall >= 90 ? '#10b981' : '#f59e0b'}
                strokeWidth="20"
                strokeDasharray={`${(dashboardData.compliance.qualityMetrics.overall / 100) * 251.2} 251.2`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center mt-8">
              <div className="text-4xl font-bold text-gray-800">
                {dashboardData.compliance.qualityMetrics.overall}%
              </div>
              <div className="text-sm text-gray-600">
                Target: {dashboardData.compliance.qualityMetrics.target}%
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {dashboardData.compliance.qualityMetrics.details.map((metric, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="w-40 text-sm font-medium">{metric.name}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-4 overflow-hidden">
                    <div
                      className={`h-full ${
                        metric.status === 'good' ? 'bg-green-500' :
                        metric.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${metric.score}%` }}
                    ></div>
                  </div>
                  <div className="w-12 text-sm font-semibold">{metric.score}%</div>
                </div>
              </div>
              <div className="w-16 text-xs text-gray-600 text-right">
                {metric.trend === 'improving' && '↗️ Up'}
                {metric.trend === 'declining' && '↘️ Down'}
                {metric.trend === 'steady' && '→ Steady'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Compliance Issues */}
      <div>
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <AlertTriangle className="text-orange-600" size={20} />
          COMPLIANCE ISSUES ({dashboardData.compliance.issues.length})
        </h3>
        <div className="space-y-3">
          {dashboardData.compliance.issues.map((issue) => (
            <div
              key={issue.id}
              className={`p-4 rounded-lg border-l-4 ${
                issue.severity === 'high'
                  ? 'border-red-600 bg-red-50'
                  : issue.severity === 'medium'
                  ? 'border-yellow-600 bg-yellow-50'
                  : 'border-blue-600 bg-blue-50'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="font-bold">{issue.description}</div>
                  <div className="text-sm text-gray-700 mt-1">
                    <strong>Action Required:</strong> {issue.actionRequired}
                  </div>
                </div>
                <span
                  className={`px-2 py-1 rounded text-xs font-semibold ${
                    issue.severity === 'high' ? 'bg-red-600 text-white' :
                    issue.severity === 'medium' ? 'bg-yellow-600 text-white' :
                    'bg-blue-600 text-white'
                  }`}
                >
                  {issue.severity.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="text-gray-600">
                  Assigned to: {issue.assignedTo} • Due: {issue.dueDate}
                </div>
                <button className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700">
                  TRACK PROGRESS
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// STRATEGY TAB COMPONENT
export const StrategyTab: React.FC<{
  dashboardData: PartnerDashboardFull;
  formatCurrency: (amount: number) => string;
}> = ({ dashboardData, formatCurrency }) => {
  return (
    <div className="space-y-6">
      {/* Growth Objectives */}
      <div>
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Target className="text-green-600" size={20} />
          FIRM GROWTH OBJECTIVES
        </h3>
        <div className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-200">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <div className="text-sm text-gray-600 mb-1">Revenue Growth Target</div>
              <div className="text-2xl font-bold text-green-600">
                {dashboardData.strategy.growthObjectives.revenueGrowth}%
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Target Annual Revenue</div>
              <div className="text-2xl font-bold text-blue-600">
                {formatCurrency(dashboardData.strategy.growthObjectives.targetRevenue)}
              </div>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div>
              <strong>New Service Lines:</strong> {dashboardData.strategy.growthObjectives.newServiceLines.join(', ')}
            </div>
            <div>
              <strong>Expansion Plans:</strong> {dashboardData.strategy.growthObjectives.expansion}
            </div>
            <div>
              <strong>Hiring Target:</strong> {dashboardData.strategy.growthObjectives.teamGrowth} new professionals
            </div>
            <div>
              <strong>Technology:</strong> {dashboardData.strategy.growthObjectives.technology}
            </div>
          </div>
        </div>
      </div>

      {/* Competitive Positioning (SWOT) */}
      <div>
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Briefcase className="text-purple-600" size={20} />
          COMPETITIVE POSITIONING
        </h3>
        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
          <div className="text-sm text-gray-600 mb-1">Current Market Share</div>
          <div className="text-2xl font-bold text-blue-600">
            {dashboardData.strategy.competitivePositioning.marketShare}% 
            <span className="text-sm font-normal text-gray-600 ml-2">
              (Regional Leader)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Differentiators */}
          <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
            <div className="font-bold text-green-700 mb-2">✓ DIFFERENTIATORS</div>
            <ul className="space-y-1 text-sm">
              {dashboardData.strategy.competitivePositioning.differentiators.map((diff, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-green-600">•</span>
                  <span>{diff}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Threats */}
          <div className="p-4 bg-red-50 rounded-lg border-2 border-red-200">
            <div className="font-bold text-red-700 mb-2">⚠️ THREATS</div>
            <ul className="space-y-1 text-sm">
              {dashboardData.strategy.competitivePositioning.threats.map((threat, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-red-600">•</span>
                  <span>{threat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Opportunities */}
          <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200 col-span-2">
            <div className="font-bold text-blue-700 mb-2">💡 OPPORTUNITIES</div>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {dashboardData.strategy.competitivePositioning.opportunities.map((opp, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span>{opp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Strategic Initiatives Timeline */}
      <div>
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Calendar className="text-orange-600" size={20} />
          STRATEGIC INITIATIVES TIMELINE
        </h3>
        <div className="space-y-4">
          {dashboardData.strategy.initiatives.map((initiative) => (
            <div key={initiative.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-bold">{initiative.title}</h4>
                  <div className="text-sm text-gray-600">
                    {initiative.quarter} {initiative.year} • Budget: {formatCurrency(initiative.budget)}
                  </div>
                </div>
                <span
                  className={`px-2 py-1 rounded text-xs font-semibold ${
                    initiative.status === 'completed'
                      ? 'bg-green-100 text-green-700'
                      : initiative.status === 'in-progress'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {initiative.status.toUpperCase()}
                </span>
              </div>
              <div className="mb-2">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-gray-600">Progress</span>
                  <span className="font-semibold">{initiative.progress}%</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${
                      initiative.status === 'completed' ? 'bg-green-500' :
                      initiative.status === 'in-progress' ? 'bg-blue-500' : 'bg-gray-400'
                    }`}
                    style={{ width: `${initiative.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// RIGHT COLUMN COMPONENT
export const RightColumn: React.FC<{
  dashboardData: PartnerDashboardFull;
}> = ({ dashboardData }) => {
  return (
    <>
      {/* Partner Toolkit */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Briefcase className="text-blue-600" size={20} />
          <h3 className="font-bold">PARTNER TOOLKIT</h3>
        </div>
        <div className="grid grid-cols-1 gap-2">
          {[
            { icon: Users, label: 'Manage Teams', color: 'blue' },
            { icon: DollarSign, label: 'Financials', color: 'green' },
            { icon: BarChart3, label: 'Analytics', color: 'purple' },
            { icon: Shield, label: 'Compliance', color: 'red' },
            { icon: Calendar, label: 'Schedule', color: 'orange' },
            { icon: Mail, label: 'Messages', color: 'cyan' },
            { icon: Phone, label: 'Contacts', color: 'indigo' },
            { icon: Target, label: 'Goals', color: 'pink' },
          ].map((tool, idx) => {
            const Icon = tool.icon;
            return (
              <button
                key={idx}
                className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors"
              >
                <Icon size={16} className={`text-${tool.color}-600`} />
                {tool.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Alert System */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="text-red-600" size={20} />
          <h3 className="font-bold">PARTNER ALERTS</h3>
        </div>

        {/* Critical Alerts */}
        {dashboardData.alerts.critical.length > 0 && (
          <div className="mb-4">
            <div className="text-xs font-bold text-red-600 mb-2">
              🔴 CRITICAL ({dashboardData.alerts.critical.length})
            </div>
            <div className="space-y-2">
              {dashboardData.alerts.critical.map((alert) => (
                <div key={alert.id} className="p-2 bg-red-50 border-l-2 border-red-600 rounded text-xs">
                  <div className="font-semibold mb-1">{alert.title}</div>
                  <div className="text-gray-700 mb-1">{alert.description}</div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">{alert.time}</span>
                    {alert.actionable && (
                      <button className="text-red-600 font-semibold hover:underline">
                        ACT NOW →
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Important Alerts */}
        {dashboardData.alerts.important.length > 0 && (
          <div className="mb-4">
            <div className="text-xs font-bold text-yellow-600 mb-2">
              🟡 IMPORTANT ({dashboardData.alerts.important.length})
            </div>
            <div className="space-y-2">
              {dashboardData.alerts.important.slice(0, 3).map((alert) => (
                <div key={alert.id} className="p-2 bg-yellow-50 border-l-2 border-yellow-600 rounded text-xs">
                  <div className="font-semibold mb-1">{alert.title}</div>
                  <div className="text-gray-700 mb-1">{alert.description}</div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">{alert.time}</span>
                    {alert.actionable && (
                      <button className="text-yellow-700 font-semibold hover:underline text-xs">
                        Review →
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Informational Alerts */}
        {dashboardData.alerts.informational.length > 0 && (
          <div>
            <div className="text-xs font-bold text-blue-600 mb-2">
              🔵 INFO ({dashboardData.alerts.informational.length})
            </div>
            <div className="space-y-2">
              {dashboardData.alerts.informational.slice(0, 2).map((alert) => (
                <div key={alert.id} className="p-2 bg-blue-50 border-l-2 border-blue-600 rounded text-xs">
                  <div className="font-semibold mb-1">{alert.title}</div>
                  <div className="text-gray-500">{alert.time}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Partner Meetings */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="text-purple-600" size={20} />
          <h3 className="font-bold">PARTNER MEETINGS</h3>
        </div>

        {/* Today's Meetings */}
        <div className="mb-4">
          <div className="text-xs font-bold text-purple-600 mb-2">TODAY ({dashboardData.meetings.today.length})</div>
          <div className="space-y-2">
            {dashboardData.meetings.today.map((meeting) => (
              <div key={meeting.id} className="p-2 bg-purple-50 rounded border border-purple-200 text-xs">
                <div className="font-semibold text-purple-700">{meeting.time}</div>
                <div className="font-medium">{meeting.title}</div>
                <div className="text-gray-600">{meeting.location}</div>
                {meeting.priority === 'high' && (
                  <span className="inline-block mt-1 px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs font-semibold">
                    HIGH PRIORITY
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* This Week's Meetings */}
        <div>
          <div className="text-xs font-bold text-blue-600 mb-2">THIS WEEK ({dashboardData.meetings.thisWeek.length})</div>
          <div className="space-y-2">
            {dashboardData.meetings.thisWeek.map((meeting) => (
              <div key={meeting.id} className="p-2 bg-blue-50 rounded border border-blue-200 text-xs">
                <div className="font-semibold text-blue-700">{meeting.time}</div>
                <div className="font-medium">{meeting.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Other Partners Status */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Users className="text-green-600" size={20} />
          <h3 className="font-bold">OTHER PARTNERS</h3>
        </div>
        <div className="space-y-2">
          {dashboardData.otherPartners.map((partner) => (
            <div key={partner.id} className="flex items-center gap-3 text-sm">
              <div className={`w-3 h-3 rounded-full ${
                partner.status === 'available' ? 'bg-green-500' :
                partner.status === 'in-meeting' ? 'bg-yellow-500' :
                partner.status === 'on-leave' ? 'bg-gray-400' :
                'bg-blue-500'
              }`}></div>
              <div className="flex-1">
                <div className="font-semibold">{partner.name}</div>
                {partner.statusUntil && (
                  <div className="text-xs text-gray-600">{partner.statusUntil}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

// BOTTOM SECTION COMPONENT
export const BottomSection: React.FC<{
  dashboardData: PartnerDashboardFull;
  formatCurrency: (amount: number) => string;
}> = ({ dashboardData, formatCurrency }) => {
  return (
    <div className="grid grid-cols-12 gap-6">
      {/* Firm Administration Panel */}
      <div className="col-span-12 lg:col-span-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Settings className="text-blue-600" size={24} />
          <h3 className="font-bold text-xl">FIRM ADMINISTRATION</h3>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* User Management */}
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center gap-2 mb-3">
              <Users className="text-blue-600" size={20} />
              <h4 className="font-bold">USER MANAGEMENT</h4>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Users:</span>
                <span className="font-bold">{dashboardData.administration.userManagement.total}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Active:</span>
                <span className="font-bold text-green-600">{dashboardData.administration.userManagement.active}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Inactive:</span>
                <span className="font-bold text-gray-600">{dashboardData.administration.userManagement.inactive}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Pending Approvals:</span>
                <span className="font-bold text-yellow-600">{dashboardData.administration.userManagement.pendingApprovals}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Access Reviews:</span>
                <span className="font-bold text-purple-600">{dashboardData.administration.userManagement.accessReviews}</span>
              </div>
            </div>
            <button className="mt-3 w-full px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-semibold text-sm">
              MANAGE USERS
            </button>
          </div>

          {/* Subscription & Billing */}
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center gap-2 mb-3">
              <DollarSign className="text-green-600" size={20} />
              <h4 className="font-bold">SUBSCRIPTION</h4>
            </div>
            <div className="space-y-2 text-sm">
              <div>
                <div className="text-gray-600 text-xs">Current Plan:</div>
                <div className="font-bold text-lg">{dashboardData.administration.subscription.plan}</div>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Users:</span>
                <span className="font-bold">
                  {dashboardData.administration.subscription.users.current}/{dashboardData.administration.subscription.users.max}
                </span>
              </div>
              <div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-500"
                    style={{ width: `${dashboardData.administration.subscription.utilization}%` }}
                  ></div>
                </div>
                <div className="text-xs text-gray-600 mt-1">
                  {dashboardData.administration.subscription.utilization}% utilized
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Next Payment:</span>
                <span className="font-bold">{dashboardData.administration.subscription.nextPayment}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Amount:</span>
                <span className="font-bold text-green-600">
                  {formatCurrency(dashboardData.administration.subscription.amount)}
                </span>
              </div>
            </div>
            <button className="mt-3 w-full px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 font-semibold text-sm">
              MANAGE BILLING
            </button>
          </div>

          {/* Licenses & Compliance */}
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="text-purple-600" size={20} />
              <h4 className="font-bold">LICENSES</h4>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">PCAOB License:</span>
                <span className="text-green-600 font-bold">
                  {dashboardData.administration.licenses.pcaob ? '✓' : '✗'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">State Licenses:</span>
                <span className="text-green-600 font-bold">
                  {dashboardData.administration.licenses.stateLicenses ? '✓' : '✗'}
                </span>
              </div>
              <div>
                <div className="text-gray-600">Insurance:</div>
                <div className="font-bold">
                  {formatCurrency(dashboardData.administration.licenses.insurance.coverage)}
                </div>
                <div className="text-xs text-gray-600">
                  Expiry: {dashboardData.administration.licenses.insurance.expiry}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Software Licenses:</span>
                <span className="text-green-600 font-bold">
                  {dashboardData.administration.licenses.softwareLicenses ? '✓ Active' : '✗ Expired'}
                </span>
              </div>
            </div>
            <button className="mt-3 w-full px-3 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 font-semibold text-sm">
              VIEW ALL LICENSES
            </button>
          </div>
        </div>
      </div>

      {/* Quick Reports */}
      <div className="col-span-12 lg:col-span-4 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="text-orange-600" size={24} />
          <h3 className="font-bold text-xl">QUICK REPORTS</h3>
        </div>
        <div className="space-y-2">
          {[
            'Monthly Financial Summary',
            'Team Performance Report',
            'Client Satisfaction Scores',
            'Quality Control Metrics',
            'Compliance Status Report',
            'Revenue Forecast Analysis',
            'Project Pipeline Status',
            'Partner Contribution Report',
          ].map((report, idx) => (
            <button
              key={idx}
              className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors"
            >
              <span>{report}</span>
              <span className="text-orange-600">→</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
