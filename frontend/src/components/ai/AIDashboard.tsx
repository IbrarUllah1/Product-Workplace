import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  Activity, 
  Shield, 
  TrendingUp, 
  Users, 
  FileCheck, 
  AlertCircle,
  CheckCircle2,
  BarChart3,
  Clock,
  Sparkles,
  RefreshCw
} from 'lucide-react';

interface AIDashboardProps {
  projectId?: string;
}

interface DashboardStats {
  totalDocuments: number;
  documentsAnalyzed: number;
  risksDetected: number;
  highRisks: number;
  automatedTests: number;
  complianceScore: number;
  workloadEfficiency: number;
  clientResponseRate: number;
}

interface RecentInsight {
  id: string;
  type: 'risk' | 'opportunity' | 'compliance' | 'efficiency';
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: Date;
}

export const AIDashboard: React.FC<AIDashboardProps> = ({ projectId }) => {
  const [stats, setStats] = useState<DashboardStats>({
    totalDocuments: 0,
    documentsAnalyzed: 0,
    risksDetected: 0,
    highRisks: 0,
    automatedTests: 0,
    complianceScore: 0,
    workloadEfficiency: 0,
    clientResponseRate: 0
  });

  const [recentInsights, setRecentInsights] = useState<RecentInsight[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadDashboardData();
  }, [projectId]);

  const loadDashboardData = () => {
    // Simulate loading dashboard data
    // In production, this would fetch from your API
    setStats({
      totalDocuments: 247,
      documentsAnalyzed: 189,
      risksDetected: 23,
      highRisks: 5,
      automatedTests: 156,
      complianceScore: 94,
      workloadEfficiency: 87,
      clientResponseRate: 76
    });

    setRecentInsights([
      {
        id: '1',
        type: 'risk',
        title: 'Unusual Transaction Pattern Detected',
        description: 'Multiple large transactions on same day from same vendor',
        severity: 'high',
        timestamp: new Date()
      },
      {
        id: '2',
        type: 'compliance',
        title: 'Missing GAAP Disclosure',
        description: 'Related party transactions not fully disclosed',
        severity: 'medium',
        timestamp: new Date()
      },
      {
        id: '3',
        type: 'efficiency',
        title: 'Workload Imbalance Detected',
        description: 'Team member A is overloaded by 40%',
        severity: 'medium',
        timestamp: new Date()
      },
      {
        id: '4',
        type: 'opportunity',
        title: 'Automation Opportunity',
        description: 'Cash reconciliation can be automated',
        severity: 'low',
        timestamp: new Date()
      }
    ]);
  };

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      loadDashboardData();
      setLoading(false);
    }, 1000);
  };

  const statCards = [
    {
      icon: FileCheck,
      label: 'Documents Analyzed',
      value: `${stats.documentsAnalyzed}/${stats.totalDocuments}`,
      percentage: Math.round((stats.documentsAnalyzed / stats.totalDocuments) * 100),
      color: 'blue'
    },
    {
      icon: Shield,
      label: 'Risks Detected',
      value: stats.risksDetected.toString(),
      subValue: `${stats.highRisks} high priority`,
      color: stats.highRisks > 10 ? 'red' : stats.highRisks > 5 ? 'yellow' : 'green'
    },
    {
      icon: Activity,
      label: 'Automated Tests',
      value: stats.automatedTests.toString(),
      subValue: 'Running continuously',
      color: 'purple'
    },
    {
      icon: CheckCircle2,
      label: 'Compliance Score',
      value: `${stats.complianceScore}%`,
      percentage: stats.complianceScore,
      color: stats.complianceScore >= 90 ? 'green' : stats.complianceScore >= 75 ? 'yellow' : 'red'
    },
    {
      icon: Users,
      label: 'Workload Efficiency',
      value: `${stats.workloadEfficiency}%`,
      percentage: stats.workloadEfficiency,
      color: 'indigo'
    },
    {
      icon: TrendingUp,
      label: 'Client Response Rate',
      value: `${stats.clientResponseRate}%`,
      percentage: stats.clientResponseRate,
      color: 'teal'
    }
  ];

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'risk': return AlertCircle;
      case 'compliance': return Shield;
      case 'efficiency': return Activity;
      case 'opportunity': return TrendingUp;
      default: return Brain;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-700 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'low': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
              <Brain className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">AI Command Center</h1>
              <p className="text-purple-100">Real-time audit intelligence powered by AI</p>
            </div>
          </div>
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg backdrop-blur-sm transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'bg-blue-100 text-blue-600',
            red: 'bg-red-100 text-red-600',
            yellow: 'bg-yellow-100 text-yellow-600',
            green: 'bg-green-100 text-green-600',
            purple: 'bg-purple-100 text-purple-600',
            indigo: 'bg-indigo-100 text-indigo-600',
            teal: 'bg-teal-100 text-teal-600'
          };

          return (
            <div key={idx} className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-lg ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  {stat.subValue && (
                    <p className="text-xs text-gray-500 mt-1">{stat.subValue}</p>
                  )}
                </div>
              </div>
              {stat.percentage !== undefined && (
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      stat.color === 'green' ? 'bg-green-500' :
                      stat.color === 'blue' ? 'bg-blue-500' :
                      stat.color === 'yellow' ? 'bg-yellow-500' :
                      stat.color === 'red' ? 'bg-red-500' :
                      stat.color === 'purple' ? 'bg-purple-500' :
                      stat.color === 'indigo' ? 'bg-indigo-500' :
                      'bg-teal-500'
                    }`}
                    style={{ width: `${stat.percentage}%` }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* AI Insights */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <h2 className="text-lg font-semibold text-gray-900">Recent AI Insights</h2>
            <span className="ml-auto text-sm text-gray-500">Last 24 hours</span>
          </div>
        </div>
        <div className="divide-y divide-gray-200">
          {recentInsights.map((insight) => {
            const Icon = getInsightIcon(insight.type);
            return (
              <div key={insight.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg ${getSeverityColor(insight.severity)}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{insight.title}</h3>
                      <span className={`px-2 py-0.5 text-xs font-medium rounded uppercase ${
                        insight.severity === 'critical' ? 'bg-red-100 text-red-700' :
                        insight.severity === 'high' ? 'bg-orange-100 text-orange-700' :
                        insight.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {insight.severity}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{insight.description}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Just now
                      </div>
                      <button className="text-purple-600 hover:text-purple-700 font-medium">
                        View Details →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <button className="p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition-all text-left group">
          <Brain className="w-8 h-8 text-purple-600 mb-2 group-hover:scale-110 transition-transform" />
          <h3 className="font-semibold text-gray-900 mb-1">AI Assistant</h3>
          <p className="text-sm text-gray-600">Ask audit questions</p>
        </button>

        <button className="p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all text-left group">
          <Activity className="w-8 h-8 text-blue-600 mb-2 group-hover:scale-110 transition-transform" />
          <h3 className="font-semibold text-gray-900 mb-1">Auto Testing</h3>
          <p className="text-sm text-gray-600">Run automated tests</p>
        </button>

        <button className="p-4 bg-white rounded-lg border border-gray-200 hover:border-green-300 hover:shadow-md transition-all text-left group">
          <Shield className="w-8 h-8 text-green-600 mb-2 group-hover:scale-110 transition-transform" />
          <h3 className="font-semibold text-gray-900 mb-1">Compliance Check</h3>
          <p className="text-sm text-gray-600">Review standards</p>
        </button>

        <button className="p-4 bg-white rounded-lg border border-gray-200 hover:border-orange-300 hover:shadow-md transition-all text-left group">
          <BarChart3 className="w-8 h-8 text-orange-600 mb-2 group-hover:scale-110 transition-transform" />
          <h3 className="font-semibold text-gray-900 mb-1">Risk Analysis</h3>
          <p className="text-sm text-gray-600">Detect anomalies</p>
        </button>
      </div>

      {/* AI Activity Timeline */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">AI Activity</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {[
              { time: '2 min ago', action: 'Analyzed financial statements', status: 'completed' },
              { time: '15 min ago', action: 'Detected 3 high-risk transactions', status: 'attention' },
              { time: '1 hour ago', action: 'Completed compliance scan', status: 'completed' },
              { time: '2 hours ago', action: 'Validated client data submission', status: 'completed' },
              { time: '3 hours ago', action: 'Generated audit recommendations', status: 'completed' }
            ].map((activity, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="relative">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    activity.status === 'completed' ? 'bg-green-100' :
                    activity.status === 'attention' ? 'bg-orange-100' : 'bg-blue-100'
                  }`}>
                    {activity.status === 'completed' ? (
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    ) : activity.status === 'attention' ? (
                      <AlertCircle className="w-4 h-4 text-orange-600" />
                    ) : (
                      <Activity className="w-4 h-4 text-blue-600" />
                    )}
                  </div>
                  {idx < 4 && (
                    <div className="absolute top-8 left-4 w-0.5 h-8 bg-gray-200" />
                  )}
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
