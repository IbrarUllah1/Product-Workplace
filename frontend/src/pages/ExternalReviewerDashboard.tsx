import React, { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import {
  Eye, Award, TrendingUp, FileText, CheckCircle, Star,
  BarChart3, Target, Users, Clock, AlertCircle
} from 'lucide-react';
import { authService } from '../services/authService';
import type { ExternalReviewerDashboardData } from '../types/rbac';
import { useNavigate } from 'react-router-dom';

const ExternalReviewerDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState<ExternalReviewerDashboardData | null>(null);
  const [activeView, setActiveView] = useState<'assignments' | 'reviews' | 'recommendations' | 'benchmarks'>('assignments');

  useEffect(() => {
    const user = authService.getCurrentUser();
    if (!user) {
      navigate('/login');
      return;
    }
    setDashboardData(getMockExternalReviewerData());
  }, [navigate]);

  if (!dashboardData) return <Layout title="Loading..."><div className="flex justify-center p-8"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div></div></Layout>;

  return (
    <Layout title="External Reviewer Dashboard">
      {/* Header */}
      <div className="mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-6 text-white">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <Eye size={36} />
          External Reviewer Dashboard
        </h1>
        <p className="text-indigo-100">{dashboardData.profile.name} • {dashboardData.reviewAssignments.length} Active Reviews</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white p-5 rounded-lg shadow-sm border-2 border-indigo-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center">
              <FileText className="text-indigo-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-indigo-600">{dashboardData.reviewAssignments.length}</div>
              <div className="text-sm text-gray-600">Active Reviews</div>
            </div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-lg shadow-sm border-2 border-green-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="text-green-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">{dashboardData.qualityReviews.filter(r => r.status === 'completed').length}</div>
              <div className="text-sm text-gray-600">Completed</div>
            </div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-lg shadow-sm border-2 border-purple-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
              <Award className="text-purple-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">{dashboardData.qualityReviews.reduce((sum, r) => sum + r.overallScore, 0) / dashboardData.qualityReviews.length}</div>
              <div className="text-sm text-gray-600">Avg Score</div>
            </div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-lg shadow-sm border-2 border-blue-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <Users className="text-blue-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">{dashboardData.peerReviews.length}</div>
              <div className="text-sm text-gray-600">Peer Reviews</div>
            </div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-lg shadow-sm border-2 border-orange-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
              <Target className="text-orange-600" size={24} />
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-600">{dashboardData.recommendations.length}</div>
              <div className="text-sm text-gray-600">Recommendations</div>
            </div>
          </div>
        </div>
      </div>

      {/* View Navigation */}
      <div className="mb-6 flex gap-2">
        <button onClick={() => setActiveView('assignments')} className={`px-6 py-3 rounded-lg font-semibold ${activeView === 'assignments' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 border-2 border-gray-200'}`}>
          Review Assignments
        </button>
        <button onClick={() => setActiveView('reviews')} className={`px-6 py-3 rounded-lg font-semibold ${activeView === 'reviews' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 border-2 border-gray-200'}`}>
          Quality Reviews
        </button>
        <button onClick={() => setActiveView('recommendations')} className={`px-6 py-3 rounded-lg font-semibold ${activeView === 'recommendations' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 border-2 border-gray-200'}`}>
          Recommendations ({dashboardData.recommendations.length})
        </button>
        <button onClick={() => setActiveView('benchmarks')} className={`px-6 py-3 rounded-lg font-semibold ${activeView === 'benchmarks' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 border-2 border-gray-200'}`}>
          Benchmarks
        </button>
      </div>

      {/* Assignments View */}
      {activeView === 'assignments' && (
        <div className="space-y-4">
          {dashboardData.reviewAssignments.map((assignment) => (
            <div key={assignment.id} className={`bg-white rounded-lg shadow-sm border-2 p-6 ${
              assignment.priority === 'high' ? 'border-orange-300 bg-orange-50' : 'border-gray-200'
            }`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">{assignment.projectName}</h3>
                  <p className="text-gray-600 mb-2">{assignment.firm}</p>
                  <p className="text-sm text-gray-500">Type: {assignment.reviewType}</p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    assignment.status === 'completed' ? 'bg-green-100 text-green-700' :
                    assignment.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {assignment.status.toUpperCase().replace('-', ' ')}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    assignment.priority === 'high' ? 'bg-red-100 text-red-700' :
                    assignment.priority === 'medium' ? 'bg-orange-100 text-orange-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {assignment.priority.toUpperCase()} PRIORITY
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 mb-4">
                <div>
                  <div className="text-sm text-gray-600">Assigned Date</div>
                  <div className="font-semibold">{new Date(assignment.assignedDate).toLocaleDateString()}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Due Date</div>
                  <div className="font-semibold">{new Date(assignment.dueDate).toLocaleDateString()}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Scope</div>
                  <div className="font-semibold">{assignment.scope}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Documents</div>
                  <div className="font-semibold">{assignment.documents} files</div>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 font-semibold">
                  {assignment.status === 'assigned' ? 'Start Review' : 'Continue Review'}
                </button>
                <button className="flex-1 border-2 border-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-100 font-semibold">View Documents</button>
                {assignment.status === 'in-progress' && (
                  <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 font-semibold">Submit Review</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quality Reviews View */}
      {activeView === 'reviews' && (
        <div className="space-y-4">
          {dashboardData.qualityReviews.map((review) => (
            <div key={review.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">{review.projectName}</h3>
                  <p className="text-gray-600 mb-2">{review.firm}</p>
                  <p className="text-sm text-gray-500">Reviewed: {new Date(review.reviewDate).toLocaleDateString()}</p>
                </div>
                <div className="text-center">
                  <div className={`text-4xl font-bold mb-1 ${
                    review.overallScore >= 90 ? 'text-green-600' :
                    review.overallScore >= 75 ? 'text-blue-600' :
                    review.overallScore >= 60 ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {review.overallScore}
                  </div>
                  <div className="text-sm text-gray-600">Overall Score</div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 mb-4">
                <div className="text-center p-3 bg-blue-50 rounded">
                  <div className="text-2xl font-bold text-blue-600">{review.technicalAccuracy}</div>
                  <div className="text-xs text-gray-600">Technical</div>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded">
                  <div className="text-2xl font-bold text-purple-600">{review.documentation}</div>
                  <div className="text-xs text-gray-600">Documentation</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded">
                  <div className="text-2xl font-bold text-green-600">{review.compliance}</div>
                  <div className="text-xs text-gray-600">Compliance</div>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded">
                  <div className="text-2xl font-bold text-orange-600">{review.methodology}</div>
                  <div className="text-xs text-gray-600">Methodology</div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                {review.findings.length > 0 && (
                  <div className="p-3 bg-yellow-50 rounded border border-yellow-200">
                    <p className="text-sm font-semibold text-yellow-700 mb-1">Findings:</p>
                    <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                      {review.findings.map((finding, idx) => (
                        <li key={idx}>{finding}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {review.recommendations.length > 0 && (
                  <div className="p-3 bg-blue-50 rounded border border-blue-200">
                    <p className="text-sm font-semibold text-blue-700 mb-1">Recommendations:</p>
                    <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                      {review.recommendations.map((rec, idx) => (
                        <li key={idx}>{rec}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 font-semibold">View Full Report</button>
                <button className="flex-1 border-2 border-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-100 font-semibold">Download PDF</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Recommendations View */}
      {activeView === 'recommendations' && (
        <div className="space-y-4">
          {dashboardData.recommendations.map((rec) => (
            <div key={rec.id} className={`bg-white rounded-lg shadow-sm border-2 p-5 ${
              rec.priority === 'high' ? 'border-red-300 bg-red-50' :
              rec.priority === 'medium' ? 'border-orange-300 bg-orange-50' :
              'border-gray-200'
            }`}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold">{rec.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      rec.priority === 'high' ? 'bg-red-100 text-red-700' :
                      rec.priority === 'medium' ? 'bg-orange-100 text-orange-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {rec.priority.toUpperCase()} PRIORITY
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      rec.status === 'implemented' ? 'bg-green-100 text-green-700' :
                      rec.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {rec.status.toUpperCase().replace('-', ' ')}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-2">{rec.description}</p>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>Project: {rec.project}</p>
                    <p>Area: {rec.area}</p>
                    <p>Impact: {rec.expectedImpact}</p>
                    <p>Issued: {new Date(rec.issuedDate).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Benchmarks View */}
      {activeView === 'benchmarks' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <BarChart3 className="text-blue-600" size={24} />
              Industry Benchmarks
            </h2>
            <div className="space-y-4">
              {dashboardData.industryBenchmarks.map((benchmark) => (
                <div key={benchmark.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-lg mb-1">{benchmark.metric}</h3>
                      <p className="text-sm text-gray-600">{benchmark.category}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      benchmark.performance === 'above' ? 'bg-green-100 text-green-700' :
                      benchmark.performance === 'at' ? 'bg-blue-100 text-blue-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {benchmark.performance.toUpperCase()} BENCHMARK
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-gray-50 rounded">
                      <div className="text-2xl font-bold text-gray-700">{benchmark.industryAverage}%</div>
                      <div className="text-xs text-gray-600">Industry Avg</div>
                    </div>
                    <div className="text-center p-3 bg-blue-50 rounded">
                      <div className="text-2xl font-bold text-blue-600">{benchmark.firmValue}%</div>
                      <div className="text-xs text-gray-600">Firm Value</div>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded">
                      <div className="text-2xl font-bold text-green-600">{benchmark.bestPractice}%</div>
                      <div className="text-xs text-gray-600">Best Practice</div>
                    </div>
                  </div>
                  <div className="mt-3">
                    <div className="text-sm text-gray-600 mb-1">Progress to Best Practice</div>
                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div className={`h-full ${
                        benchmark.performance === 'above' ? 'bg-green-500' :
                        benchmark.performance === 'at' ? 'bg-blue-500' : 'bg-red-500'
                      }`} style={{ width: `${(benchmark.firmValue / benchmark.bestPractice) * 100}%` }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

const getMockExternalReviewerData = (): ExternalReviewerDashboardData => {
  const user = authService.getCurrentUser();
  if (!user) throw new Error('No user');

  return {
    profile: user,
    reviewAssignments: [
      {
        id: 'ra1',
        projectName: 'ABC Corp Annual Audit',
        firm: 'Smith & Partners LLP',
        reviewType: 'Quality Control Review',
        assignedDate: new Date('2025-12-15'),
        dueDate: new Date('2025-12-31'),
        status: 'in-progress',
        priority: 'high',
        scope: 'Full Audit File',
        documents: 42,
      },
      {
        id: 'ra2',
        projectName: 'XYZ Ltd Financial Review',
        firm: 'Johnson Associates',
        reviewType: 'Peer Review',
        assignedDate: new Date('2025-12-10'),
        dueDate: new Date('2026-01-15'),
        status: 'assigned',
        priority: 'medium',
        scope: 'Financial Statements',
        documents: 28,
      },
      {
        id: 'ra3',
        projectName: 'TechStart Inc Compliance',
        firm: 'Brown & Co',
        reviewType: 'Compliance Review',
        assignedDate: new Date('2025-12-20'),
        dueDate: new Date('2026-01-10'),
        status: 'assigned',
        priority: 'medium',
        scope: 'Regulatory Compliance',
        documents: 35,
      },
    ],
    qualityReviews: [
      {
        id: 'qr1',
        projectName: 'GlobalTech Solutions Audit',
        firm: 'Smith & Partners LLP',
        reviewDate: new Date('2025-12-18'),
        overallScore: 92,
        technicalAccuracy: 94,
        documentation: 90,
        compliance: 93,
        methodology: 91,
        findings: [
          'Working paper organization could be improved',
          'Some reconciliations missing cross-references',
        ],
        recommendations: [
          'Implement standardized working paper index',
          'Add automatic cross-reference validation',
        ],
        status: 'completed',
      },
      {
        id: 'qr2',
        projectName: 'MegaCorp Financial Audit',
        firm: 'Johnson Associates',
        reviewDate: new Date('2025-12-10'),
        overallScore: 78,
        technicalAccuracy: 82,
        documentation: 75,
        compliance: 80,
        methodology: 76,
        findings: [
          'Insufficient testing of revenue recognition',
          'Lack of documentation for significant judgments',
          'Sample sizes below recommended thresholds',
        ],
        recommendations: [
          'Increase sample sizes for high-risk areas',
          'Document all significant accounting judgments',
          'Enhance revenue testing procedures',
        ],
        status: 'completed',
      },
      {
        id: 'qr3',
        projectName: 'RetailCo Year-End Audit',
        firm: 'Brown & Co',
        reviewDate: new Date('2025-12-05'),
        overallScore: 88,
        technicalAccuracy: 90,
        documentation: 86,
        compliance: 89,
        methodology: 87,
        findings: [
          'Inventory observation procedures adequately documented',
        ],
        recommendations: [
          'Consider implementing continuous auditing for inventory',
        ],
        status: 'completed',
      },
    ],
    peerReviews: [
      { reviewer: user.name, firm: 'Smith & Partners LLP', date: new Date('2025-12-18'), score: 92 },
      { reviewer: user.name, firm: 'Johnson Associates', date: new Date('2025-12-10'), score: 78 },
      { reviewer: user.name, firm: 'Brown & Co', date: new Date('2025-12-05'), score: 88 },
    ],
    recommendations: [
      {
        id: 'rec1',
        project: 'ABC Corp Annual Audit',
        title: 'Implement automated reconciliation tools',
        description: 'Manual reconciliations are time-consuming and error-prone. Recommend implementing automated tools.',
        priority: 'high',
        area: 'Process Efficiency',
        expectedImpact: 'Reduce reconciliation time by 40%, improve accuracy',
        status: 'pending',
        issuedDate: new Date('2025-12-18'),
      },
      {
        id: 'rec2',
        project: 'XYZ Ltd Financial Review',
        title: 'Enhance documentation standards',
        description: 'Working papers lack consistent structure. Recommend standardized templates.',
        priority: 'medium',
        area: 'Documentation',
        expectedImpact: 'Improve review efficiency, enhance quality control',
        status: 'in-progress',
        issuedDate: new Date('2025-12-15'),
      },
      {
        id: 'rec3',
        project: 'GlobalTech Solutions Audit',
        title: 'Increase revenue testing sample sizes',
        description: 'Current sample sizes may not provide sufficient assurance for high-risk revenue streams.',
        priority: 'high',
        area: 'Audit Procedures',
        expectedImpact: 'Enhanced assurance, reduced audit risk',
        status: 'pending',
        issuedDate: new Date('2025-12-20'),
      },
      {
        id: 'rec4',
        project: 'TechStart Inc Compliance',
        title: 'Update compliance monitoring procedures',
        description: 'Current procedures do not address recent regulatory changes.',
        priority: 'medium',
        area: 'Compliance',
        expectedImpact: 'Better regulatory alignment, reduced compliance risk',
        status: 'pending',
        issuedDate: new Date('2025-12-22'),
      },
    ],
    industryBenchmarks: [
      {
        id: 'b1',
        metric: 'Staff Utilization Rate',
        category: 'Operational Efficiency',
        industryAverage: 75,
        firmValue: 82,
        bestPractice: 85,
        performance: 'above',
      },
      {
        id: 'b2',
        metric: 'Quality Review Pass Rate',
        category: 'Quality Control',
        industryAverage: 88,
        firmValue: 92,
        bestPractice: 95,
        performance: 'above',
      },
      {
        id: 'b3',
        metric: 'Client Satisfaction Score',
        category: 'Client Relations',
        industryAverage: 4.2,
        firmValue: 4.6,
        bestPractice: 4.8,
        performance: 'above',
      },
      {
        id: 'b4',
        metric: 'Time Budget Adherence',
        category: 'Project Management',
        industryAverage: 80,
        firmValue: 78,
        bestPractice: 90,
        performance: 'below',
      },
      {
        id: 'b5',
        metric: 'Professional Development Hours',
        category: 'Staff Development',
        industryAverage: 40,
        firmValue: 45,
        bestPractice: 50,
        performance: 'above',
      },
    ],
  };
};

export default ExternalReviewerDashboard;
