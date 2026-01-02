import React, { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import TopBar from '../components/layout/TopBar';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import FindingDocuments from '../components/findings/FindingDocuments';
import { 
  Plus,
  Search,
  Filter,
  Edit2,
  Trash2,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Download
} from 'lucide-react';
import { mockFindings, auditAreaLabels, type Finding, type RiskRating } from '../data/taskBoardMockData';

const Findings: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [findings, setFindings] = useState<Finding[]>(mockFindings);
  const [selectedFinding, setSelectedFinding] = useState<Finding | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterRisk, setFilterRisk] = useState<string>('all');

  // Filter findings
  const filteredFindings = findings.filter(finding => {
    const matchesSearch = finding.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         finding.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || finding.status === filterStatus;
    const matchesRisk = filterRisk === 'all' || finding.riskRating === filterRisk;
    return matchesSearch && matchesStatus && matchesRisk;
  });

  // Statistics
  const stats = {
    total: findings.length,
    high: findings.filter(f => f.riskRating === 'high').length,
    medium: findings.filter(f => f.riskRating === 'medium').length,
    low: findings.filter(f => f.riskRating === 'low').length,
    open: findings.filter(f => f.status === 'open').length,
    inProgress: findings.filter(f => f.status === 'in-progress').length,
    resolved: findings.filter(f => f.status === 'resolved').length,
    closed: findings.filter(f => f.status === 'closed').length
  };

  const getRiskBadgeVariant = (risk: RiskRating) => {
    switch (risk) {
      case 'high': return 'error' as const;
      case 'medium': return 'warning' as const;
      case 'low': return 'success' as const;
    }
  };

  const getStatusBadgeVariant = (status: Finding['status']) => {
    switch (status) {
      case 'open': return 'error' as const;
      case 'in-progress': return 'info' as const;
      case 'resolved': return 'success' as const;
      case 'closed': return 'neutral' as const;
    }
  };

  const getStatusLabel = (status: Finding['status']) => {
    switch (status) {
      case 'open': return 'Open';
      case 'in-progress': return 'In Progress';
      case 'resolved': return 'Resolved';
      case 'closed': return 'Closed';
    }
  };

  const handleMarkResolved = (findingId: string) => {
    setFindings(prev =>
      prev.map(f =>
        f.id === findingId
          ? { ...f, status: 'resolved' as const, resolvedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) }
          : f
      )
    );
  };

  const handleDelete = (findingId: string) => {
    if (confirm('Are you sure you want to delete this finding?')) {
      setFindings(prev => prev.filter(f => f.id !== findingId));
      if (selectedFinding?.id === findingId) {
        setSelectedFinding(null);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <TopBar title="Findings Tracker" sidebarCollapsed={sidebarCollapsed} />

      <main className={`transition-all duration-300 pt-16 ${sidebarCollapsed ? 'ml-20' : 'ml-72'}`}>
        <div className="p-6 lg:p-8 space-y-6">
          
          {/* Summary Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
              <div className="text-xs text-gray-500 mt-1">Total</div>
            </Card>
            <Card className="p-4 text-center bg-red-50 border-red-200">
              <div className="text-2xl font-bold text-red-600">{stats.high}</div>
              <div className="text-xs text-gray-600 mt-1">High Risk</div>
            </Card>
            <Card className="p-4 text-center bg-yellow-50 border-yellow-200">
              <div className="text-2xl font-bold text-yellow-600">{stats.medium}</div>
              <div className="text-xs text-gray-600 mt-1">Medium</div>
            </Card>
            <Card className="p-4 text-center bg-green-50 border-green-200">
              <div className="text-2xl font-bold text-green-600">{stats.low}</div>
              <div className="text-xs text-gray-600 mt-1">Low Risk</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-red-600">{stats.open}</div>
              <div className="text-xs text-gray-500 mt-1">Open</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{stats.inProgress}</div>
              <div className="text-xs text-gray-500 mt-1">In Progress</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{stats.resolved}</div>
              <div className="text-xs text-gray-500 mt-1">Resolved</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-gray-600">{stats.closed}</div>
              <div className="text-xs text-gray-500 mt-1">Closed</div>
            </Card>
          </div>

          {/* Filters and Actions */}
          <Card className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search findings..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Status Filter */}
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg 
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Statuses</option>
                <option value="open">Open</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>

              {/* Risk Filter */}
              <select
                value={filterRisk}
                onChange={(e) => setFilterRisk(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg 
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Risk Levels</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>

              {/* Add Button */}
              <button
                onClick={() => setIsAddingNew(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg
                         hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>Add Finding</span>
              </button>

              {/* Export Button */}
              <button
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg
                         hover:bg-green-700 transition-colors shadow-sm hover:shadow-md whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span className="hidden md:inline">Export</span>
              </button>
            </div>
          </Card>

          {/* Findings Table */}
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Description
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Risk Rating
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Assigned To
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Due Date
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredFindings.map((finding) => (
                    <tr
                      key={finding.id}
                      className="hover:bg-gray-50 cursor-pointer transition-colors"
                      onClick={() => setSelectedFinding(finding)}
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {finding.id.replace('finding-', '#')}
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900 mb-1">{finding.title}</div>
                        <div className="text-xs text-gray-500 line-clamp-2">{finding.description}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant={getRiskBadgeVariant(finding.riskRating)}>
                          {finding.riskRating.toUpperCase()}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant={getStatusBadgeVariant(finding.status)}>
                          {getStatusLabel(finding.status)}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {finding.assignedTo}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {finding.dueDate}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end space-x-2">
                          {finding.status !== 'resolved' && finding.status !== 'closed' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleMarkResolved(finding.id);
                              }}
                              className="text-green-600 hover:text-green-900"
                              title="Mark as Resolved"
                            >
                              <CheckCircle2 className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedFinding(finding);
                            }}
                            className="text-blue-600 hover:text-blue-900"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(finding.id);
                            }}
                            className="text-red-600 hover:text-red-900"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredFindings.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No findings match your search criteria
              </div>
            )}
          </Card>

        </div>
      </main>

      {/* Finding Detail Modal */}
      {selectedFinding && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedFinding(null)}
        >
          <div
            className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h2 className="text-2xl font-bold text-gray-900">{selectedFinding.title}</h2>
                    <Badge variant={getRiskBadgeVariant(selectedFinding.riskRating)}>
                      {selectedFinding.riskRating.toUpperCase()} RISK
                    </Badge>
                    <Badge variant={getStatusBadgeVariant(selectedFinding.status)}>
                      {getStatusLabel(selectedFinding.status)}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-500">
                    Finding ID: {selectedFinding.id} • {auditAreaLabels[selectedFinding.auditArea]}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedFinding(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                <p className="text-gray-700">{selectedFinding.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Assigned To</h3>
                  <p className="text-gray-700">{selectedFinding.assignedTo}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Due Date</h3>
                  <p className="text-gray-700">{selectedFinding.dueDate}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Identified Date</h3>
                  <p className="text-gray-700">{selectedFinding.identifiedDate}</p>
                </div>
                {selectedFinding.resolvedDate && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Resolved Date</h3>
                    <p className="text-green-600 font-medium">{selectedFinding.resolvedDate}</p>
                  </div>
                )}
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Recommendation</h3>
                <p className="text-gray-700">{selectedFinding.recommendation}</p>
              </div>

              {selectedFinding.managementResponse && (
                <div className="bg-blue-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Management Response</h3>
                  <p className="text-gray-700">{selectedFinding.managementResponse}</p>
                </div>
              )}

              {/* Enhanced Documents Section with Preview */}
              <FindingDocuments
                findingId={selectedFinding.id}
                linkedDocuments={selectedFinding.linkedDocuments || []}
                onLinkDocument={(documentId) => {
                  setFindings(prev =>
                    prev.map(f =>
                      f.id === selectedFinding.id
                        ? { ...f, linkedDocuments: [...(f.linkedDocuments || []), documentId] }
                        : f
                    )
                  );
                  // Update selectedFinding to reflect changes
                  setSelectedFinding(prev =>
                    prev ? { ...prev, linkedDocuments: [...(prev.linkedDocuments || []), documentId] } : null
                  );
                }}
                onUnlinkDocument={(documentId) => {
                  setFindings(prev =>
                    prev.map(f =>
                      f.id === selectedFinding.id
                        ? { ...f, linkedDocuments: (f.linkedDocuments || []).filter(id => id !== documentId) }
                        : f
                    )
                  );
                  // Update selectedFinding to reflect changes
                  setSelectedFinding(prev =>
                    prev ? { ...prev, linkedDocuments: (prev.linkedDocuments || []).filter(id => id !== documentId) } : null
                  );
                }}
              />
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              {selectedFinding.status !== 'resolved' && selectedFinding.status !== 'closed' && (
                <button
                  onClick={() => {
                    handleMarkResolved(selectedFinding.id);
                    setSelectedFinding(null);
                  }}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Mark as Resolved
                </button>
              )}
              <button
                onClick={() => setSelectedFinding(null)}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Findings;
