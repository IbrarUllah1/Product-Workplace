import React, { useState, useMemo } from 'react';
import {
  Search, Filter, Plus, Clock, AlertCircle, CheckCircle, FileText,
  Calendar, TrendingUp, Download, RefreshCw, Send
} from 'lucide-react';
import {
  ClientDataRequest, RequestDashboardFilters, RequestStatus,
  RequestPriority, RequestStats
} from '../../types/clientRequest';
import { exportRequestsToExcel, exportAnalyticsToExcel } from '../../utils/excelExport';

interface ActiveRequestsDashboardProps {
  requests: ClientDataRequest[];
  onCreateNew: () => void;
  onBulkCreate?: () => void;
  onViewRequest: (request: ClientDataRequest) => void;
  onRefresh: () => void;
}

const ActiveRequestsDashboard: React.FC<ActiveRequestsDashboardProps> = ({
  requests,
  onCreateNew,
  onBulkCreate,
  onViewRequest,
  onRefresh
}) => {
  const [filters, setFilters] = useState<RequestDashboardFilters>({
    searchQuery: '',
  });
  const [showFilters, setShowFilters] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);

  const statusConfig = {
    'draft': { label: 'Draft', icon: '📝', color: 'text-gray-600 bg-gray-100' },
    'sent': { label: 'Sent', icon: '📤', color: 'text-blue-600 bg-blue-100' },
    'in-progress': { label: 'In Progress', icon: '🔄', color: 'text-yellow-600 bg-yellow-100' },
    'partially-received': { label: 'Partial', icon: '⏳', color: 'text-orange-600 bg-orange-100' },
    'complete': { label: 'Complete', icon: '✅', color: 'text-green-600 bg-green-100' },
    'overdue': { label: 'Overdue', icon: '⚠️', color: 'text-red-600 bg-red-100' },
    'cancelled': { label: 'Cancelled', icon: '❌', color: 'text-gray-600 bg-gray-100' },
  };

  const priorityConfig = {
    'high': { label: 'High', color: 'text-red-600', bgColor: 'bg-red-100', borderColor: 'border-red-300' },
    'medium': { label: 'Medium', color: 'text-yellow-600', bgColor: 'bg-yellow-100', borderColor: 'border-yellow-300' },
    'low': { label: 'Low', color: 'text-green-600', bgColor: 'bg-green-100', borderColor: 'border-green-300' },
  };

  // Calculate stats
  const stats: RequestStats = useMemo(() => {
    const now = Date.now();
    return {
      total: requests.length,
      active: requests.filter(r => ['sent', 'in-progress', 'partially-received'].includes(r.status)).length,
      overdue: requests.filter(r => {
        if (r.status === 'complete' || r.status === 'cancelled') return false;
        return new Date(r.dueDate).getTime() < now;
      }).length,
      completed: requests.filter(r => r.status === 'complete').length,
      averageResponseTime: requests
        .filter(r => r.completedAt)
        .reduce((sum, r) => {
          const days = (new Date(r.completedAt!).getTime() - new Date(r.sentAt!).getTime()) / (1000 * 60 * 60 * 24);
          return sum + days;
        }, 0) / requests.filter(r => r.completedAt).length || 0,
      completionRate: (requests.filter(r => r.status === 'complete').length / requests.length) * 100 || 0,
      clientResponsiveness: {},
    };
  }, [requests]);

  // Filter requests
  const filteredRequests = useMemo(() => {
    return requests.filter(request => {
      // Search filter
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        if (
          !request.title.toLowerCase().includes(query) &&
          !request.client.name.toLowerCase().includes(query) &&
          !request.requestNumber.toLowerCase().includes(query)
        ) {
          return false;
        }
      }

      // Status filter
      if (filters.status && filters.status.length > 0) {
        if (!filters.status.includes(request.status)) return false;
      }

      // Priority filter
      if (filters.priority && filters.priority.length > 0) {
        if (!filters.priority.includes(request.priority)) return false;
      }

      // Client filter
      if (filters.clientId && request.clientId !== filters.clientId) {
        return false;
      }

      // Overdue filter
      if (filters.overdueOnly) {
        const isOverdue = new Date(request.dueDate).getTime() < Date.now() && 
                          request.status !== 'complete' && 
                          request.status !== 'cancelled';
        if (!isOverdue) return false;
      }

      return true;
    });
  }, [requests, filters]);

  const getDaysUntilDue = (dueDate: string): number => {
    return Math.ceil((new Date(dueDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  };

  const getStatusBadge = (status: RequestStatus) => {
    const config = statusConfig[status];
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${config.color}`}>
        <span>{config.icon}</span>
        <span>{config.label}</span>
      </span>
    );
  };

  const getPriorityBadge = (priority: RequestPriority) => {
    const config = priorityConfig[priority];
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${config.color} ${config.bgColor}`}>
        {config.label}
      </span>
    );
  };

  return (
    <div className="h-full p-6 bg-gray-50">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Client Data Requests</h1>
            <p className="text-gray-600 mt-1">Manage and track document requests from clients</p>
          </div>
          <div className="flex gap-3">
            {/* Export Menu */}
            <div className="relative">
              <button
                onClick={() => setShowExportMenu(!showExportMenu)}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Download size={18} />
                <span>Export</span>
              </button>
              {showExportMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                  <button
                    onClick={() => {
                      exportRequestsToExcel(filteredRequests);
                      setShowExportMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 rounded-t-lg"
                  >
                    Export Requests List
                  </button>
                  <button
                    onClick={() => {
                      exportAnalyticsToExcel(requests);
                      setShowExportMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 rounded-b-lg"
                  >
                    Export Analytics Report
                  </button>
                </div>
              )}
            </div>
            
            <button
              onClick={onRefresh}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <RefreshCw size={18} />
              <span>Refresh</span>
            </button>
            
            {onBulkCreate && (
              <button
                onClick={onBulkCreate}
                className="flex items-center gap-2 px-4 py-2 text-primary-700 bg-primary-50 border border-primary-300 rounded-lg hover:bg-primary-100 transition-colors"
              >
                <Send size={18} />
                <span>Bulk Create</span>
              </button>
            )}
            
            <button
              onClick={onCreateNew}
              className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Plus size={18} />
              <span>New Request</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-5 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 text-gray-600 mb-1">
              <FileText size={16} />
              <span className="text-sm font-medium">Total Requests</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 text-blue-600 mb-1">
              <TrendingUp size={16} />
              <span className="text-sm font-medium">Active</span>
            </div>
            <div className="text-2xl font-bold text-blue-700">{stats.active}</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 text-red-600 mb-1">
              <AlertCircle size={16} />
              <span className="text-sm font-medium">Overdue</span>
            </div>
            <div className="text-2xl font-bold text-red-700">{stats.overdue}</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 text-green-600 mb-1">
              <CheckCircle size={16} />
              <span className="text-sm font-medium">Completed</span>
            </div>
            <div className="text-2xl font-bold text-green-700">{stats.completed}</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center gap-2 text-purple-600 mb-1">
              <Clock size={16} />
              <span className="text-sm font-medium">Avg Response</span>
            </div>
            <div className="text-2xl font-bold text-purple-700">
              {stats.averageResponseTime.toFixed(1)}d
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={filters.searchQuery}
                onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
                placeholder="Search by title, client, or request number..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Filter size={18} />
              <span>Filters</span>
              {(filters.status?.length || filters.priority?.length || filters.overdueOnly) && (
                <span className="ml-1 px-2 py-0.5 bg-primary-600 text-white text-xs rounded-full">
                  {(filters.status?.length || 0) + (filters.priority?.length || 0) + (filters.overdueOnly ? 1 : 0)}
                </span>
              )}
            </button>

            {/* Export */}
            <button className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Download size={18} />
              <span>Export</span>
            </button>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-3 gap-4">
                {/* Status Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <div className="space-y-1">
                    {Object.entries(statusConfig).map(([value, config]) => (
                      <label key={value} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={filters.status?.includes(value as RequestStatus)}
                          onChange={(e) => {
                            const newStatus = e.target.checked
                              ? [...(filters.status || []), value as RequestStatus]
                              : (filters.status || []).filter(s => s !== value);
                            setFilters({ ...filters, status: newStatus.length > 0 ? newStatus : undefined });
                          }}
                          className="w-4 h-4 text-primary-600 rounded"
                        />
                        <span className="text-sm text-gray-700">{config.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Priority Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                  <div className="space-y-1">
                    {Object.entries(priorityConfig).map(([value, config]) => (
                      <label key={value} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={filters.priority?.includes(value as RequestPriority)}
                          onChange={(e) => {
                            const newPriority = e.target.checked
                              ? [...(filters.priority || []), value as RequestPriority]
                              : (filters.priority || []).filter(p => p !== value);
                            setFilters({ ...filters, priority: newPriority.length > 0 ? newPriority : undefined });
                          }}
                          className="w-4 h-4 text-primary-600 rounded"
                        />
                        <span className="text-sm text-gray-700">{config.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Other Filters */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Other</label>
                  <div className="space-y-1">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={filters.overdueOnly}
                        onChange={(e) => setFilters({ ...filters, overdueOnly: e.target.checked })}
                        className="w-4 h-4 text-primary-600 rounded"
                      />
                      <span className="text-sm text-gray-700">Overdue Only</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => setFilters({ searchQuery: '' })}
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Clear all filters
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Requests Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Request
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Client
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Progress
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Due Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Priority
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredRequests.length > 0 ? (
              filteredRequests.map((request) => {
                const daysUntilDue = getDaysUntilDue(request.dueDate);
                const isOverdue = daysUntilDue < 0 && request.status !== 'complete' && request.status !== 'cancelled';
                const progress = request.analytics?.progressPercentage || 0;

                return (
                  <tr
                    key={request.id}
                    onClick={() => onViewRequest(request)}
                    className="hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-gray-900">{request.title}</div>
                        <div className="text-sm text-gray-500">{request.requestNumber}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-gray-900">{request.client.name}</div>
                        <div className="text-sm text-gray-500">{request.client.contactPerson}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(request.status)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                          <div
                            className={`h-2 rounded-full transition-all ${
                              progress === 100 ? 'bg-green-500' : 'bg-blue-500'
                            }`}
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-gray-700">
                          {request.analytics?.receivedItems}/{request.analytics?.totalItems}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className={isOverdue ? 'text-red-500' : 'text-gray-400'} />
                        <div>
                          <div className={`text-sm ${isOverdue ? 'text-red-600 font-medium' : 'text-gray-900'}`}>
                            {new Date(request.dueDate).toLocaleDateString()}
                          </div>
                          <div className={`text-xs ${isOverdue ? 'text-red-500' : 'text-gray-500'}`}>
                            {isOverdue ? `${Math.abs(daysUntilDue)} days overdue` : `${daysUntilDue} days left`}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {getPriorityBadge(request.priority)}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center">
                  <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No requests found</p>
                  <p className="text-sm text-gray-400 mt-1">
                    {filters.searchQuery || filters.status || filters.priority
                      ? 'Try adjusting your filters'
                      : 'Create your first client data request to get started'}
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Summary Footer */}
      {filteredRequests.length > 0 && (
        <div className="mt-4 text-sm text-gray-600">
          Showing {filteredRequests.length} of {requests.length} requests
        </div>
      )}
    </div>
  );
};

export default ActiveRequestsDashboard;
