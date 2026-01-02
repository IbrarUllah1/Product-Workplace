import React, { useState, useMemo } from 'react';
import { Shield, CheckCircle, AlertTriangle, Book, FileText, Award, Search, TrendingUp, Clock } from 'lucide-react';

// Compliance Types
export type StandardsFramework = 'GAAP' | 'IFRS' | 'ISA' | 'PCAOB' | 'AICPA' | 'SOX' | 'COSO';
export type ComplianceStatus = 'compliant' | 'non-compliant' | 'partially-compliant' | 'under-review' | 'not-applicable';

export interface ComplianceStandard {
  id: string;
  framework: StandardsFramework;
  standardCode: string;
  title: string;
  description: string;
  version: string;
  effectiveDate: string;
  category: string;
  requirements: ComplianceRequirement[];
  applicability: 'mandatory' | 'recommended' | 'conditional';
  lastUpdated: string;
}

export interface ComplianceRequirement {
  id: string;
  requirementText: string;
  status: ComplianceStatus;
  evidenceRequired: string[];
  evidenceProvided: string[];
  notes?: string;
  completedBy?: string;
  completedDate?: string;
  reviewedBy?: string;
  reviewedDate?: string;
}

export interface GapAnalysis {
  framework: StandardsFramework;
  totalRequirements: number;
  compliant: number;
  nonCompliant: number;
  partiallyCompliant: number;
  complianceRate: number; // percentage
  criticalGaps: Gap[];
  recommendations: string[];
}

export interface Gap {
  requirementId: string;
  requirementText: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  impact: string;
  remediation: string;
  estimatedEffort: string; // e.g., "2 hours", "1 day"
  priority: number;
}

export interface QualityCheckpoint {
  id: string;
  phase: 'planning' | 'fieldwork' | 'reporting' | 'final-review';
  checkpoint: string;
  required: boolean;
  status: 'pending' | 'completed' | 'failed';
  completedBy?: string;
  completedDate?: string;
  notes?: string;
}

export interface PeerReviewItem {
  id: string;
  area: string;
  reviewPoint: string;
  finding?: string;
  severity?: 'critical' | 'significant' | 'minor';
  status: 'open' | 'resolved' | 'in-progress';
  resolution?: string;
}

export interface ComplianceTrackerProps {
  standards: ComplianceStandard[];
  qualityCheckpoints: QualityCheckpoint[];
  peerReviewItems?: PeerReviewItem[];
  onUpdateCompliance?: (standardId: string, requirementId: string, status: ComplianceStatus) => void;
  onRequestGapAnalysis?: (framework: StandardsFramework) => void;
}

