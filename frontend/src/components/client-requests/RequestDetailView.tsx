import React from 'react';
import {
  ArrowLeft, Calendar, Clock, User, FileText, CheckCircle, AlertCircle,
  MessageSquare, Paperclip, Send, Phone, Mail
} from 'lucide-react';
import { ClientDataRequest, RequestItem } from '../../types/clientRequest';

interface RequestDetailViewProps {
  request: ClientDataRequest;
  onBack: () => void;
  onUpdate: (request: ClientDataRequest) => void;
}

const RequestDetailView: React.FC<RequestDetailViewProps> = ({ request, onBack, onUpdate }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'received': return 'text-green-600 bg-green-100';
      case 'rejected': return 'text-red-600 bg-red-100';
      case 'clarification-needed': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const progress = request.analytics?.progressPercentage || 0;
  const daysLeft = request.analytics?.daysUntilDue || 0;

  return (
    <div className="h-full p-6 bg-gray-50">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft size={20} />
          <span>Back to Requests</span>
        </button>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{request.title}</h1>
              <p className="text-gray-600 mt-1">{request.requestNumber}</p>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                <Mail size={18} />
                <span>Email</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                <Phone size={18} />
                <span>Call</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4">
            <div>
              <div className="text-sm text-gray-600 mb-1">Client</div>
              <div className="font-medium text-gray-900">{request.client.name}</div>
              <div className="text-sm text-gray-500">{request.client.contactPerson}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Due Date</div>
              <div className="font-medium text-gray-900">
                {new Date(request.dueDate).toLocaleDateString()}
              </div>
              <div className={`text-sm ${daysLeft < 0 ? 'text-red-600' : 'text-gray-500'}`}>
                {daysLeft < 0 ? `${Math.abs(daysLeft)} days overdue` : `${daysLeft} days left`}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Status</div>
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(request.status)}`}>
                {request.status}
              </span>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Progress</div>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="text-sm font-medium">{progress}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Items */}
        <div className="col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Request Items ({request.analytics?.receivedItems}/{request.analytics?.totalItems})
            </h2>
            <div className="space-y-3">
              {request.items.map((item, index) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {item.status === 'received' ? (
                        <CheckCircle size={18} className="text-green-600" />
                      ) : (
                        <Clock size={18} className="text-gray-400" />
                      )}
                      <span className="font-medium text-gray-900">
                        {index + 1}. {item.title}
                      </span>
                      {item.required && (
                        <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded-full">
                          Required
                        </span>
                      )}
                    </div>
                    {item.description && (
                      <p className="text-sm text-gray-600 mb-2 ml-6">{item.description}</p>
                    )}
                    <div className="flex items-center gap-4 text-xs text-gray-500 ml-6">
                      <span>Format: {item.format.join(', ')}</span>
                      {item.receivedDate && (
                        <span className="text-green-600">
                          ✓ Received {new Date(item.receivedDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Communication */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Communication History</h2>
            <div className="space-y-4">
              {request.communications.length > 0 ? (
                request.communications.map((comm) => (
                  <div key={comm.id} className="pb-4 border-b border-gray-200 last:border-0">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm">
                        {comm.from.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900">{comm.type}</div>
                        <div className="text-xs text-gray-500">
                          {new Date(comm.timestamp).toLocaleString()}
                        </div>
                        <p className="text-sm text-gray-700 mt-1">{comm.message}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                  <p>No communications yet</p>
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add a note or message..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
                <button className="px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Reminders</h2>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <AlertCircle size={16} className="text-yellow-600" />
                <span className="text-gray-700">
                  {request.analytics?.remindersSent} reminders sent
                </span>
              </div>
              <div className="text-gray-600">
                Next reminder: {request.reminderSettings.enabled ? 'Scheduled' : 'Disabled'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestDetailView;
