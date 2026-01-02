import React, { useState, useEffect } from 'react';
import { AlertTriangle, Calendar, TrendingUp, Users, Mail, Bell } from 'lucide-react';
import { ExtensionRequest } from '../../types/clientRequest';

export interface ExtensionPattern {
  clientId: string;
  clientName: string;
  extensionCount: number;
  averageExtensionDays: number;
  lastExtensionDate: string;
  risk: 'low' | 'medium' | 'high';
}

interface ExtensionTrackingProps {
  extensions: ExtensionRequest[];
  onApprove: (extensionId: string, newDeadline: string) => void;
  onReject: (extensionId: string, reason: string) => void;
  onEscalate: (extensionId: string, escalateTo: string[]) => void;
  autoEscalationThreshold?: number; // Number of extensions before auto-escalation
}

const ExtensionTracking: React.FC<ExtensionTrackingProps> = ({
  extensions,
  onApprove,
  onReject,
  onEscalate,
  autoEscalationThreshold = 3
}) => {
  const [selectedExtension, setSelectedExtension] = useState<ExtensionRequest | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [escalationEmails, setEscalationEmails] = useState<string[]>(['manager@audit.com']);
  const [patterns, setPatterns] = useState<ExtensionPattern[]>([]);

  // Calculate extension patterns
  useEffect(() => {
    const clientPatterns: Record<string, ExtensionPattern> = {};

    extensions.forEach(ext => {
      const key = ext.clientId || 'unknown';
      if (!clientPatterns[key]) {
        clientPatterns[key] = {
          clientId: ext.clientId || 'unknown',
          clientName: ext.clientName || 'Unknown',
          extensionCount: 0,
          averageExtensionDays: 0,
          lastExtensionDate: ext.requestedDate,
          risk: 'low'
        };
      }

      clientPatterns[key].extensionCount++;
      clientPatterns[key].lastExtensionDate = ext.requestedDate;
    });

    // Calculate risk levels
    Object.values(clientPatterns).forEach(pattern => {
      if (pattern.extensionCount >= autoEscalationThreshold + 2) {
        pattern.risk = 'high';
      } else if (pattern.extensionCount >= autoEscalationThreshold) {
        pattern.risk = 'medium';
      } else {
        pattern.risk = 'low';
      }
    });

    setPatterns(Object.values(clientPatterns));
  }, [extensions, autoEscalationThreshold]);

  const pendingExtensions = extensions.filter(e => e.status === 'pending');
  const approvedExtensions = extensions.filter(e => e.status === 'approved');
  const rejectedExtensions = extensions.filter(e => e.status === 'rejected');

  const handleApprove = (extensionId: string, newDeadline: string) => {
    onApprove(extensionId, newDeadline);
    
    // Check for auto-escalation
    const extension = extensions.find(e => e.id === extensionId);
    if (extension) {
      const clientExtensions = extensions.filter(e => 
        e.clientId === extension.clientId && 
        (e.status === 'approved' || e.id === extensionId)
      );
      
      if (clientExtensions.length >= autoEscalationThreshold) {
        // Auto-escalate to management
        setTimeout(() => {
          onEscalate(extensionId, escalationEmails);
        }, 100);
      }
    }
    
    setSelectedExtension(null);
  };

  const handleReject = (extensionId: string) => {
    if (rejectReason.trim()) {
      onReject(extensionId, rejectReason);
      setShowRejectForm(false);
      setRejectReason('');
      setSelectedExtension(null);
    }
  };

  const getDaysBetween = (date1: string, date2: string) => {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    return Math.ceil((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="space-y-6">
      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-yellow-600">{pendingExtensions.length}</p>
            </div>
            <Calendar className="text-yellow-600" size={32} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Approved</p>
              <p className="text-2xl font-bold text-green-600">{approvedExtensions.length}</p>
            </div>
            <Calendar className="text-green-600" size={32} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Rejected</p>
              <p className="text-2xl font-bold text-red-600">{rejectedExtensions.length}</p>
            </div>
            <Calendar className="text-red-600" size={32} />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">High Risk Clients</p>
              <p className="text-2xl font-bold text-red-600">
                {patterns.filter(p => p.risk === 'high').length}
              </p>
            </div>
            <AlertTriangle className="text-red-600" size={32} />
          </div>
        </div>
      </div>

      {/* Client Patterns */}
      {patterns.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <TrendingUp size={20} />
              Extension Patterns by Client
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Client</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Extensions</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Last Extension</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Risk Level</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {patterns.map(pattern => (
                  <tr key={pattern.clientId} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-900">{pattern.clientName}</td>
                    <td className="px-4 py-3 text-sm">
                      <span className={`font-semibold ${
                        pattern.extensionCount >= autoEscalationThreshold + 2 ? 'text-red-600' :
                        pattern.extensionCount >= autoEscalationThreshold ? 'text-yellow-600' :
                        'text-gray-600'
                      }`}>
                        {pattern.extensionCount}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {new Date(pattern.lastExtensionDate).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        pattern.risk === 'high' ? 'bg-red-100 text-red-700' :
                        pattern.risk === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {pattern.risk.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {pattern.risk !== 'low' && (
                        <button
                          onClick={() => {
                            const clientExtensions = extensions.filter(e => e.clientId === pattern.clientId);
                            if (clientExtensions.length > 0) {
                              onEscalate(clientExtensions[0].id, escalationEmails);
                            }
                          }}
                          className="flex items-center gap-1 px-3 py-1 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
                        >
                          <Bell size={14} />
                          Escalate
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pending Extensions */}
      {pendingExtensions.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <Calendar size={20} />
              Pending Extension Requests
            </h3>
          </div>
          <div className="divide-y divide-gray-200">
            {pendingExtensions.map(extension => {
              const daysRequested = getDaysBetween(extension.currentDeadline, extension.requestedDeadline);
              const isExcessive = daysRequested > 7;

              return (
                <div key={extension.id} className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold text-gray-900">{extension.clientName}</span>
                        {isExcessive && (
                          <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded-full">
                            Excessive
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{extension.reason}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>Current: {new Date(extension.currentDeadline).toLocaleDateString()}</span>
                        <span>→</span>
                        <span>Requested: {new Date(extension.requestedDeadline).toLocaleDateString()}</span>
                        <span className={`font-semibold ${isExcessive ? 'text-red-600' : 'text-gray-700'}`}>
                          (+{daysRequested} days)
                        </span>
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        Requested on {new Date(extension.requestedDate).toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  {selectedExtension?.id === extension.id ? (
                    <div className="space-y-3 mt-3 p-3 bg-gray-50 rounded-lg">
                      {!showRejectForm ? (
                        <>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Approve New Deadline
                            </label>
                            <input
                              type="date"
                              defaultValue={extension.requestedDeadline}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                              min={extension.currentDeadline}
                              onChange={(e) => {
                                extension.requestedDeadline = e.target.value;
                              }}
                            />
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleApprove(extension.id, extension.requestedDeadline)}
                              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => setShowRejectForm(true)}
                              className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                            >
                              Reject
                            </button>
                            <button
                              onClick={() => setSelectedExtension(null)}
                              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                            >
                              Cancel
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <textarea
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                            placeholder="Explain why you're rejecting this extension request..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                            rows={3}
                          />
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleReject(extension.id)}
                              disabled={!rejectReason.trim()}
                              className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-300"
                            >
                              Confirm Rejection
                            </button>
                            <button
                              onClick={() => {
                                setShowRejectForm(false);
                                setRejectReason('');
                              }}
                              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                            >
                              Back
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedExtension(extension)}
                        className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                      >
                        Review
                      </button>
                      {isExcessive && (
                        <button
                          onClick={() => onEscalate(extension.id, escalationEmails)}
                          className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
                        >
                          <Bell size={16} />
                          Escalate
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Auto-Escalation Settings */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="text-yellow-600 mt-0.5" size={20} />
          <div className="flex-1">
            <h4 className="font-semibold text-yellow-900 mb-1">Auto-Escalation Active</h4>
            <p className="text-sm text-yellow-700 mb-3">
              Clients with {autoEscalationThreshold}+ extension requests will be automatically escalated to management.
            </p>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-yellow-900">
                Escalation Recipients
              </label>
              {escalationEmails.map((email, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Mail size={16} className="text-yellow-600" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      const newEmails = [...escalationEmails];
                      newEmails[index] = e.target.value;
                      setEscalationEmails(newEmails);
                    }}
                    className="flex-1 px-3 py-1 border border-yellow-300 rounded-lg text-sm"
                  />
                </div>
              ))}
              <button
                onClick={() => setEscalationEmails([...escalationEmails, ''])}
                className="text-sm text-yellow-700 hover:text-yellow-800 font-medium"
              >
                + Add Recipient
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExtensionTracking;
