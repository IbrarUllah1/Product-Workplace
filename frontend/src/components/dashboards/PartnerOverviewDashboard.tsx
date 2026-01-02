import React from 'react';
import { useWorkflow } from '../../contexts/WorkflowContext';
import { Building2, DollarSign, TrendingUp, AlertTriangle, Users, Target } from 'lucide-react';

export const PartnerDashboard: React.FC = () => {
  const { currentProject } = useWorkflow();

  if (!currentProject) return <div>Loading...</div>;

  const firmMetrics = {
    activeProjects: 24,
    revenue: 1200000,
    profitMargin: 35,
    utilization: 82
  };

  const portfolioHealth = [
    { category: 'High Risk', count: 3, color: 'red' },
    { category: 'Behind Schedule', count: 2, color: 'yellow' },
    { category: 'Budget Overrun', count: 1, color: 'orange' }
  ];

  const financials = [
    { label: 'Realization Rate', value: '88%', trend: 'up' },
    { label: 'Collection Period', value: '45 days', trend: 'down' },
    { label: 'Client Concentration', value: 'Low', trend: 'stable' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Firm Performance</h1>
        <p className="text-gray-600">Partner Dashboard</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Active Projects</p>
              <p className="text-4xl font-bold">{firmMetrics.activeProjects}</p>
            </div>
            <Building2 size={48} className="opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-600 to-green-700 text-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Revenue</p>
              <p className="text-4xl font-bold">${(firmMetrics.revenue / 1000000).toFixed(1)}M</p>
            </div>
            <DollarSign size={48} className="opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-600 to-purple-700 text-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Profit Margin</p>
              <p className="text-4xl font-bold">{firmMetrics.profitMargin}%</p>
            </div>
            <TrendingUp size={48} className="opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-600 to-orange-700 text-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm">Utilization</p>
              <p className="text-4xl font-bold">{firmMetrics.utilization}%</p>
            </div>
            <Users size={48} className="opacity-80" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Portfolio Health */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle size={20} />
            Portfolio Health
          </h2>
          <div className="space-y-3">
            {portfolioHealth.map((item, idx) => (
              <div key={idx} className={`p-4 rounded-lg border ${
                item.color === 'red' ? 'bg-red-50 border-red-200' :
                item.color === 'yellow' ? 'bg-yellow-50 border-yellow-200' :
                'bg-orange-50 border-orange-200'
              }`}>
                <div className="flex items-center justify-between">
                  <span className="font-medium">{item.category}</span>
                  <span className="text-2xl font-bold">{item.count}</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">projects require attention</p>
              </div>
            ))}
          </div>
        </div>

        {/* Financial Metrics */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <DollarSign size={20} />
            Financial Metrics
          </h2>
          <div className="space-y-4">
            {financials.map((item, idx) => (
              <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">{item.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold">{item.value}</span>
                    {item.trend === 'up' && <TrendingUp size={16} className="text-green-600" />}
                    {item.trend === 'down' && <TrendingUp size={16} className="text-red-600 rotate-180" />}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Current Project Details */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4">Current Project: {currentProject.name}</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Progress</p>
              <p className="text-2xl font-bold text-blue-600">{currentProject.progress}%</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Budget Status</p>
              <p className="text-2xl font-bold text-green-600">On Track</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Client Satisfaction</p>
              <p className="text-2xl font-bold text-purple-600">{currentProject.clientSatisfaction || 4.5}/5</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
