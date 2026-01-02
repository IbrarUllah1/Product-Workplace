import React, { useState } from 'react';
import {
  FileText,
  CheckCircle2,
  Clock,
  Upload,
  Calendar,
  Video,
  MessageSquare,
  AlertCircle,
  Download,
  ExternalLink,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export type ClientTaskStatus = 'pending' | 'submitted' | 'approved' | 'rejected';
export type ClientTaskType = 'document' | 'response' | 'meeting' | 'review';

export interface ClientDocument {
  id: string;
  name: string;
  type: string;
  status: ClientTaskStatus;
  dueDate: Date;
  submittedDate?: Date;
  description: string;
  templateUrl?: string;
  uploadedFiles?: Array<{
    name: string;
    size: number;
    uploadedAt: Date;
  }>;
}

export interface ManagementResponse {
  id: string;
  findingNumber: string;
  findingTitle: string;
  status: ClientTaskStatus;
  dueDate?: Date;
  acknowledgedDate?: Date;
  responseText?: string;
  actionPlan?: string;
}

export interface UpcomingMeeting {
  id: string;
  title: string;
  date: Date;
  time: string;
  duration: string;
  location?: string;
  meetingLink?: string;
  attendees: string[];
  agenda?: string;
  materialsUrl?: string;
}

export interface ClientTaskListProps {
  clientName: string;
  documents: ClientDocument[];
  responses: ManagementResponse[];
  meetings: UpcomingMeeting[];
  onDocumentUpload: (documentId: string, files: FileList) => void;
  onResponseSubmit: (responseId: string, text: string) => void;
  onJoinMeeting: (meetingId: string) => void;
}

export const ClientTaskList: React.FC<ClientTaskListProps> = ({
  clientName,
  documents,
  responses,
  meetings,
  onDocumentUpload,
  onResponseSubmit,
  onJoinMeeting
}) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['documents', 'responses', 'meetings'])
  );
  const [uploadingDoc, setUploadingDoc] = useState<string | null>(null);
  const [respondingTo, setRespondingTo] = useState<string | null>(null);
  const [responseText, setResponseText] = useState('');

  const toggleSection = (section: string) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(section)) {
        newSet.delete(section);
      } else {
        newSet.add(section);
      }
      return newSet;
    });
  };

  const handleFileUpload = (documentId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploadingDoc(documentId);
      onDocumentUpload(documentId, e.target.files);
      setTimeout(() => setUploadingDoc(null), 1500);
    }
  };

  const handleResponseSubmit = (responseId: string) => {
    if (responseText.trim()) {
      onResponseSubmit(responseId, responseText);
      setRespondingTo(null);
      setResponseText('');
    }
  };

  const getStatusIcon = (status: ClientTaskStatus) => {
    switch (status) {
      case 'submitted':
      case 'approved':
        return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case 'rejected':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Clock className="w-5 h-5 text-orange-500" />;
    }
  };

  const getStatusBadge = (status: ClientTaskStatus, date?: Date) => {
    switch (status) {
      case 'submitted':
        return (
          <span className="px-3 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">
            Submitted {date && `• ${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`}
          </span>
        );
      case 'approved':
        return (
          <span className="px-3 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
            ✓ Approved
          </span>
        );
      case 'rejected':
        return (
          <span className="px-3 py-1 text-xs font-medium bg-red-100 text-red-700 rounded-full">
            Rejected • Action Required
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 text-xs font-medium bg-orange-100 text-orange-700 rounded-full">
            ⏳ Pending
          </span>
        );
    }
  };

  const getDueDateColor = (dueDate: Date) => {
    const now = new Date();
    const diffDays = Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'text-red-600 font-semibold';
    if (diffDays <= 3) return 'text-orange-600 font-semibold';
    if (diffDays <= 7) return 'text-yellow-600';
    return 'text-gray-600';
  };

  const formatDueDate = (dueDate: Date) => {
    const now = new Date();
    const diffDays = Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return `Overdue: ${Math.abs(diffDays)} day${Math.abs(diffDays) !== 1 ? 's' : ''}`;
    if (diffDays === 0) return 'Due: Today';
    if (diffDays === 1) return 'Due: Tomorrow';
    return `Due: ${dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
  };

  const SectionHeader: React.FC<{
    id: string;
    title: string;
    icon: React.ReactNode;
    count: number;
    pendingCount?: number;
  }> = ({ id, title, icon, count, pendingCount }) => {
    const isExpanded = expandedSections.has(id);
    
    return (
      <button
        onClick={() => toggleSection(id)}
        className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg hover:from-blue-700 hover:to-blue-800 transition-colors"
      >
        <div className="flex items-center gap-3">
          {icon}
          <h2 className="text-lg font-semibold">{title}</h2>
          <span className="px-2 py-1 bg-white/20 rounded-full text-sm">
            {count}
          </span>
          {pendingCount !== undefined && pendingCount > 0 && (
            <span className="px-2 py-1 bg-yellow-400 text-yellow-900 rounded-full text-xs font-medium">
              {pendingCount} pending
            </span>
          )}
        </div>
        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
      </button>
    );
  };

  const DocumentItem: React.FC<{ document: ClientDocument }> = ({ document }) => {
    const isUploading = uploadingDoc === document.id;
    
    return (
      <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:shadow-sm transition-all">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-start gap-3 flex-1">
            {getStatusIcon(document.status)}
            <div className="flex-1">
              <h3 className="font-medium text-gray-900 mb-1">{document.name}</h3>
              <p className="text-sm text-gray-600 mb-2">{document.description}</p>
              {getStatusBadge(document.status, document.submittedDate)}
            </div>
          </div>
          {document.status === 'pending' && (
            <span className={`text-sm ${getDueDateColor(document.dueDate)}`}>
              {formatDueDate(document.dueDate)}
            </span>
          )}
        </div>

        {/* Uploaded Files */}
        {document.uploadedFiles && document.uploadedFiles.length > 0 && (
          <div className="bg-gray-50 rounded p-3 mb-3">
            <p className="text-xs font-medium text-gray-600 mb-2">Uploaded Files:</p>
            {document.uploadedFiles.map((file, idx) => (
              <div key={idx} className="flex items-center justify-between py-1">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-700">{file.name}</span>
                  <span className="text-xs text-gray-500">
                    ({(file.size / 1024).toFixed(1)} KB)
                  </span>
                </div>
                <button className="text-blue-600 hover:text-blue-700">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {document.status === 'pending' && (
            <>
              <label className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors text-sm font-medium">
                <Upload className="w-4 h-4" />
                {isUploading ? 'Uploading...' : 'Upload Document'}
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => handleFileUpload(document.id, e)}
                  multiple
                />
              </label>
              {document.templateUrl && (
                <a
                  href={document.templateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                >
                  <Download className="w-4 h-4" />
                  Download Template
                </a>
              )}
            </>
          )}
          {document.status === 'submitted' && (
            <span className="text-sm text-gray-600 italic">
              Pending auditor review...
            </span>
          )}
        </div>
      </div>
    );
  };

  const ResponseItem: React.FC<{ response: ManagementResponse }> = ({ response }) => {
    const isResponding = respondingTo === response.id;
    
    return (
      <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:shadow-sm transition-all">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-start gap-3 flex-1">
            {getStatusIcon(response.status)}
            <div className="flex-1">
              <h3 className="font-medium text-gray-900 mb-1">
                Finding #{response.findingNumber} - {response.findingTitle}
              </h3>
              {getStatusBadge(response.status, response.acknowledgedDate)}
            </div>
          </div>
          {response.status === 'pending' && response.dueDate && (
            <span className={`text-sm ${getDueDateColor(response.dueDate)}`}>
              {formatDueDate(response.dueDate)}
            </span>
          )}
        </div>

        {/* Response Content */}
        {response.responseText && (
          <div className="bg-green-50 border border-green-200 rounded p-3 mb-3">
            <p className="text-xs font-medium text-green-800 mb-1">Your Response:</p>
            <p className="text-sm text-gray-700">{response.responseText}</p>
          </div>
        )}

        {response.actionPlan && (
          <div className="bg-blue-50 border border-blue-200 rounded p-3 mb-3">
            <p className="text-xs font-medium text-blue-800 mb-1">Action Plan:</p>
            <p className="text-sm text-gray-700">{response.actionPlan}</p>
          </div>
        )}

        {/* Response Form */}
        {response.status === 'pending' && !isResponding && (
          <button
            onClick={() => setRespondingTo(response.id)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            <MessageSquare className="w-4 h-4" />
            Provide Response
          </button>
        )}

        {isResponding && (
          <div className="space-y-3">
            <textarea
              value={responseText}
              onChange={(e) => setResponseText(e.target.value)}
              placeholder="Enter your management response and action plan..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              rows={4}
            />
            <div className="flex gap-2">
              <button
                onClick={() => handleResponseSubmit(response.id)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                Submit Response
              </button>
              <button
                onClick={() => {
                  setRespondingTo(null);
                  setResponseText('');
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  const MeetingItem: React.FC<{ meeting: UpcomingMeeting }> = ({ meeting }) => {
    const now = new Date();
    const meetingDate = meeting.date;
    const isToday = meetingDate.toDateString() === now.toDateString();
    const isTomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000).toDateString() === meetingDate.toDateString();
    
    return (
      <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:shadow-sm transition-all">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-start gap-3 flex-1">
            <Calendar className="w-5 h-5 text-blue-600" />
            <div className="flex-1">
              <h3 className="font-medium text-gray-900 mb-1">{meeting.title}</h3>
              <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 mb-2">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {isToday ? 'Today' : isTomorrow ? 'Tomorrow' : meetingDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {meeting.time}
                </span>
                <span className="text-gray-500">({meeting.duration})</span>
              </div>
              {meeting.agenda && (
                <p className="text-sm text-gray-600 mb-2">{meeting.agenda}</p>
              )}
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span>{meeting.attendees.length} attendee{meeting.attendees.length !== 1 ? 's' : ''}</span>
                {meeting.location && <span>• {meeting.location}</span>}
              </div>
            </div>
          </div>
          {isToday && (
            <span className="px-3 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
              Today
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {meeting.meetingLink && (
            <button
              onClick={() => onJoinMeeting(meeting.id)}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
            >
              <Video className="w-4 h-4" />
              Join Meeting
            </button>
          )}
          {meeting.materialsUrl && (
            <a
              href={meeting.materialsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
            >
              <ExternalLink className="w-4 h-4" />
              View Materials
            </a>
          )}
        </div>
      </div>
    );
  };

  const pendingDocuments = documents.filter(d => d.status === 'pending').length;
  const pendingResponses = responses.filter(r => r.status === 'pending').length;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          YOUR ACTION ITEMS - {clientName}
        </h1>
        <p className="text-gray-600">
          Track and manage your audit deliverables in one place
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Documents Required</p>
              <p className="text-2xl font-bold text-gray-900">{documents.length}</p>
            </div>
            <FileText className="w-8 h-8 text-blue-600" />
          </div>
          {pendingDocuments > 0 && (
            <p className="text-xs text-orange-600 mt-2">{pendingDocuments} pending upload</p>
          )}
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Responses Needed</p>
              <p className="text-2xl font-bold text-gray-900">{responses.length}</p>
            </div>
            <MessageSquare className="w-8 h-8 text-purple-600" />
          </div>
          {pendingResponses > 0 && (
            <p className="text-xs text-orange-600 mt-2">{pendingResponses} awaiting response</p>
          )}
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Upcoming Meetings</p>
              <p className="text-2xl font-bold text-gray-900">{meetings.length}</p>
            </div>
            <Calendar className="w-8 h-8 text-green-600" />
          </div>
        </div>
      </div>

      {/* Documents Section */}
      <div className="bg-white rounded-lg shadow-sm mb-6 overflow-hidden">
        <SectionHeader
          id="documents"
          title="DOCUMENTS REQUIRED"
          icon={<FileText className="w-5 h-5" />}
          count={documents.length}
          pendingCount={pendingDocuments}
        />
        {expandedSections.has('documents') && (
          <div className="p-4 space-y-4">
            {documents.map(doc => (
              <DocumentItem key={doc.id} document={doc} />
            ))}
          </div>
        )}
      </div>

      {/* Responses Section */}
      <div className="bg-white rounded-lg shadow-sm mb-6 overflow-hidden">
        <SectionHeader
          id="responses"
          title="MANAGEMENT RESPONSES"
          icon={<MessageSquare className="w-5 h-5" />}
          count={responses.length}
          pendingCount={pendingResponses}
        />
        {expandedSections.has('responses') && (
          <div className="p-4 space-y-4">
            {responses.map(response => (
              <ResponseItem key={response.id} response={response} />
            ))}
          </div>
        )}
      </div>

      {/* Meetings Section */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <SectionHeader
          id="meetings"
          title="UPCOMING MEETINGS"
          icon={<Calendar className="w-5 h-5" />}
          count={meetings.length}
        />
        {expandedSections.has('meetings') && (
          <div className="p-4 space-y-4">
            {meetings.map(meeting => (
              <MeetingItem key={meeting.id} meeting={meeting} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Mock data generator
export const getMockClientData = () => {
  const today = new Date();

  const documents: ClientDocument[] = [
    {
      id: '1',
      name: 'Bank Statements',
      type: 'Financial',
      status: 'submitted',
      dueDate: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000),
      submittedDate: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000),
      description: 'All bank statements for December 2025',
      uploadedFiles: [
        { name: 'Chase_Checking_Dec2025.pdf', size: 245600, uploadedAt: new Date() },
        { name: 'BOA_Savings_Dec2025.pdf', size: 189400, uploadedAt: new Date() }
      ]
    },
    {
      id: '2',
      name: 'AR Aging Report',
      type: 'Financial',
      status: 'pending',
      dueDate: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000),
      description: 'Accounts receivable aging as of December 31, 2025',
      templateUrl: '/templates/ar-aging-template.xlsx'
    },
    {
      id: '3',
      name: 'Board Minutes',
      type: 'Governance',
      status: 'pending',
      dueDate: new Date(today.getTime() + 8 * 24 * 60 * 60 * 1000),
      description: 'Board meeting minutes for Q4 2025'
    }
  ];

  const responses: ManagementResponse[] = [
    {
      id: '1',
      findingNumber: '2025-001',
      findingTitle: 'Segregation of duties - cash handling',
      status: 'submitted',
      acknowledgedDate: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000),
      responseText: 'We acknowledge this finding and have implemented additional controls.',
      actionPlan: 'Hired additional staff member to separate cash handling and reconciliation duties. Effective January 2026.'
    },
    {
      id: '2',
      findingNumber: '2025-003',
      findingTitle: 'Inventory count procedures',
      status: 'pending',
      dueDate: new Date(today.getTime() + 23 * 24 * 60 * 60 * 1000)
    }
  ];

  const meetings: UpcomingMeeting[] = [
    {
      id: '1',
      title: 'Year-end close discussion',
      date: new Date(today.getTime() + 6 * 24 * 60 * 60 * 1000),
      time: '2:00 PM EST',
      duration: '1 hour',
      location: 'Conference Room A',
      meetingLink: 'https://meet.google.com/abc-defg-hij',
      attendees: ['CFO', 'Controller', 'Lead Auditor'],
      agenda: 'Review year-end close procedures and timeline',
      materialsUrl: '/materials/year-end-close-agenda.pdf'
    },
    {
      id: '2',
      title: 'Audit Committee Meeting',
      date: new Date(today.getTime() + 18 * 24 * 60 * 60 * 1000),
      time: '3:00 PM EST',
      duration: '2 hours',
      meetingLink: 'https://zoom.us/j/123456789',
      attendees: ['Board Members', 'Audit Committee', 'External Auditors'],
      agenda: 'Present audit findings and financial statements'
    }
  ];

  return { documents, responses, meetings };
};
