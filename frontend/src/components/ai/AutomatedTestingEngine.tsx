import React, { useState, useMemo } from 'react';
import { Play, Pause, CheckCircle, AlertTriangle, Target, TrendingUp, FileSpreadsheet, Zap, Brain, Activity } from 'lucide-react';

// Automated Testing Types
export interface TestProcedure {
  id: string;
  name: string;
  category: 'substantive' | 'control' | 'analytical' | 'compliance';
  description: string;
  automated: boolean;
  estimatedTimeManual: number; // minutes
  estimatedTimeAutomated: number; // minutes
  riskLevel: 'high' | 'medium' | 'low';
  requiredData: string[];
  status: 'not-started' | 'running' | 'completed' | 'failed';
  progress: number; // 0-100
  results?: TestResult;
}

export interface TestResult {
  testId: string;
  executedAt: string;
  duration: number; // seconds
  totalSamples: number;
  samplesWithExceptions: number;
  exceptionRate: number; // percentage
  confidenceLevel: number; // percentage
  exceptions: Exception[];
  conclusion: 'pass' | 'fail' | 'requires-review';
  aiInsights: string[];
  recommendations: string[];
}

export interface Exception {
  id: string;
  sampleId: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  type: string; // e.g., "Missing documentation", "Amount mismatch"
  description: string;
  details: any;
  suggestedAction: string;
  autoResolvable: boolean;
}

export interface SamplingConfig {
  populationSize: number;
  confidenceLevel: number; // 90, 95, 99
  errorMargin: number; // 1-10%
  stratified: boolean;
  riskBasedSelection: boolean;
  calculatedSampleSize: number;
}

export interface AutomatedTestingEngineProps {
  procedures: TestProcedure[];
  onRunTest?: (procedureId: string) => void;
  onViewResults?: (result: TestResult) => void;
}