export const ComplianceTracker: React.FC<ComplianceTrackerProps> = ({
  standards,
  qualityCheckpoints,
  peerReviewItems = [],
  onUpdateCompliance,
  onRequestGapAnalysis
}) => {
  const [selectedFramework, setSelectedFramework] = useState<StandardsFramework | 'all'>('all');
  const [selectedStandard, setSelectedStandard] = useState<ComplianceStandard | null>(null);
  const [viewMode, setViewMode] = useState<'standards' | 'quality' | 'peer-review'>('standards');
  const [searchQuery, setSearchQuery] = useState('');
  const [showGapAnalysis, setShowGapAnalysis] = useState(false);

  // Calculate compliance statistics
  const complianceStats = useMemo(() => {
    const allRequirements = standards.flatMap(s => s.requirements);
    const total = allRequirements.length;
    const compliant = allRequirements.filter(r => r.status === 'compliant').length;
    const nonCompliant = allRequirements.filter(r => r.status === 'non-compliant').length;
    const partiallyCompliant = allRequirements.filter(r => r.status === 'partially-compliant').length;
    const underReview = allRequirements.filter(r => r.status === 'under-review').length;
    const complianceRate = total > 0 ? Math.round((compliant / total) * 100) : 0;

    const qcPending = qualityCheckpoints.filter(q => q.status === 'pending').length;
    const qcCompleted = qualityCheckpoints.filter(q => q.status === 'completed').length;
    const qcFailed = qualityCheckpoints.filter(q => q.status === 'failed').length;

    return {
      total,
      compliant,
      nonCompliant,
      partiallyCompliant,
      underReview,
      complianceRate,
      qcPending,
      qcCompleted,
      qcFailed
    };
  }, [standards, qualityCheckpoints]);

  // Filter standards
  const filteredStandards = useMemo(() => {
    let filtered = standards;
    
    if (selectedFramework !== 'all') {
      filtered = filtered.filter(s => s.framework === selectedFramework);
    }
    
    if (searchQuery) {
      filtered = filtered.filter(s => 
        s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.standardCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return filtered;
  }, [standards, selectedFramework, searchQuery]);

  // Generate gap analysis
  const generateGapAnalysis = (framework: StandardsFramework): GapAnalysis => {
    const frameworkStandards = standards.filter(s => s.framework === framework);
    const allRequirements = frameworkStandards.flatMap(s => s.requirements);
    
    const gaps: Gap[] = allRequirements
      .filter(r => r.status === 'non-compliant' || r.status === 'partially-compliant')
      .map((r, index) => ({
        requirementId: r.id,
        requirementText: r.requirementText.substring(0, 100) + '...',
        severity: r.status === 'non-compliant' ? 'high' : 'medium',
        impact: r.status === 'non-compliant' 
          ? 'Non-compliance may result in audit failure or regulatory issues' 
          : 'Partial compliance may be insufficient for audit requirements',
        remediation: `Provide required evidence: ${r.evidenceRequired.join(', ')}`,
        estimatedEffort: r.evidenceRequired.length > 3 ? '1 day' : '2 hours',
        priority: r.status === 'non-compliant' ? 1 : 2
      }))
      .sort((a, b) => a.priority - b.priority);

    return {
      framework,
      totalRequirements: allRequirements.length,
      compliant: allRequirements.filter(r => r.status === 'compliant').length,
      nonCompliant: allRequirements.filter(r => r.status === 'non-compliant').length,
      partiallyCompliant: allRequirements.filter(r => r.status === 'partially-compliant').length,
      complianceRate: Math.round((allRequirements.filter(r => r.status === 'compliant').length / allRequirements.length) * 100),
      criticalGaps: gaps,
      recommendations: [
        `Address ${gaps.filter(g => g.severity === 'high').length} critical compliance gaps`,
        'Schedule training session on updated standards',
        'Implement automated compliance monitoring',
        'Conduct quarterly compliance reviews'
      ]
    };
  };

  const getStatusColor = (status: ComplianceStatus) => {
    switch (status) {
      case 'compliant': return 'bg-green-100 text-green-800 border-green-300';
      case 'non-compliant': return 'bg-red-100 text-red-800 border-red-300';
      case 'partially-compliant': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'under-review': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'not-applicable': return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusIcon = (status: ComplianceStatus) => {
    switch (status) {
      case 'compliant': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'non-compliant': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'partially-compliant': return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'under-review': return <Search className="h-4 w-4 text-blue-600" />;
      case 'not-applicable': return <div className="h-4 w-4 bg-gray-400 rounded-full"></div>;
    }
  };

  const getFrameworkBadge = (framework: StandardsFramework) => {
    const colors: Record<StandardsFramework, string> = {
      'GAAP': 'bg-blue-600',
      'IFRS': 'bg-purple-600',
      'ISA': 'bg-green-600',
      'PCAOB': 'bg-orange-600',
      'AICPA': 'bg-indigo-600',
      'SOX': 'bg-red-600',
      'COSO': 'bg-pink-600'
    };
    return `${colors[framework]} text-white px-3 py-1 rounded text-xs font-medium`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Compliance Guardian</h2>
            <p className="text-sm text-gray-600 mt-1">
              Stay ahead of evolving standards with built-in compliance tracking
            </p>
          </div>
          <Shield className="h-8 w-8 text-green-600" />
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-6 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center justify-between">
              <Book className="h-5 w-5 text-blue-600" />
              <span className="text-2xl font-bold text-blue-600">{complianceStats.total}</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Total Requirements</div>
          </div>

          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="flex items-center justify-between">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="text-2xl font-bold text-green-600">{complianceStats.compliant}</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Compliant</div>
          </div>

          <div className="bg-red-50 rounded-lg p-4 border border-red-200">
            <div className="flex items-center justify-between">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <span className="text-2xl font-bold text-red-600">{complianceStats.nonCompliant}</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Non-Compliant</div>
          </div>

          <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
            <div className="flex items-center justify-between">
              <Clock className="h-5 w-5 text-yellow-600" />
              <span className="text-2xl font-bold text-yellow-600">{complianceStats.partiallyCompliant}</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Partial</div>
          </div>

          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <div className="flex items-center justify-between">
              <TrendingUp className="h-5 w-5 text-purple-600" />
              <span className="text-2xl font-bold text-purple-600">{complianceStats.complianceRate}%</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Compliance Rate</div>
          </div>

          <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
            <div className="flex items-center justify-between">
              <Award className="h-5 w-5 text-orange-600" />
              <span className="text-2xl font-bold text-orange-600">{complianceStats.qcCompleted}</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">QC Complete</div>
          </div>
        </div>
      </div>

      {/* View Mode Toggle */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('standards')}
              className={`px-4 py-2 rounded-lg font-medium ${
                viewMode === 'standards'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Book className="h-4 w-4 inline mr-2" />
              Standards Library
            </button>
            <button
              onClick={() => setViewMode('quality')}
              className={`px-4 py-2 rounded-lg font-medium ${
                viewMode === 'quality'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <CheckCircle className="h-4 w-4 inline mr-2" />
              Quality Checkpoints
            </button>
            <button
              onClick={() => setViewMode('peer-review')}
              className={`px-4 py-2 rounded-lg font-medium ${
                viewMode === 'peer-review'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Award className="h-4 w-4 inline mr-2" />
              Peer Review
            </button>
          </div>

          <button
            onClick={() => setShowGapAnalysis(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Generate Gap Analysis
          </button>
        </div>
      </div>

      {/* Standards Library View */}
      {viewMode === 'standards' && (
        <div className="space-y-6">
          {/* Filters */}
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="flex items-center space-x-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search standards..."
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>

              <select
                value={selectedFramework}
                onChange={(e) => setSelectedFramework(e.target.value as typeof selectedFramework)}
                className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
              >
                <option value="all">All Frameworks</option>
                <option value="GAAP">GAAP</option>
                <option value="IFRS">IFRS</option>
                <option value="ISA">ISA</option>
                <option value="PCAOB">PCAOB</option>
                <option value="AICPA">AICPA</option>
                <option value="SOX">SOX</option>
                <option value="COSO">COSO</option>
              </select>
            </div>
          </div>

          {/* Standards List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredStandards.map((standard) => {
              const requirementsTotal = standard.requirements.length;
              const requirementsCompliant = standard.requirements.filter(r => r.status === 'compliant').length;
              const compliancePercentage = Math.round((requirementsCompliant / requirementsTotal) * 100);

              return (
                <div
                  key={standard.id}
                  onClick={() => setSelectedStandard(standard)}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg cursor-pointer border-2 border-transparent hover:border-green-500 transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={getFrameworkBadge(standard.framework)}>
                          {standard.framework}
                        </span>
                        <span className="text-sm font-mono text-gray-600">{standard.standardCode}</span>
                      </div>
                      <h3 className="font-semibold text-gray-900">{standard.title}</h3>
                    </div>
                    <div className="text-right">
                      <div className={`text-3xl font-bold ${compliancePercentage >= 80 ? 'text-green-600' : compliancePercentage >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {compliancePercentage}%
                      </div>
                      <div className="text-xs text-gray-500">compliance</div>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{standard.description}</p>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Requirements:</span>
                      <span className="font-medium">{requirementsCompliant}/{requirementsTotal}</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${compliancePercentage >= 80 ? 'bg-green-600' : compliancePercentage >= 60 ? 'bg-yellow-600' : 'bg-red-600'}`}
                        style={{ width: `${compliancePercentage}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                    <span>Effective: {new Date(standard.effectiveDate).toLocaleDateString()}</span>
                    <span>v{standard.version}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Quality Checkpoints View */}
      {viewMode === 'quality' && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Quality Control Checkpoints by Phase
            </h3>
            
            {(['planning', 'fieldwork', 'reporting', 'final-review'] as const).map((phase) => {
              const phaseCheckpoints = qualityCheckpoints.filter(q => q.phase === phase);
              const phaseCompleted = phaseCheckpoints.filter(q => q.status === 'completed').length;
              const phaseFailed = phaseCheckpoints.filter(q => q.status === 'failed').length;
              
              return (
                <div key={phase} className="mb-6 last:mb-0">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-gray-900 capitalize">{phase.replace('-', ' ')}</h4>
                    <div className="text-sm text-gray-600">
                      {phaseCompleted}/{phaseCheckpoints.length} completed
                      {phaseFailed > 0 && <span className="text-red-600 ml-2">({phaseFailed} failed)</span>}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    {phaseCheckpoints.map((checkpoint) => (
                      <div key={checkpoint.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3 flex-1">
                          {checkpoint.status === 'completed' && <CheckCircle className="h-5 w-5 text-green-600" />}
                          {checkpoint.status === 'failed' && <AlertTriangle className="h-5 w-5 text-red-600" />}
                          {checkpoint.status === 'pending' && <div className="h-5 w-5 border-2 border-gray-300 rounded-full"></div>}
                          
                          <div className="flex-1">
                            <div className="font-medium text-gray-900">{checkpoint.checkpoint}</div>
                            {checkpoint.completedBy && (
                              <div className="text-xs text-gray-500">
                                Completed by {checkpoint.completedBy} on {new Date(checkpoint.completedDate!).toLocaleDateString()}
                              </div>
                            )}
                            {checkpoint.notes && (
                              <div className="text-sm text-gray-600 mt-1">{checkpoint.notes}</div>
                            )}
                          </div>
                        </div>
                        
                        {checkpoint.required && (
                          <span className="text-xs px-2 py-1 bg-red-100 text-red-800 rounded">Required</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Peer Review View */}
      {viewMode === 'peer-review' && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Peer Review Findings</h3>
          
          {peerReviewItems.length === 0 ? (
            <div className="text-center py-12">
              <Award className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No peer review items yet - audit is peer review ready!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {peerReviewItems.map((item) => (
                <div key={item.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-gray-900">{item.area}</span>
                        {item.severity && (
                          <span className={`text-xs px-2 py-0.5 rounded ${
                            item.severity === 'critical' ? 'bg-red-600 text-white' :
                            item.severity === 'significant' ? 'bg-orange-600 text-white' :
                            'bg-yellow-600 text-white'
                          }`}>
                            {item.severity}
                          </span>
                        )}
                        <span className={`text-xs px-2 py-0.5 rounded ${
                          item.status === 'resolved' ? 'bg-green-100 text-green-800' :
                          item.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {item.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{item.reviewPoint}</p>
                      {item.finding && (
                        <div className="mt-2 text-sm">
                          <span className="font-medium">Finding:</span> {item.finding}
                        </div>
                      )}
                      {item.resolution && (
                        <div className="mt-2 text-sm text-green-700">
                          <span className="font-medium">Resolution:</span> {item.resolution}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Selected Standard Detail Modal */}
      {selectedStandard && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 my-8 max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b bg-green-50">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={getFrameworkBadge(selectedStandard.framework)}>
                      {selectedStandard.framework}
                    </span>
                    <span className="text-sm font-mono text-gray-600">{selectedStandard.standardCode}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedStandard.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{selectedStandard.description}</p>
                </div>
                <button
                  onClick={() => setSelectedStandard(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="text-2xl">×</span>
                </button>
              </div>
            </div>

            <div className="p-6">
              <h4 className="font-medium text-gray-900 mb-4">
                Requirements ({selectedStandard.requirements.length})
              </h4>
              <div className="space-y-3">
                {selectedStandard.requirements.map((requirement) => (
                  <div key={requirement.id} className={`border-2 rounded-lg p-4 ${getStatusColor(requirement.status)}`}>
                    <div className="flex items-start space-x-3">
                      {getStatusIcon(requirement.status)}
                      <div className="flex-1">
                        <p className="text-sm mb-2">{requirement.requirementText}</p>
                        
                        <div className="text-xs text-gray-600 space-y-1">
                          <div>
                            <strong>Required Evidence:</strong> {requirement.evidenceRequired.join(', ')}
                          </div>
                          {requirement.evidenceProvided.length > 0 && (
                            <div className="text-green-700">
                              <strong>Evidence Provided:</strong> {requirement.evidenceProvided.join(', ')}
                            </div>
                          )}
                        </div>
                        
                        {requirement.notes && (
                          <div className="mt-2 text-sm bg-white bg-opacity-50 rounded p-2">
                            <strong>Notes:</strong> {requirement.notes}
                          </div>
                        )}
                      </div>
                      
                      <select
                        value={requirement.status}
                        onChange={(e) => onUpdateCompliance?.(selectedStandard.id, requirement.id, e.target.value as ComplianceStatus)}
                        className="text-sm border rounded px-2 py-1"
                      >
                        <option value="compliant">Compliant</option>
                        <option value="non-compliant">Non-Compliant</option>
                        <option value="partially-compliant">Partially Compliant</option>
                        <option value="under-review">Under Review</option>
                        <option value="not-applicable">Not Applicable</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-gray-50 border-t flex justify-between">
              <button
                onClick={() => setSelectedStandard(null)}
                className="px-4 py-2 border rounded-lg hover:bg-white"
              >
                Close
              </button>
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                Export Compliance Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Gap Analysis Modal */}
      {showGapAnalysis && selectedFramework !== 'all' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 my-8 max-h-[90vh] overflow-y-auto">
            {(() => {
              const analysis = generateGapAnalysis(selectedFramework);
              return (
                <>
                  <div className="p-6 border-b bg-blue-50">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">Gap Analysis: {selectedFramework}</h3>
                        <p className="text-sm text-gray-600 mt-1">Compliance gaps and remediation recommendations</p>
                      </div>
                      <button
                        onClick={() => setShowGapAnalysis(false)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <span className="text-2xl">×</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-6 space-y-6">
                    {/* Summary */}
                    <div className="grid grid-cols-4 gap-4">
                      <div className="bg-blue-50 rounded-lg p-4 text-center">
                        <div className="text-3xl font-bold text-blue-600">{analysis.totalRequirements}</div>
                        <div className="text-sm text-gray-600 mt-1">Total</div>
                      </div>
                      <div className="bg-green-50 rounded-lg p-4 text-center">
                        <div className="text-3xl font-bold text-green-600">{analysis.compliant}</div>
                        <div className="text-sm text-gray-600 mt-1">Compliant</div>
                      </div>
                      <div className="bg-red-50 rounded-lg p-4 text-center">
                        <div className="text-3xl font-bold text-red-600">{analysis.nonCompliant}</div>
                        <div className="text-sm text-gray-600 mt-1">Non-Compliant</div>
                      </div>
                      <div className="bg-purple-50 rounded-lg p-4 text-center">
                        <div className="text-3xl font-bold text-purple-600">{analysis.complianceRate}%</div>
                        <div className="text-sm text-gray-600 mt-1">Rate</div>
                      </div>
                    </div>

                    {/* Critical Gaps */}
                    {analysis.criticalGaps.length > 0 && (
                      <div>
                        <h4 className="font-medium text-gray-900 mb-3">Critical Gaps ({analysis.criticalGaps.length})</h4>
                        <div className="space-y-3">
                          {analysis.criticalGaps.map((gap, index) => (
                            <div key={index} className="border rounded-lg p-4 bg-gray-50">
                              <div className="flex items-start justify-between mb-2">
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-1">
                                    <AlertTriangle className="h-4 w-4 text-orange-600" />
                                    <span className="font-medium">{gap.requirementText}</span>
                                  </div>
                                  <div className="text-sm text-gray-600 mb-2">{gap.impact}</div>
                                  <div className="text-sm">
                                    <strong>Remediation:</strong> {gap.remediation}
                                  </div>
                                  <div className="text-xs text-gray-500 mt-1">
                                    Estimated effort: {gap.estimatedEffort}
                                  </div>
                                </div>
                                <span className={`text-xs px-2 py-1 rounded ${
                                  gap.severity === 'critical' || gap.severity === 'high' ? 'bg-red-600 text-white' :
                                  gap.severity === 'medium' ? 'bg-yellow-600 text-white' :
                                  'bg-blue-600 text-white'
                                }`}>
                                  {gap.severity}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Recommendations */}
                    <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                      <h4 className="font-medium text-gray-900 mb-2">Recommendations</h4>
                      <ul className="space-y-1 text-sm text-gray-700">
                        {analysis.recommendations.map((rec, i) => (
                          <li key={i} className="flex items-start">
                            <span className="mr-2">•</span>
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-6 bg-gray-50 border-t flex justify-between">
                    <button
                      onClick={() => setShowGapAnalysis(false)}
                      className="px-4 py-2 border rounded-lg hover:bg-white"
                    >
                      Close
                    </button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                      Export Gap Analysis
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};

export default ComplianceTracker;
