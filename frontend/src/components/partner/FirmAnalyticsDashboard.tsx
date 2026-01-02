import React, { useState } from 'react';
import { TrendingUp, DollarSign, Users, Target, BarChart3, Download, Calendar, Award } from 'lucide-react';
import { FirmAnalytics } from '../../types/partnerDashboard';

interface FirmAnalyticsDashboardProps {
  analytics: FirmAnalytics;
  onExportReport: (format: 'pdf' | 'excel' | 'png') => void;
}

export const FirmAnalyticsDashboard: React.FC<FirmAnalyticsDashboardProps> = ({
  analytics,
  onExportReport,
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState<'6-months' | '12-months' | 'ytd'>('6-months');
  const [showExportMenu, setShowExportMenu] = useState(false);

  const getMetricColor = (value: number, target: number) => {
    if (value >= target) return 'text-green-600';
    if (value >= target * 0.9) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getUtilizationStatus = (utilization: number) => {
    if (utilization >= 85) return { color: 'bg-red-500', label: 'Overloaded', icon: '⚠️' };
    if (utilization >= 75) return { color: 'bg-green-500', label: 'Optimal', icon: '✓' };
    if (utilization >= 60) return { color: 'bg-yellow-500', label: 'Medium', icon: '○' };
    return { color: 'bg-blue-500', label: 'Low', icon: '◐' };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <BarChart3 className="w-7 h-7 text-primary-600" />
            Firm Performance Analytics
          </h2>
          <p className="text-gray-600 mt-1">Comprehensive firm-wide performance metrics and insights</p>
        </div>

        <div className="flex gap-2 items-center">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value as any)}
            className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="6-months">Last 6 Months</option>
            <option value="12-months">Last 12 Months</option>
            <option value="ytd">Year to Date</option>
          </select>

          <div className="relative">
            <button
              onClick={() => setShowExportMenu(!showExportMenu)}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Export
            </button>

            {showExportMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border-2 border-gray-200 z-10">
                <button
                  onClick={() => { onExportReport('pdf'); setShowExportMenu(false); }}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 rounded-t-lg"
                >
                  Download as PDF
                </button>
                <button
                  onClick={() => { onExportReport('excel'); setShowExportMenu(false); }}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50"
                >
                  Download as Excel
                </button>
                <button
                  onClick={() => { onExportReport('png'); setShowExportMenu(false); }}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 rounded-b-lg"
                >
                  Download as PNG
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Financial Metrics */}
      <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <DollarSign className="w-6 h-6 text-green-600" />
          Financial Performance
        </h3>

        <div className="grid md:grid-cols-4 gap-4 mb-6">
          <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border-2 border-green-200">
            <div className="text-sm text-green-700 mb-1">Revenue YTD</div>
            <div className="text-3xl font-bold text-green-900">
              ${(analytics.financial.revenueYTD / 1000000).toFixed(1)}M
            </div>
            <div className="text-sm text-green-600 mt-1">
              Target: ${(analytics.financial.revenueTarget / 1000000).toFixed(1)}M
              <span className={`ml-2 font-semibold ${getMetricColor(analytics.financial.revenueYTD, analytics.financial.revenueTarget)}`}>
                ({((analytics.financial.revenueYTD / analytics.financial.revenueTarget) * 100).toFixed(0)}%)
              </span>
            </div>
          </div>

          <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border-2 border-blue-200">
            <div className="text-sm text-blue-700 mb-1">Profit Margin</div>
            <div className="text-3xl font-bold text-blue-900">{analytics.financial.profitMargin}%</div>
            <div className="text-sm text-blue-600 mt-1">
              Industry: {analytics.financial.industryProfitMargin}%
              <span className="ml-2 font-semibold text-green-600">
                (+{analytics.financial.profitMargin - analytics.financial.industryProfitMargin}%)
              </span>
            </div>
          </div>

          <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border-2 border-purple-200">
            <div className="text-sm text-purple-700 mb-1">Realization Rate</div>
            <div className="text-3xl font-bold text-purple-900">{analytics.financial.realizationRate}%</div>
            <div className="text-sm text-purple-600 mt-1">
              Target: {analytics.financial.realizationTarget}%
              <span className={`ml-2 font-semibold ${getMetricColor(analytics.financial.realizationRate, analytics.financial.realizationTarget)}`}>
                ({analytics.financial.realizationRate >= analytics.financial.realizationTarget ? 'Above' : 'Below'})
              </span>
            </div>
          </div>

          <div className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border-2 border-orange-200">
            <div className="text-sm text-orange-700 mb-1">Collection Period</div>
            <div className="text-3xl font-bold text-orange-900">{analytics.financial.collectionPeriod}</div>
            <div className="text-sm text-orange-600 mt-1">
              days
              <span className="ml-2 font-semibold text-green-600">
                (Improving)
              </span>
            </div>
          </div>
        </div>

        {/* Revenue Trend Chart */}
        <div className="mt-6">
          <h4 className="text-lg font-bold text-gray-900 mb-3">Revenue Trend (Last 6 Months)</h4>
          <div className="space-y-2">
            {analytics.financial.monthlyRevenue.map((month) => {
              const maxRevenue = Math.max(...analytics.financial.monthlyRevenue.map(m => m.revenue));
              const barWidth = (month.revenue / maxRevenue) * 100;
              const targetWidth = (month.target / maxRevenue) * 100;

              return (
                <div key={month.month} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-gray-700 w-16">{month.month}</span>
                    <span className="text-gray-600">
                      ${month.revenue.toLocaleString()} / ${month.target.toLocaleString()}
                    </span>
                    <span className={`font-semibold ${month.revenue >= month.target ? 'text-green-600' : 'text-red-600'}`}>
                      {month.profitability}%
                    </span>
                  </div>
                  <div className="relative bg-gray-100 rounded-full h-6">
                    {/* Target line */}
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-gray-400 z-10"
                      style={{ left: `${targetWidth}%` }}
                    />
                    {/* Revenue bar */}
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        month.revenue >= month.target ? 'bg-green-500' : 'bg-yellow-500'
                      }`}
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Client Concentration Risk */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center gap-2 text-blue-900 font-semibold mb-2">
            <Target className="w-5 h-5" />
            Client Concentration Risk: <span className="text-green-600">Low ({analytics.financial.clientConcentrationRisk}%)</span>
          </div>
          <div className="text-sm text-blue-700">
            No single client represents more than 20% of revenue - healthy diversification
          </div>
        </div>
      </div>

      {/* Operational Metrics */}
      <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Target className="w-6 h-6 text-blue-600" />
          Operational Performance
        </h3>

        <div className="grid md:grid-cols-4 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg border-2 border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Team Utilization</div>
            <div className={`text-3xl font-bold ${getMetricColor(analytics.operational.teamUtilization, analytics.operational.targetUtilization)}`}>
              {analytics.operational.teamUtilization}%
            </div>
            <div className="text-sm text-gray-500 mt-1">Target: {analytics.operational.targetUtilization}%</div>
            <div className="mt-2 bg-gray-200 rounded-full h-2">
              <div
                className={`h-full rounded-full ${
                  analytics.operational.teamUtilization >= analytics.operational.targetUtilization
                    ? 'bg-green-500'
                    : 'bg-yellow-500'
                }`}
                style={{ width: `${analytics.operational.teamUtilization}%` }}
              />
            </div>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg border-2 border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Projects On-Time</div>
            <div className={`text-3xl font-bold ${getMetricColor(analytics.operational.projectOnTime, analytics.operational.targetOnTime)}`}>
              {analytics.operational.projectOnTime}%
            </div>
            <div className="text-sm text-gray-500 mt-1">Target: {analytics.operational.targetOnTime}%</div>
            <div className="mt-2 bg-gray-200 rounded-full h-2">
              <div
                className={`h-full rounded-full ${
                  analytics.operational.projectOnTime >= analytics.operational.targetOnTime
                    ? 'bg-green-500'
                    : 'bg-yellow-500'
                }`}
                style={{ width: `${analytics.operational.projectOnTime}%` }}
              />
            </div>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg border-2 border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Quality Score</div>
            <div className={`text-3xl font-bold ${getMetricColor(analytics.operational.qualityScore, analytics.operational.targetQuality)}`}>
              {analytics.operational.qualityScore}%
            </div>
            <div className="text-sm text-gray-500 mt-1">Target: {analytics.operational.targetQuality}%</div>
            <div className="mt-2 bg-gray-200 rounded-full h-2">
              <div
                className={`h-full rounded-full ${
                  analytics.operational.qualityScore >= analytics.operational.targetQuality
                    ? 'bg-green-500'
                    : 'bg-yellow-500'
                }`}
                style={{ width: `${analytics.operational.qualityScore}%` }}
              />
            </div>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg border-2 border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Client Retention</div>
            <div className="text-3xl font-bold text-green-600">
              {analytics.operational.clientRetention}%
            </div>
            <div className="text-sm text-green-600 mt-1 font-semibold">Excellent</div>
            <div className="mt-2 bg-gray-200 rounded-full h-2">
              <div
                className="h-full rounded-full bg-green-500"
                style={{ width: `${analytics.operational.clientRetention}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center gap-2 text-green-900 font-semibold mb-1">
            <Award className="w-5 h-5" />
            Employee Satisfaction: {analytics.operational.employeeSatisfaction}/5 ⭐
          </div>
          <div className="text-sm text-green-700">High team morale contributing to quality delivery</div>
        </div>
      </div>

      {/* Team Utilization Heatmap */}
      <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Users className="w-6 h-6 text-purple-600" />
          Team Utilization Heatmap
        </h3>

        <div className="grid md:grid-cols-3 gap-3">
          {analytics.teamMetrics.utilizationByMember.map((member) => {
            const status = getUtilizationStatus(member.utilization);

            return (
              <div
                key={member.name}
                className={`p-4 rounded-lg border-2 ${
                  member.status === 'overloaded' ? 'border-red-300 bg-red-50' :
                  member.status === 'optimal' ? 'border-green-300 bg-green-50' :
                  member.status === 'underutilized' ? 'border-blue-300 bg-blue-50' :
                  'border-gray-300 bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="font-bold text-gray-900">{member.name}</div>
                    <div className="text-sm text-gray-600">{member.role}</div>
                  </div>
                  <span className="text-2xl">{status.icon}</span>
                </div>

                <div className="mb-2">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="font-semibold">Utilization</span>
                    <span className="font-bold">{member.utilization}%</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-full rounded-full ${status.color}`}
                      style={{ width: `${Math.min(member.utilization, 100)}%` }}
                    />
                  </div>
                </div>

                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Active Projects:</span>
                    <span className="font-semibold">{member.currentProjects}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Available Hours:</span>
                    <span className="font-semibold">{member.availableHours}h</span>
                  </div>
                </div>

                {member.status === 'overloaded' && (
                  <div className="mt-2 p-2 bg-red-100 rounded text-xs text-red-700 font-semibold">
                    ⚠️ Consider reducing workload
                  </div>
                )}
                {member.status === 'underutilized' && (
                  <div className="mt-2 p-2 bg-blue-100 rounded text-xs text-blue-700 font-semibold">
                    ℹ️ Available for new assignments
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Client Profitability Matrix */}
      <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Client Profitability Matrix</h3>

        <div className="grid md:grid-cols-2 gap-4">
          {analytics.clientPortfolio.slice(0, 6).map((client) => (
            <div
              key={client.clientId}
              className="p-4 rounded-lg border-2 border-gray-200 hover:border-primary-300 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="font-bold text-gray-900">{client.clientName}</div>
                  <div className="text-sm text-gray-600">{client.relationshipManager}</div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  client.profitability >= 30 ? 'bg-green-100 text-green-700' :
                  client.profitability >= 20 ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {client.profitability}% Profit
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-sm mb-3">
                <div>
                  <div className="text-gray-600">Revenue</div>
                  <div className="font-semibold">${client.revenueContribution.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-gray-600">Satisfaction</div>
                  <div className="font-semibold">{client.satisfaction}/5 ⭐</div>
                </div>
                <div>
                  <div className="text-gray-600">Risk</div>
                  <div className={`font-semibold ${
                    client.risk === 'low' ? 'text-green-600' :
                    client.risk === 'medium' ? 'text-yellow-600' :
                    'text-red-600'
                  }`}>
                    {client.risk.toUpperCase()}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {client.serviceTypes.map((service, idx) => (
                  <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs">
                    {service}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
