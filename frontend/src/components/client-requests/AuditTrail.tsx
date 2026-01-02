import React from 'react';
import { Clock, Mail, FileText, CheckCircle, AlertCircle, Send, User, Download } from 'lucide-react';

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  type: 'request-created' | 'request-sent' | 'reminder-sent' | 'document-uploaded' | 
        'document-rejected' | 'extension-requested' | 'extension-approved' | 'extension-rejected' |
        'comment-added' | 'request-completed' | 'email-sent' | 'email-opened' | 'email-failed';
  actor: string;
  actorType: 'auditor' | 'client' | 'system';
  description: string;
  metadata?: {
    requestNumber?: string;
    documentName?: string;
    emailTo?: string;
    emailSubject?: string;
    ipAddress?: string;
    userAgent?: string;
    receiptId?: string;
  };
}

interface AuditTrailProps {
  requestId: string;
  entries: AuditLogEntry[];
  onExport?: () => void;
}

const AuditTrail: React.FC<AuditTrailProps> = ({
  requestId,
  entries,
  onExport
}) => {
  const getIcon = (type: AuditLogEntry['type']) => {
    switch (type) {
      case 'request-created':
      case 'request-sent':
        return <FileText className="text-blue-600" size={18} />;
      case 'reminder-sent':
      case 'email-sent':
        return <Mail className="text-purple-600" size={18} />;
      case 'document-uploaded':
        return <CheckCircle className="text-green-600" size={18} />;
      case 'document-rejected':
      case 'email-failed':
        return <AlertCircle className="text-red-600" size={18} />;
      case 'extension-requested':
      case 'extension-approved':
      case 'extension-rejected':
        return <Clock className="text-yellow-600" size={18} />;
      case 'request-completed':
        return <CheckCircle className="text-green-600" size={18} />;
      case 'email-opened':
        return <Mail className="text-green-600" size={18} />;
      default:
        return <FileText className="text-gray-600" size={18} />;
    }
  };

  const getActorBadge = (actorType: AuditLogEntry['actorType']) => {
    const colors = {
      'auditor': 'bg-blue-100 text-blue-700',
      'client': 'bg-green-100 text-green-700',
      'system': 'bg-gray-100 text-gray-700'
    };

    return (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${colors[actorType]}`}>
        {actorType.charAt(0).toUpperCase() + actorType.slice(1)}
      </span>
    );
  };

  const groupByDate = () => {
    const grouped: Record<string, AuditLogEntry[]> = {};
    
    entries.forEach(entry => {
      const date = new Date(entry.timestamp).toLocaleDateString();
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(entry);
    });

    return Object.entries(grouped).sort((a, b) => 
      new Date(b[0]).getTime() - new Date(a[0]).getTime()
    );
  };

  const groupedEntries = groupByDate();

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="text-gray-600" size={20} />
            <h3 className="font-semibold text-gray-900">Complete Audit Trail</h3>
            <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
              {entries.length} events
            </span>
          </div>
          {onExport && (
            <button
              onClick={onExport}
              className="flex items-center gap-2 px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
            >
              <Download size={16} />
              Export Log
            </button>
          )}
        </div>
      </div>

      {/* Timeline */}
      <div className="p-4">
        {groupedEntries.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Clock size={48} className="mx-auto mb-3 text-gray-400" />
            <p className="font-medium">No activity recorded yet</p>
          </div>
        ) : (
          <div className="space-y-6">
            {groupedEntries.map(([date, dateEntries]) => (
              <div key={date}>
                {/* Date Header */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-px flex-1 bg-gray-200"></div>
                  <span className="text-sm font-medium text-gray-600">{date}</span>
                  <div className="h-px flex-1 bg-gray-200"></div>
                </div>

                {/* Entries for this date */}
                <div className="space-y-3">
                  {dateEntries.map(entry => (
                    <div
                      key={entry.id}
                      className="flex gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      {/* Icon */}
                      <div className="flex-shrink-0 mt-0.5">
                        {getIcon(entry.type)}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-medium text-gray-900">
                              {entry.description}
                            </span>
                            {getActorBadge(entry.actorType)}
                          </div>
                          <span className="text-xs text-gray-500 whitespace-nowrap">
                            {new Date(entry.timestamp).toLocaleTimeString()}
                          </span>
                        </div>

                        <div className="flex items-center gap-1 text-sm text-gray-600 mb-1">
                          <User size={14} />
                          <span>{entry.actor}</span>
                        </div>

                        {/* Metadata */}
                        {entry.metadata && (
                          <div className="mt-2 p-2 bg-gray-100 rounded text-xs text-gray-700 space-y-1">
                            {entry.metadata.requestNumber && (
                              <div>Request: {entry.metadata.requestNumber}</div>
                            )}
                            {entry.metadata.documentName && (
                              <div>Document: {entry.metadata.documentName}</div>
                            )}
                            {entry.metadata.emailTo && (
                              <div>To: {entry.metadata.emailTo}</div>
                            )}
                            {entry.metadata.emailSubject && (
                              <div>Subject: {entry.metadata.emailSubject}</div>
                            )}
                            {entry.metadata.receiptId && (
                              <div className="flex items-center gap-1 text-green-700">
                                <CheckCircle size={12} />
                                Receipt ID: {entry.metadata.receiptId}
                              </div>
                            )}
                            {entry.metadata.ipAddress && (
                              <div className="text-gray-500">IP: {entry.metadata.ipAddress}</div>
                            )}
                          </div>
                        )}

                        {/* Email status indicators */}
                        {entry.type === 'email-sent' && (
                          <div className="mt-2 flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                              <Send size={12} />
                              Sent
                            </span>
                          </div>
                        )}
                        {entry.type === 'email-opened' && (
                          <div className="mt-2 flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full">
                              <Mail size={12} />
                              Opened by recipient
                            </span>
                          </div>
                        )}
                        {entry.type === 'email-failed' && (
                          <div className="mt-2 flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded-full">
                              <AlertCircle size={12} />
                              Delivery failed
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Summary Stats */}
      {entries.length > 0 && (
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Documents Uploaded</span>
              <div className="font-semibold text-gray-900">
                {entries.filter(e => e.type === 'document-uploaded').length}
              </div>
            </div>
            <div>
              <span className="text-gray-600">Reminders Sent</span>
              <div className="font-semibold text-gray-900">
                {entries.filter(e => e.type === 'reminder-sent').length}
              </div>
            </div>
            <div>
              <span className="text-gray-600">Extensions</span>
              <div className="font-semibold text-gray-900">
                {entries.filter(e => e.type.includes('extension')).length}
              </div>
            </div>
            <div>
              <span className="text-gray-600">Total Events</span>
              <div className="font-semibold text-gray-900">{entries.length}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuditTrail;