export const AutomatedTestingEngine: React.FC<AutomatedTestingEngineProps> = ({
  procedures,
  onRunTest,
  onViewResults
}) => {
  const [selectedTest, setSelectedTest] = useState<TestProcedure | null>(null);
  const [samplingConfig, setSamplingConfig] = useState<SamplingConfig>({
    populationSize: 1000,
    confidenceLevel: 95,
    errorMargin: 5,
    stratified: true,
    riskBasedSelection: true,
    calculatedSampleSize: 0
  });
  const [showSamplingCalculator, setShowSamplingCalculator] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>('all');

  // Calculate sample size using statistical formula
  const calculateSampleSize = (config: SamplingConfig): number => {
    const { populationSize, confidenceLevel, errorMargin } = config;
    
    // Z-score based on confidence level
    const zScores: { [key: number]: number } = {
      90: 1.645,
      95: 1.96,
      99: 2.576
    };
    
    const z = zScores[confidenceLevel] || 1.96;
    const p = 0.5; // Maximum variability
    const e = errorMargin / 100;
    
    // Sample size formula
    const numerator = (z * z * p * (1 - p)) / (e * e);
    const denominator = 1 + ((z * z * p * (1 - p)) / (e * e * populationSize));
    
    return Math.ceil(numerator / denominator);
  };

  // Update calculated sample size when config changes
  React.useEffect(() => {
    const calculated = calculateSampleSize(samplingConfig);
    setSamplingConfig(prev => ({ ...prev, calculatedSampleSize: calculated }));
  }, [samplingConfig.populationSize, samplingConfig.confidenceLevel, samplingConfig.errorMargin]);

  // Calculate statistics
  const statistics = useMemo(() => {
    const total = procedures.length;
    const automated = procedures.filter(p => p.automated).length;
    const completed = procedures.filter(p => p.status === 'completed').length;
    const running = procedures.filter(p => p.status === 'running').length;
    const timeSaved = procedures.reduce((sum, p) => 
      p.automated ? sum + (p.estimatedTimeManual - p.estimatedTimeAutomated) : sum, 0
    );
    const automationRate = total > 0 ? Math.round((automated / total) * 100) : 0;

    return {
      total,
      automated,
      completed,
      running,
      timeSaved: Math.round(timeSaved),
      automationRate
    };
  }, [procedures]);

  // Filter procedures
  const filteredProcedures = useMemo(() => {
    if (filterCategory === 'all') return procedures;
    return procedures.filter(p => p.category === filterCategory);
  }, [procedures, filterCategory]);

  const getCategoryColor = (category: TestProcedure['category']) => {
    switch (category) {
      case 'substantive': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'control': return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'analytical': return 'bg-green-100 text-green-800 border-green-300';
      case 'compliance': return 'bg-orange-100 text-orange-800 border-orange-300';
    }
  };

  const getRiskColor = (risk: TestProcedure['riskLevel']) => {
    switch (risk) {
      case 'high': return 'bg-red-600 text-white';
      case 'medium': return 'bg-yellow-600 text-white';
      case 'low': return 'bg-green-600 text-white';
    }
  };

  const getConclusionColor = (conclusion: TestResult['conclusion']) => {
    switch (conclusion) {
      case 'pass': return 'bg-green-100 text-green-800 border-green-300';
      case 'fail': return 'bg-red-100 text-red-800 border-red-300';
      case 'requires-review': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    }
  };

  const getSeverityColor = (severity: Exception['severity']) => {
    switch (severity) {
      case 'critical': return 'text-red-600 bg-red-50 border-red-200';
      case 'high': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-blue-600 bg-blue-50 border-blue-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">AutoAudit Testing Suite</h2>
            <p className="text-sm text-gray-600 mt-1">
              AI-powered automated testing procedures - Cut testing time by 40%
            </p>
          </div>
          <Brain className="h-8 w-8 text-purple-600" />
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-6 gap-4">
          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <div className="flex items-center justify-between">
              <FileSpreadsheet className="h-5 w-5 text-purple-600" />
              <span className="text-2xl font-bold text-purple-600">{statistics.total}</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Total Tests</div>
          </div>

          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="flex items-center justify-between">
              <Zap className="h-5 w-5 text-green-600" />
              <span className="text-2xl font-bold text-green-600">{statistics.automated}</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Automated</div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center justify-between">
              <CheckCircle className="h-5 w-5 text-blue-600" />
              <span className="text-2xl font-bold text-blue-600">{statistics.completed}</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Completed</div>
          </div>

          <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
            <div className="flex items-center justify-between">
              <Activity className="h-5 w-5 text-yellow-600" />
              <span className="text-2xl font-bold text-yellow-600">{statistics.running}</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Running</div>
          </div>

          <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
            <div className="flex items-center justify-between">
              <TrendingUp className="h-5 w-5 text-indigo-600" />
              <span className="text-2xl font-bold text-indigo-600">{statistics.automationRate}%</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Automation</div>
          </div>

          <div className="bg-pink-50 rounded-lg p-4 border border-pink-200">
            <div className="flex items-center justify-between">
              <Target className="h-5 w-5 text-pink-600" />
              <span className="text-2xl font-bold text-pink-600">{statistics.timeSaved}m</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Time Saved</div>
          </div>
        </div>
      </div>

      {/* Actions Bar */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Categories</option>
              <option value="substantive">Substantive Tests</option>
              <option value="control">Control Tests</option>
              <option value="analytical">Analytical Procedures</option>
              <option value="compliance">Compliance Tests</option>
            </select>

            <button
              onClick={() => setShowSamplingCalculator(true)}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center space-x-2"
            >
              <Target className="h-4 w-4" />
              <span>Smart Sampling Calculator</span>
            </button>
          </div>

          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center space-x-2">
            <Play className="h-4 w-4" />
            <span>Run All Automated Tests</span>
          </button>
        </div>
      </div>

      {/* Test Procedures List */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Test Procedure</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Risk</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Automation</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Time Savings</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredProcedures.map((procedure) => {
                const timeSavings = procedure.automated 
                  ? procedure.estimatedTimeManual - procedure.estimatedTimeAutomated 
                  : 0;
                const savingsPercent = procedure.automated 
                  ? Math.round((timeSavings / procedure.estimatedTimeManual) * 100) 
                  : 0;

                return (
                  <tr key={procedure.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-gray-900">{procedure.name}</div>
                        <div className="text-sm text-gray-500">{procedure.description}</div>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs border ${getCategoryColor(procedure.category)}`}>
                        {procedure.category}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRiskColor(procedure.riskLevel)}`}>
                        {procedure.riskLevel.toUpperCase()}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-center">
                      {procedure.automated ? (
                        <div className="flex items-center justify-center">
                          <Zap className="h-4 w-4 text-green-600 mr-1" />
                          <span className="text-green-600 font-medium">Auto</span>
                        </div>
                      ) : (
                        <span className="text-gray-400">Manual</span>
                      )}
                    </td>

                    <td className="px-6 py-4 text-center">
                      {procedure.automated ? (
                        <div>
                          <div className="font-medium text-green-600">-{timeSavings}m</div>
                          <div className="text-xs text-gray-500">({savingsPercent}% faster)</div>
                        </div>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>

                    <td className="px-6 py-4 text-center">
                      {procedure.status === 'running' && (
                        <div>
                          <div className="flex items-center justify-center mb-1">
                            <Activity className="h-4 w-4 text-blue-600 animate-pulse mr-1" />
                            <span className="text-blue-600 font-medium">Running...</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all"
                              style={{ width: `${procedure.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      )}
                      {procedure.status === 'completed' && (
                        <div className="flex items-center justify-center">
                          <CheckCircle className="h-4 w-4 text-green-600 mr-1" />
                          <span className="text-green-600">Completed</span>
                        </div>
                      )}
                      {procedure.status === 'failed' && (
                        <div className="flex items-center justify-center">
                          <AlertTriangle className="h-4 w-4 text-red-600 mr-1" />
                          <span className="text-red-600">Failed</span>
                        </div>
                      )}
                      {procedure.status === 'not-started' && (
                        <span className="text-gray-400">Not Started</span>
                      )}
                    </td>

                    <td className="px-6 py-4 text-center space-x-2">
                      {procedure.automated && procedure.status === 'not-started' && (
                        <button
                          onClick={() => onRunTest?.(procedure.id)}
                          className="px-3 py-1 bg-purple-600 text-white rounded hover:bg-purple-700 text-sm"
                        >
                          <Play className="h-3 w-3 inline mr-1" />
                          Run
                        </button>
                      )}
                      {procedure.status === 'completed' && procedure.results && (
                        <button
                          onClick={() => {
                            setSelectedTest(procedure);
                            onViewResults?.(procedure.results!);
                          }}
                          className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                        >
                          View Results
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Smart Sampling Calculator Modal */}
      {showSamplingCalculator && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4">
            <div className="p-6 border-b bg-purple-50">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Smart Sampling Calculator</h3>
                  <p className="text-sm text-gray-600 mt-1">AI-powered statistical sample size calculation</p>
                </div>
                <button
                  onClick={() => setShowSamplingCalculator(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="text-2xl">×</span>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Input Parameters */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Population Size
                  </label>
                  <input
                    type="number"
                    value={samplingConfig.populationSize}
                    onChange={(e) => setSamplingConfig(prev => ({ ...prev, populationSize: parseInt(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    min="1"
                  />
                  <p className="text-xs text-gray-500 mt-1">Total number of items in population</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confidence Level
                  </label>
                  <select
                    value={samplingConfig.confidenceLevel}
                    onChange={(e) => setSamplingConfig(prev => ({ ...prev, confidenceLevel: parseInt(e.target.value) }))}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="90">90%</option>
                    <option value="95">95%</option>
                    <option value="99">99%</option>
                  </select>
                  <p className="text-xs text-gray-500 mt-1">Statistical confidence level</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Error Margin
                  </label>
                  <input
                    type="number"
                    value={samplingConfig.errorMargin}
                    onChange={(e) => setSamplingConfig(prev => ({ ...prev, errorMargin: parseFloat(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                    min="1"
                    max="10"
                    step="0.5"
                  />
                  <p className="text-xs text-gray-500 mt-1">Acceptable margin of error (%)</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sampling Method
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={samplingConfig.stratified}
                        onChange={(e) => setSamplingConfig(prev => ({ ...prev, stratified: e.target.checked }))}
                        className="rounded text-purple-600 focus:ring-purple-500"
                      />
                      <span className="ml-2 text-sm">Stratified Sampling</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={samplingConfig.riskBasedSelection}
                        onChange={(e) => setSamplingConfig(prev => ({ ...prev, riskBasedSelection: e.target.checked }))}
                        className="rounded text-purple-600 focus:ring-purple-500"
                      />
                      <span className="ml-2 text-sm">Risk-Based Selection</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Calculated Result */}
              <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-6">
                <div className="text-center">
                  <div className="text-sm text-gray-600 mb-2">Recommended Sample Size</div>
                  <div className="text-5xl font-bold text-purple-600 mb-2">
                    {samplingConfig.calculatedSampleSize}
                  </div>
                  <div className="text-sm text-gray-600">
                    {((samplingConfig.calculatedSampleSize / samplingConfig.populationSize) * 100).toFixed(1)}% of population
                  </div>
                </div>
              </div>

              {/* AI Recommendations */}
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <div className="flex items-start space-x-2">
                  <Brain className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">AI Recommendations</h4>
                    <ul className="space-y-1 text-sm text-gray-700">
                      <li>✓ Sample size meets ISA 530 (Audit Sampling) requirements</li>
                      {samplingConfig.riskBasedSelection && (
                        <li>✓ Risk-based selection will prioritize high-risk/high-value items</li>
                      )}
                      {samplingConfig.stratified && (
                        <li>✓ Stratification will ensure representative sample across categories</li>
                      )}
                      <li>💡 Consider increasing confidence level to 99% for high-risk areas</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-gray-50 border-t flex justify-between">
              <button
                onClick={() => setShowSamplingCalculator(false)}
                className="px-4 py-2 border rounded-lg hover:bg-white"
              >
                Cancel
              </button>
              <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                Apply to Test
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Test Results Detail Modal */}
      {selectedTest && selectedTest.results && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 my-8 max-h-[90vh] overflow-y-auto">
            <div className={`p-6 border-b-4 ${getConclusionColor(selectedTest.results.conclusion)}`}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedTest.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">Test Results & Exceptions</p>
                </div>
                <button
                  onClick={() => setSelectedTest(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="text-2xl">×</span>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Test Summary */}
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-sm text-gray-600">Total Samples</div>
                  <div className="text-2xl font-bold text-gray-900">{selectedTest.results.totalSamples}</div>
                </div>
                <div className="bg-red-50 rounded-lg p-4">
                  <div className="text-sm text-gray-600">Exceptions</div>
                  <div className="text-2xl font-bold text-red-600">{selectedTest.results.samplesWithExceptions}</div>
                </div>
                <div className="bg-yellow-50 rounded-lg p-4">
                  <div className="text-sm text-gray-600">Exception Rate</div>
                  <div className="text-2xl font-bold text-yellow-600">{selectedTest.results.exceptionRate.toFixed(1)}%</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="text-sm text-gray-600">Confidence</div>
                  <div className="text-2xl font-bold text-green-600">{selectedTest.results.confidenceLevel}%</div>
                </div>
              </div>

              {/* Conclusion */}
              <div className={`rounded-lg p-4 border-2 ${getConclusionColor(selectedTest.results.conclusion)}`}>
                <div className="flex items-center space-x-3">
                  {selectedTest.results.conclusion === 'pass' && <CheckCircle className="h-6 w-6" />}
                  {selectedTest.results.conclusion === 'fail' && <AlertTriangle className="h-6 w-6" />}
                  {selectedTest.results.conclusion === 'requires-review' && <AlertTriangle className="h-6 w-6" />}
                  <div>
                    <div className="font-semibold text-lg">
                      {selectedTest.results.conclusion === 'pass' && 'Test Passed'}
                      {selectedTest.results.conclusion === 'fail' && 'Test Failed'}
                      {selectedTest.results.conclusion === 'requires-review' && 'Requires Review'}
                    </div>
                    <div className="text-sm mt-1">
                      Executed in {selectedTest.results.duration}s at {new Date(selectedTest.results.executedAt).toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Insights */}
              {selectedTest.results.aiInsights.length > 0 && (
                <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                  <div className="flex items-start space-x-2">
                    <Brain className="h-5 w-5 text-purple-600 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 mb-2">AI Insights</h4>
                      <ul className="space-y-1 text-sm text-gray-700">
                        {selectedTest.results.aiInsights.map((insight, i) => (
                          <li key={i}>{insight}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Exceptions List */}
              {selectedTest.results.exceptions.length > 0 && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">
                    Exceptions ({selectedTest.results.exceptions.length})
                  </h4>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {selectedTest.results.exceptions.map((exception) => (
                      <div key={exception.id} className={`border rounded-lg p-4 ${getSeverityColor(exception.severity)}`}>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-medium">{exception.type}</span>
                              <span className="text-xs px-2 py-0.5 bg-white rounded-full">
                                {exception.severity}
                              </span>
                            </div>
                            <p className="text-sm mb-2">{exception.description}</p>
                            <div className="text-xs text-gray-600">
                              Sample ID: {exception.sampleId}
                            </div>
                            <div className="mt-2 text-sm">
                              <strong>Suggested Action:</strong> {exception.suggestedAction}
                            </div>
                          </div>
                          {exception.autoResolvable && (
                            <button className="ml-4 px-3 py-1 bg-white text-sm rounded hover:bg-gray-50 border">
                              Auto-Resolve
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recommendations */}
              {selectedTest.results.recommendations.length > 0 && (
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <h4 className="font-medium text-gray-900 mb-2">Recommendations</h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    {selectedTest.results.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="p-6 bg-gray-50 border-t flex justify-between">
              <button
                onClick={() => setSelectedTest(null)}
                className="px-4 py-2 border rounded-lg hover:bg-white"
              >
                Close
              </button>
              <div className="space-x-2">
                <button className="px-4 py-2 border rounded-lg hover:bg-white">
                  Export Results
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Generate Work Paper
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AutomatedTestingEngine;
