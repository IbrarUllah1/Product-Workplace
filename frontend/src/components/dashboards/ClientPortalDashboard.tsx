import React from 'react';
import { useWorkflow } from '../../contexts/WorkflowContext';
import {
  CheckCircle,
  Clock,
  Upload,
  MessageSquare,
  Calendar,
  FileText,
  AlertCircle,
  Download,
  TrendingUp
} from 'lucide-react';

export const ClientPortalDashboard: React.FC = () => {
  const { currentProject, clientRequests } = useWorkflow();

  if (!currentProject) return <div>Loading...</div>;

  const documentsSubmitted = clientRequests.filter(r => r.status === 'uploaded' || r.status === 'approved').length;
  const totalRequests = clientRequests.length;
  const pendingRequests = clientRequests.filter(r => r.status === 'pending').length;
  const overdueRequests = clientRequests.filter(r => 
    r.status === 'pending' && new Date(r.dueDate) < new Date()
  ).length;

  const upcomingMeetings = [
    { date: '2024-12-28', time: '2:00 PM', title: 'Planning Discussion', type: 'planning' },
    { date: '2025-01-15', time: '10:00 AM', title: 'Draft Report Review', type: 'review' }
  ];

  const questions = [
    { id: '1', question: 'Clarification on revenue recognition policy for Q4', askedBy: currentProject.manager, date: new Date('2024-12-20'), answered: false },
    { id: '2', question: 'Additional support needed for Transaction #45678', askedBy: currentProject.manager, date: new Date('2024-12-21'), answered: false }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">{currentProject.name}</h1>
        <p className="text-gray-600 mt-1">Client Portal</p>
      </div>

      {/* Progress Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-lg p-6 text-white mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold">Your Audit Progress</h2>
            <p className="text-blue-100 mt-1">Updated daily</p>
          </div>
          <div className="text-right">
            <div className="text-5xl font-bold">{currentProject.progress}%</div>
            <p className="text-blue-100">Complete</p>
          </div>
        </div>
        <div className="w-full bg-blue-800/30 rounded-full h-4">
          <div
            className="bg-white h-4 rounded-full transition-all"
            style={{ width: `${currentProject.progress}%` }}
          />
        </div>
        <div className="grid grid-cols-4 gap-4 mt-6 text-sm">
          <div>
            <p className="text-blue-200">Planning</p>
            <p className="font-bold">✓ Complete</p>
          </div>
          <div>
            <p className="text-blue-200">Fieldwork</p>
            <p className="font-bold">In Progress</p>
          </div>
          <div>
            <p className="text-blue-200">Review</p>
            <p className="font-bold">Not Started</p>
          </div>
          <div>
            <p className="text-blue-200">Reporting</p>
            <p className="font-bold">Not Started</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Documents Submitted */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <FileText size={20} />
              Documents
            </h2>
            <span className="text-2xl font-bold text-blue-600">{documentsSubmitted}/{totalRequests}</span>
          </div>

          <div className="space-y-3">
            {clientRequests.map(request => (
              <div key={request.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-sm">{request.title}</p>
                  <p className="text-xs text-gray-600">
                    {request.status === 'pending' && `Due: ${new Date(request.dueDate).toLocaleDateString()}`}
                    {request.status === 'uploaded' && '✓ Submitted'}
                    {request.status === 'approved' && '✓✓ Approved'}
                  </p>
                </div>
                {request.status === 'pending' ? (
                  new Date(request.dueDate) < new Date() ? (
                    <AlertCircle className="text-red-500" size={20} />
                  ) : (
                    <Clock className="text-yellow-500" size={20} />
                  )
                ) : request.status === 'uploaded' ? (
                  <Clock className="text-blue-500" size={20} />
                ) : (
                  <CheckCircle className="text-green-500" size={20} />
                )}
              </div>
            ))}
          </div>

          {pendingRequests > 0 && (
            <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2">
              <Upload size={16} />
              Upload Documents ({pendingRequests} pending)
            </button>
          )}
        </div>

        {/* Questions from Audit Team */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <MessageSquare size={20} />
              Questions
            </h2>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
              {questions.filter(q => !q.answered).length} New
            </span>
          </div>

          <div className="space-y-3">
            {questions.map(q => (
              <div key={q.id} className={`p-3 rounded-lg border ${q.answered ? 'bg-gray-50 border-gray-200' : 'bg-yellow-50 border-yellow-200'}`}>
                <p className="text-sm font-medium mb-1">{q.question}</p>
                <div className="flex items-center justify-between text-xs text-gray-600">
                  <span>From: {q.askedBy.name}</span>
                  <span>{q.date.toLocaleDateString()}</span>
                </div>
                {!q.answered && (
                  <button className="mt-2 w-full px-3 py-1.5 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
                    Answer Question
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Calendar size={20} />
            Upcoming
          </h2>

          <div className="space-y-4">
            {upcomingMeetings.map((meeting, idx) => (
              <div key={idx} className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium">{meeting.title}</p>
                    <p className="text-sm text-gray-600">{meeting.date} at {meeting.time}</p>
                  </div>
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                    {meeting.type}
                  </span>
                </div>
                <button className="w-full px-3 py-1.5 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
                  Add to Calendar
                </button>
              </div>
            ))}

            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="text-green-600" size={20} />
                <p className="font-medium text-green-900">Draft Report</p>
              </div>
              <p className="text-sm text-gray-600">Expected: January 15, 2025</p>
            </div>
          </div>
        </div>
      </div>

      {/* Audit Team Contact */}
      <div className="mt-6 bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold mb-4">Your Audit Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
              {currentProject.partner.avatar}
            </div>
            <div>
              <p className="font-medium">{currentProject.partner.name}</p>
              <p className="text-sm text-gray-600">Partner</p>
              <p className="text-xs text-blue-600">{currentProject.partner.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
              {currentProject.manager.avatar}
            </div>
            <div>
              <p className="font-medium">{currentProject.manager.name}</p>
              <p className="text-sm text-gray-600">Manager</p>
              <p className="text-xs text-blue-600">{currentProject.manager.email}</p>
            </div>
          </div>
          <button className="flex items-center justify-center gap-2 p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <MessageSquare size={16} />
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
};
