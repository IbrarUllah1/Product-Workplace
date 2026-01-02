import React, { useState } from 'react';
import { Target, TrendingUp, TrendingDown, Minus, AlertCircle, CheckCircle, Award, FileText, Users, Calendar } from 'lucide-react';
import { QualityMetrics, QualityIssue } from '../../types/partnerDashboard';

interface QualityReviewDashboardProps {
  metrics: QualityMetrics;
  onRunQualityReport: () => void;
  onScheduleTraining: (issue: QualityIssue) => void;
  onReviewStandards: () => void;
}

export const QualityReviewDashboard: React.FC<QualityReviewDashboardProps> = ({
  metrics,
  onRunQualityReport,
  onScheduleTraining,
  onReviewStandards,
}) => {
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(null);
  const [showIssueDetails, setShowIssueDetails] = useState<string | null>(null);

  const getScoreColor = (score: number, target: number = 90) => {
    if (score >= target) return 'text-green-600';
    if (score >= target - 10) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number, target: number = 90) => {
    if (score >= target) return 'bg-green-50 border-green-200';
    if (score >= target - 10) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  const getDepartmentStatusIcon = (status: string) => {
    switch (status) {
      case 'excellent':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'good':
        return <Target className="w-5 h-5 text-blue-600" />;
      case 'needs-improvement':
        return <AlertCircle className="w-5 h-5 text-yellow-600" />;
      case 'critical':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getTrendIcon = (trend: string, size: string = 'w-4 h-4') => {
    switch (trend) {
      case 'up':
      case 'improving':
        return <TrendingUp className={`${size} text-green-600`} />;
      case 'down':
      case 'declining':
        return <TrendingDown className={`${size} text-red-600`} />;
      case 'steady':
        return <Minus className={`${size} text-gray-600`} />;
      default:
        return null;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'low':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  // Calculate gauge percentage
  const gaugePercentage = (metrics.overallScore / 100) * 180; // 180 degrees for semi-circle

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Target className="w-7 h-7 text-primary-600" />
            Quality Control Dashboard
          </h2>
          <p className="text-gray-600 mt-1">Monitor and improve firm-wide quality standards</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={onRunQualityReport}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
          >
            <FileText className="w-5 h-5" />
            Run Quality Report
          </button>
          <button
            onClick={onReviewStandards}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Award className="w-5 h-5" />
            Review Standards
          </button>
        </div>
      </div>

      {/* Overall Quality Score Gauge */}
      <div className="bg-white rounded-xl border-2 border-gray-200 p-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Gauge */}
          <div className="flex flex-col items-center">
            <div className="relative w-64 h-32">
              {/* Gauge Background */}
              <svg className="w-full h-full" viewBox="0 0 200 100">
                {/* Background arc */}
                <path
                  d="M 20 90 A 80 80 0 0 1 180 90"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="20"
                />
                {/* Progress arc */}
                <path
                  d="M 20 90 A 80 80 0 0 1 180 90"
                  fill="none"
                  stroke={metrics.overallScore >= 90 ? '#10b981' : metrics.overallScore >= 80 ? '#eab308' : '#ef4444'}
                  strokeWidth="20"
                  strokeDasharray={`${gaugePercentage} 180`}
                  className="transition-all duration-1000"
                />
                {/* Center text */}
                <text x="100" y="70" textAnchor="middle" className="text-4xl font-bold fill-gray-900">
                  {metrics.overallScore}%
                </text>
              </svg>
            </div>
            <div className="text-center mt-4">
              <div className="text-2xl font-bold text-gray-900">Overall Quality Score</div>
              <div className="text-gray-600 flex items-center justify-center gap-2 mt-1">
                Industry Average: {metrics.industryAverage}%
                <span className={`flex items-center gap-1 ${getScoreColor(metrics.overallScore, metrics.industryAverage)}`}>
                  {getTrendIcon(metrics.overallScore >= metrics.industryAverage ? 'up' : 'down')}
                  {Math.abs(metrics.overallScore - metrics.industryAverage)}%
                </span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            {metrics.metrics.slice(0, 4).map((metric) => (
              <div key={metric.name} className={`p-4 rounded-lg border-2 ${getScoreBgColor(metric.score, metric.target)}`}>
                <div className="text-sm text-gray-600 mb-1">{metric.name}</div>
                <div className={`text-2xl font-bold ${getScoreColor(metric.score, metric.target)}`}>
                  {metric.unit === 'percentage' ? `${metric.score}%` : 
                   metric.unit === 'rating' ? `${metric.score}/5` :
                   metric.unit === 'days' ? `${metric.score} days` :
                   metric.score}
                </div>
                <div className="flex items-center gap-1 text-sm mt-1">
                  {getTrendIcon(metric.trend)}
                  <span className={metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'}>
                    {metric.trendValue > 0 ? '+' : ''}{metric.trendValue}
                    {metric.unit === 'percentage' ? '%' : ''}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quality by Department */}
      <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Users className="w-6 h-6 text-primary-600" />
          Quality by Department
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.byDepartment.map((dept) => (
            <div
              key={dept.department}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                selectedDepartment === dept.department
                  ? 'border-primary-500 bg-primary-50'
                  : getScoreBgColor(dept.score)
              }`}
              onClick={() => setSelectedDepartment(dept.department)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="font-semibold text-gray-900">{dept.department}</div>
                {getDepartmentStatusIcon(dept.status)}
              </div>
              <div className={`text-3xl font-bold mb-2 ${getScoreColor(dept.score)}`}>
                {dept.score}%
              </div>
              <div className="flex items-center gap-2 text-sm">
                {getTrendIcon(dept.trend)}
                <span className={
                  dept.trend === 'improving' ? 'text-green-600' :
                  dept.trend === 'declining' ? 'text-red-600' :
                  'text-gray-600'
                }>
                  {dept.trend === 'improving' ? 'Improving' :
                   dept.trend === 'declining' ? 'Declining' :
                   'Steady'}
                </span>
              </div>
              {dept.status === 'needs-improvement' && (
                <div className="mt-2 text-xs text-red-600 font-semibold">
                  ⚠️ Needs Improvement
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Quality Metrics Table */}
      <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Quality Metrics Detail</h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Metric</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Score</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Target</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Trend</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {metrics.metrics.map((metric, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">{metric.name}</td>
                  <td className="py-3 px-4 text-center">
                    <span className={`font-bold ${getScoreColor(metric.score, metric.target)}`}>
                      {metric.unit === 'percentage' ? `${metric.score}%` :
                       metric.unit === 'rating' ? `${metric.score}/5` :
                       metric.unit === 'days' ? `${metric.score} days` :
                       metric.score}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center text-gray-600">
                    {metric.target && (
                      <>
                        {metric.unit === 'percentage' ? `${metric.target}%` :
                         metric.unit === 'rating' ? `${metric.target}/5` :
                         metric.unit === 'days' ? `${metric.target} days` :
                         metric.target}
                      </>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-1">
                      {getTrendIcon(metric.trend)}
                      <span className={
                        metric.trend === 'up' ? 'text-green-600' :
                        metric.trend === 'down' ? 'text-red-600' :
                        'text-gray-600'
                      }>
                        {metric.trendValue > 0 ? '+' : ''}{metric.trendValue}
                        {metric.unit === 'percentage' ? '%' : ''}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    {metric.target && metric.score >= metric.target ? (
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                        On Target
                      </span>
                    ) : metric.target && metric.score >= metric.target - 5 ? (
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">
                        Near Target
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
                        Below Target
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Issues Requiring Attention */}
      <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <AlertCircle className="w-6 h-6 text-red-600" />
          Issues Requiring Partner Attention ({metrics.issues.length})
        </h3>

        {metrics.issues.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2" />
            No quality issues at this time
          </div>
        ) : (
          <div className="space-y-3">
            {metrics.issues.map((issue) => (
              <div
                key={issue.id}
                className={`p-4 rounded-lg border-2 ${getSeverityColor(issue.severity)}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-gray-900">{issue.description}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getSeverityColor(issue.severity)}`}>
                        {issue.severity.toUpperCase()}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <div>Department: <strong>{issue.department}</strong></div>
                      <div>Duration: <strong>{issue.duration}</strong></div>
                      <div>Affected Projects: <strong>{issue.affectedProjects}</strong></div>
                      {issue.assignedTo && (
                        <div>Assigned To: <strong>{issue.assignedTo}</strong></div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-3 p-3 bg-white bg-opacity-50 rounded border border-current">
                  <div className="text-sm font-semibold text-gray-700 mb-1">Action Required:</div>
                  <div className="text-sm text-gray-900">{issue.actionRequired}</div>
                </div>

                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => onScheduleTraining(issue)}
                    className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-semibold flex items-center gap-1"
                  >
                    <Calendar className="w-4 h-4" />
                    Schedule Training
                  </button>
                  <button
                    onClick={() => setShowIssueDetails(issue.id)}
                    className="px-3 py-1 bg-gray-600 text-white rounded-lg hover:bg-gray-700 text-sm font-semibold"
                  >
                    View Details
                  </button>
                  <button className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-semibold">
                    Mark Resolved
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quality Trends Chart */}
      <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Quality Trends (Last 6 Months)</h3>

        <div className="space-y-2">
          {metrics.trends.map((trend, index) => {
            const maxScore = Math.max(...metrics.trends.map(t => t.score));
            const barWidth = (trend.score / maxScore) * 100;

            return (
              <div key={index} className="flex items-center gap-3">
                <div className="w-20 text-sm font-medium text-gray-600">{trend.month}</div>
                <div className="flex-1 bg-gray-100 rounded-full h-8 relative overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      trend.score >= 90 ? 'bg-green-500' :
                      trend.score >= 80 ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}
                    style={{ width: `${barWidth}%` }}
                  />
                  <div className="absolute inset-0 flex items-center justify-between px-3">
                    <span className="text-sm font-bold text-gray-900">{trend.score}%</span>
                    <span className="text-xs text-gray-600">
                      {trend.projects} projects | {trend.issues} issues
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
