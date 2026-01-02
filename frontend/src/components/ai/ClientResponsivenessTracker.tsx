import React, { useState, useMemo } from 'react';
import { TrendingDown, TrendingUp, Clock, AlertTriangle, CheckCircle, Target, Calendar, BarChart3, Users } from 'lucide-react';

// Client Responsiveness Types
export interface ClientMetrics {
  clientId: string;
  clientName: string;
  totalRequests: number;
  completedOnTime: number;
  averageResponseTime: number; // in days
  extensionsRequested: number;
  missedDeadlines: number;
  responsivenessScore: number; // 0-100
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  predictedDelayProbability: number; // 0-100
  lastInteractionDate: string;
  trendDirection: 'improving' | 'stable' | 'declining';
  communicationQuality: number; // 0-100
}

export interface ResponsePattern {
  timeOfDay: string; // e.g., "morning", "afternoon", "evening"
  dayOfWeek: string;
  typicalResponseTime: number; // in hours
  qualityOfResponse: 'complete' | 'partial' | 'unclear';
}

export interface ClientResponsivenessTrackerProps {
  clients: ClientMetrics[];
  onClientSelect?: (client: ClientMetrics) => void;
  showPredictions?: boolean;
}

export const ClientResponsivenessTracker: React.FC<ClientResponsivenessTrackerProps> = ({
  clients,
  onClientSelect,
  showPredictions = true
}) => {
  const [sortBy, setSortBy] = useState<'score' | 'risk' | 'name'>('score');
  const [filterRisk, setFilterRisk] = useState<string>('all');
  const [selectedClient, setSelectedClient] = useState<ClientMetrics | null>(null);

  // Calculate aggregate statistics
  const statistics = useMemo(() => {
    const totalClients = clients.length;
    const highRiskClients = clients.filter(c => c.riskLevel === 'high' || c.riskLevel === 'critical').length;
    const avgScore = clients.reduce((sum, c) => sum + c.responsivenessScore, 0) / totalClients;
    const avgResponseTime = clients.reduce((sum, c) => sum + c.averageResponseTime, 0) / totalClients;
    const predictedDelays = clients.filter(c => c.predictedDelayProbability > 60).length;

    return {
      totalClients,
      highRiskClients,
      avgScore: Math.round(avgScore),
      avgResponseTime: avgResponseTime.toFixed(1),
      predictedDelays
    };
  }, [clients]);

  // Sort and filter clients
  const sortedClients = useMemo(() => {
    let filtered = clients;
    
    if (filterRisk !== 'all') {
      filtered = clients.filter(c => c.riskLevel === filterRisk);
    }

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'score':
          return b.responsivenessScore - a.responsivenessScore;
        case 'risk':
          const riskOrder = { critical: 4, high: 3, medium: 2, low: 1 };
          return riskOrder[b.riskLevel] - riskOrder[a.riskLevel];
        case 'name':
          return a.clientName.localeCompare(b.clientName);
        default:
          return 0;
      }
    });
  }, [clients, sortBy, filterRisk]);

  const getRiskColor = (riskLevel: ClientMetrics['riskLevel']) => {
    switch (riskLevel) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-300';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low': return 'bg-green-100 text-green-800 border-green-300';
    }
  };

  const getRiskBadgeColor = (riskLevel: ClientMetrics['riskLevel']) => {
    switch (riskLevel) {
      case 'critical': return 'bg-red-600 text-white';
      case 'high': return 'bg-orange-600 text-white';
      case 'medium': return 'bg-yellow-600 text-white';
      case 'low': return 'bg-green-600 text-white';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    if (score >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  const getTrendIcon = (trend: ClientMetrics['trendDirection']) => {
    switch (trend) {
      case 'improving':
        return <TrendingUp className="h-4 w-4 text-green-600" />;
      case 'declining':
        return <TrendingDown className="h-4 w-4 text-red-600" />;
      case 'stable':
        return <div className="h-4 w-4 bg-blue-600 rounded-full"></div>;
    }
  };

  const handleClientClick = (client: ClientMetrics) => {
    setSelectedClient(client);
    onClientSelect?.(client);
  };

  return (
    <div className="space-y-6">
      {/* Header & Statistics */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Client Responsiveness Tracker</h2>
            <p className="text-sm text-gray-600 mt-1">
              AI-powered predictions to identify clients likely to cause delays
            </p>
          </div>
          <Target className="h-8 w-8 text-blue-600" />
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-5 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center justify-between">
              <Users className="h-5 w-5 text-blue-600" />
              <span className="text-2xl font-bold text-blue-600">{statistics.totalClients}</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Total Clients</div>
          </div>

          <div className="bg-red-50 rounded-lg p-4 border border-red-200">
            <div className="flex items-center justify-between">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <span className="text-2xl font-bold text-red-600">{statistics.highRiskClients}</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">High Risk</div>
          </div>

          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="flex items-center justify-between">
              <BarChart3 className="h-5 w-5 text-green-600" />
              <span className="text-2xl font-bold text-green-600">{statistics.avgScore}</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Avg Score</div>
          </div>

          <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
            <div className="flex items-center justify-between">
              <Clock className="h-5 w-5 text-yellow-600" />
              <span className="text-2xl font-bold text-yellow-600">{statistics.avgResponseTime}</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Avg Days</div>
          </div>

          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <div className="flex items-center justify-between">
              <Calendar className="h-5 w-5 text-purple-600" />
              <span className="text-2xl font-bold text-purple-600">{statistics.predictedDelays}</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Predicted Delays</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mr-2">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="px-3 py-1.5 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
              >
                <option value="score">Responsiveness Score</option>
                <option value="risk">Risk Level</option>
                <option value="name">Client Name</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mr-2">Filter:</label>
              <select
                value={filterRisk}
                onChange={(e) => setFilterRisk(e.target.value)}
                className="px-3 py-1.5 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Risk Levels</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>

          <div className="text-sm text-gray-600">
            Showing {sortedClients.length} of {clients.length} clients
          </div>
        </div>
      </div>

      {/* Client List */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Score</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Risk Level</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Avg Response</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">On-Time Rate</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Trend</th>
              {showPredictions && (
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Delay Risk</th>
              )}
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {sortedClients.map((client) => {
              const onTimeRate = client.totalRequests > 0
                ? Math.round((client.completedOnTime / client.totalRequests) * 100)
                : 0;

              return (
                <tr
                  key={client.clientId}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => handleClientClick(client)}
                >
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-900">{client.clientName}</div>
                      <div className="text-sm text-gray-500">
                        {client.totalRequests} requests • Last: {new Date(client.lastInteractionDate).toLocaleDateString()}
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-center">
                    <div className={`text-2xl font-bold ${getScoreColor(client.responsivenessScore)}`}>
                      {client.responsivenessScore}
                    </div>
                  </td>

                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRiskBadgeColor(client.riskLevel)}`}>
                      {client.riskLevel.toUpperCase()}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center">
                      <Clock className="h-4 w-4 text-gray-400 mr-1" />
                      <span className="font-medium">{client.averageResponseTime.toFixed(1)}</span>
                      <span className="text-sm text-gray-500 ml-1">days</span>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center">
                      {onTimeRate >= 80 ? (
                        <CheckCircle className="h-4 w-4 text-green-600 mr-1" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-orange-600 mr-1" />
                      )}
                      <span className={`font-medium ${onTimeRate >= 80 ? 'text-green-600' : 'text-orange-600'}`}>
                        {onTimeRate}%
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center">
                      {getTrendIcon(client.trendDirection)}
                      <span className="text-sm ml-1 capitalize">{client.trendDirection}</span>
                    </div>
                  </td>

                  {showPredictions && (
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center">
                        <div className="w-full max-w-[100px]">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className={`font-medium ${client.predictedDelayProbability > 60 ? 'text-red-600' : 'text-gray-600'}`}>
                              {client.predictedDelayProbability}%
                            </span>
                          </div>
                          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${client.predictedDelayProbability > 60 ? 'bg-red-600' : 'bg-blue-600'}`}
                              style={{ width: `${client.predictedDelayProbability}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </td>
                  )}

                  <td className="px-6 py-4 text-center">
                    <button
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleClientClick(client);
                      }}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Selected Client Detail Modal */}
      {selectedClient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className={`p-6 border-b-4 ${getRiskColor(selectedClient.riskLevel)}`}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedClient.clientName}</h3>
                  <p className="text-sm text-gray-600 mt-1">Detailed Responsiveness Analysis</p>
                </div>
                <button
                  onClick={() => setSelectedClient(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="text-2xl">×</span>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Score Breakdown */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Score Breakdown</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600">Responsiveness Score</div>
                    <div className={`text-3xl font-bold ${getScoreColor(selectedClient.responsivenessScore)}`}>
                      {selectedClient.responsivenessScore}/100
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600">Communication Quality</div>
                    <div className={`text-3xl font-bold ${getScoreColor(selectedClient.communicationQuality)}`}>
                      {selectedClient.communicationQuality}/100
                    </div>
                  </div>
                </div>
              </div>

              {/* Performance Metrics */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Performance Metrics</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Average Response Time</span>
                    <span className="font-medium">{selectedClient.averageResponseTime.toFixed(1)} days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Completed On Time</span>
                    <span className="font-medium">{selectedClient.completedOnTime} / {selectedClient.totalRequests}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Extensions Requested</span>
                    <span className="font-medium text-yellow-600">{selectedClient.extensionsRequested}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Missed Deadlines</span>
                    <span className="font-medium text-red-600">{selectedClient.missedDeadlines}</span>
                  </div>
                </div>
              </div>

              {/* AI Prediction */}
              {showPredictions && (
                <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                  <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                    <AlertTriangle className="h-5 w-5 text-purple-600 mr-2" />
                    AI Delay Prediction
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Probability of Delay</span>
                      <span className={`font-bold ${selectedClient.predictedDelayProbability > 60 ? 'text-red-600' : 'text-green-600'}`}>
                        {selectedClient.predictedDelayProbability}%
                      </span>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${selectedClient.predictedDelayProbability > 60 ? 'bg-red-600' : 'bg-green-600'}`}
                        style={{ width: `${selectedClient.predictedDelayProbability}%` }}
                      ></div>
                    </div>
                    {selectedClient.predictedDelayProbability > 60 && (
                      <div className="text-sm text-gray-700 mt-2">
                        ⚠️ <strong>Recommendation:</strong> Send early reminders and consider scheduling a check-in call
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Trend Analysis */}
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Performance Trend</h4>
                <div className="flex items-center space-x-2">
                  {getTrendIcon(selectedClient.trendDirection)}
                  <span className="text-lg font-medium capitalize">{selectedClient.trendDirection}</span>
                  {selectedClient.trendDirection === 'improving' && (
                    <span className="text-sm text-green-600">✓ Client is showing improvement</span>
                  )}
                  {selectedClient.trendDirection === 'declining' && (
                    <span className="text-sm text-red-600">⚠ Client responsiveness is declining</span>
                  )}
                  {selectedClient.trendDirection === 'stable' && (
                    <span className="text-sm text-blue-600">→ Client maintaining consistent performance</span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-4 border-t">
                <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Send Proactive Reminder
                </button>
                <button className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  Schedule Check-in
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientResponsivenessTracker;
