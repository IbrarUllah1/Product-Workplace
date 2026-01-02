import React, { useState } from 'react';
import { Calendar, Video, Clock, Users, FileText, MapPin, CheckCircle, AlertCircle, TrendingUp, MessageSquare, Plus } from 'lucide-react';
import { ClientMeeting, ClientRelationship } from '../../types/partnerDashboard';

interface ClientMeetingsPanelProps {
  meetings: ClientMeeting[];
  relationships: ClientRelationship[];
  onScheduleMeeting: (clientId: string) => void;
  onJoinMeeting: (meetingId: string) => void;
  onReviewMaterials: (meetingId: string) => void;
  onRescheduleMeeting: (meetingId: string) => void;
}

export const ClientMeetingsPanel: React.FC<ClientMeetingsPanelProps> = ({
  meetings,
  relationships,
  onScheduleMeeting,
  onJoinMeeting,
  onReviewMaterials,
  onRescheduleMeeting,
}) => {
  const [selectedTab, setSelectedTab] = useState<'meetings' | 'relationships'>('meetings');
  const [showNewMeetingModal, setShowNewMeetingModal] = useState(false);

  const getMeetingTypeColor = (type: string) => {
    switch (type) {
      case 'final': return 'bg-green-100 text-green-700 border-green-300';
      case 'planning': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'discussion': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'kickoff': return 'bg-purple-100 text-purple-700 border-purple-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'excellent': return 'text-green-600 bg-green-50 border-green-300';
      case 'good': return 'text-blue-600 bg-blue-50 border-blue-300';
      case 'concerning': return 'text-yellow-600 bg-yellow-50 border-yellow-300';
      case 'critical': return 'text-red-600 bg-red-50 border-red-300';
      default: return 'text-gray-600 bg-gray-50 border-gray-300';
    }
  };

  const getHealthIcon = (health: string) => {
    switch (health) {
      case 'excellent': return '🟢';
      case 'good': return '🟡';
      case 'concerning': return '🔴';
      case 'critical': return '⛔';
      default: return '⚪';
    }
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  };

  const formatDate = (date: Date) => {
    if (isToday(date)) return 'TODAY';
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    if (date.getDate() === tomorrow.getDate() &&
        date.getMonth() === tomorrow.getMonth() &&
        date.getFullYear() === tomorrow.getFullYear()) {
      return 'Tomorrow';
    }
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const upcomingMeetings = meetings
    .filter(m => new Date(m.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Calendar className="w-7 h-7 text-primary-600" />
            Client Meetings & Relationships
          </h2>
          <p className="text-gray-600 mt-1">Manage client interactions and relationship health</p>
        </div>

        <button
          onClick={() => setShowNewMeetingModal(true)}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Schedule New Meeting
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b-2 border-gray-200">
        <button
          onClick={() => setSelectedTab('meetings')}
          className={`px-6 py-3 font-semibold transition-colors ${
            selectedTab === 'meetings'
              ? 'border-b-4 border-primary-600 text-primary-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Upcoming Meetings ({upcomingMeetings.length})
        </button>
        <button
          onClick={() => setSelectedTab('relationships')}
          className={`px-6 py-3 font-semibold transition-colors ${
            selectedTab === 'relationships'
              ? 'border-b-4 border-primary-600 text-primary-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Client Relationships ({relationships.length})
        </button>
      </div>

      {/* Meetings Tab */}
      {selectedTab === 'meetings' && (
        <div className="space-y-4">
          {upcomingMeetings.length === 0 ? (
            <div className="bg-white rounded-xl border-2 border-gray-200 p-12 text-center">
              <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Upcoming Meetings</h3>
              <p className="text-gray-600 mb-4">Schedule a meeting with your clients</p>
              <button
                onClick={() => setShowNewMeetingModal(true)}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                Schedule Meeting
              </button>
            </div>
          ) : (
            upcomingMeetings.map((meeting) => (
              <div
                key={meeting.id}
                className={`bg-white rounded-xl border-2 p-6 transition-all ${
                  isToday(new Date(meeting.date))
                    ? 'border-red-400 bg-red-50 shadow-lg'
                    : 'border-gray-200 hover:border-primary-300'
                }`}
              >
                {/* Meeting Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {isToday(new Date(meeting.date)) && (
                        <span className="px-3 py-1 bg-red-600 text-white rounded-full text-xs font-bold animate-pulse">
                          TODAY
                        </span>
                      )}
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getMeetingTypeColor(meeting.type)}`}>
                        {meeting.type.toUpperCase()}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        meeting.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                        meeting.status === 'tentative' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {meeting.status.toUpperCase()}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {meeting.client} - {meeting.title}
                    </h3>
                    <p className="text-gray-600">{meeting.description}</p>
                  </div>
                </div>

                {/* Meeting Details */}
                <div className="grid md:grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Clock className="w-5 h-5 text-primary-600" />
                    <div>
                      <div className="text-xs text-gray-500">Date & Time</div>
                      <div className="font-semibold">
                        {formatDate(new Date(meeting.date))} {meeting.time}
                      </div>
                      <div className="text-xs text-gray-500">{meeting.duration} minutes</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-gray-700">
                    <MapPin className="w-5 h-5 text-primary-600" />
                    <div>
                      <div className="text-xs text-gray-500">Location</div>
                      <div className="font-semibold">{meeting.location}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-gray-700">
                    <Users className="w-5 h-5 text-primary-600" />
                    <div>
                      <div className="text-xs text-gray-500">Attendees</div>
                      <div className="font-semibold">{meeting.attendees.length} people</div>
                      <div className="text-xs text-gray-500">
                        {meeting.attendees.filter(a => a.confirmed).length} confirmed
                      </div>
                    </div>
                  </div>
                </div>

                {/* Attendees List */}
                <div className="mb-4">
                  <div className="text-sm font-semibold text-gray-700 mb-2">Attendees:</div>
                  <div className="flex flex-wrap gap-2">
                    {meeting.attendees.map((attendee, idx) => (
                      <div
                        key={idx}
                        className={`px-3 py-1 rounded-lg text-sm ${
                          attendee.confirmed
                            ? 'bg-green-50 text-green-700 border border-green-200'
                            : 'bg-gray-50 text-gray-700 border border-gray-200'
                        }`}
                      >
                        {attendee.name} ({attendee.role})
                        {attendee.confirmed && <CheckCircle className="w-3 h-3 inline ml-1" />}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Agenda */}
                {meeting.agenda && meeting.agenda.length > 0 && (
                  <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="text-sm font-semibold text-blue-900 mb-2">Agenda:</div>
                    <ol className="list-decimal list-inside text-sm text-blue-800 space-y-1">
                      {meeting.agenda.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Documents */}
                {meeting.documents.length > 0 && (
                  <div className="mb-4">
                    <div className="text-sm font-semibold text-gray-700 mb-2">Documents:</div>
                    <div className="flex flex-wrap gap-2">
                      {meeting.documents.map((doc) => (
                        <button
                          key={doc.id}
                          className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 text-sm flex items-center gap-1 border border-blue-200"
                        >
                          <FileText className="w-4 h-4" />
                          {doc.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  {meeting.meetingLink && (
                    <button
                      onClick={() => onJoinMeeting(meeting.id)}
                      className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <Video className="w-5 h-5" />
                      Join Meeting
                    </button>
                  )}
                  <button
                    onClick={() => onReviewMaterials(meeting.id)}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center gap-2"
                  >
                    <FileText className="w-5 h-5" />
                    Review Materials
                  </button>
                  <button
                    onClick={() => onRescheduleMeeting(meeting.id)}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
                  >
                    Reschedule
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Relationships Tab */}
      {selectedTab === 'relationships' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border-2 border-gray-200 p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Client Relationship Health</h3>

            <div className="space-y-3">
              {relationships.map((relationship) => (
                <div
                  key={relationship.clientId}
                  className={`p-4 rounded-lg border-2 ${getHealthColor(relationship.health)}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-lg font-bold text-gray-900">{relationship.clientName}</h4>
                        <span className="text-2xl">{getHealthIcon(relationship.health)}</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getHealthColor(relationship.health)}`}>
                          {relationship.health.toUpperCase()}
                        </span>
                      </div>
                      <div className="grid md:grid-cols-4 gap-3 text-sm">
                        <div>
                          <div className="text-gray-600">Relationship</div>
                          <div className="font-semibold">{relationship.relationshipYears}+ years</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Satisfaction</div>
                          <div className="font-semibold">{relationship.satisfactionScore}/5 ⭐</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Revenue YTD</div>
                          <div className="font-semibold">${relationship.revenueYTD.toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Profitability</div>
                          <div className="font-semibold">{relationship.profitability}%</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Issues & Strengths */}
                  <div className="grid md:grid-cols-2 gap-4 mb-3">
                    {relationship.issues.length > 0 && (
                      <div className="p-3 bg-white bg-opacity-50 rounded border border-current">
                        <div className="flex items-center gap-2 text-red-700 font-semibold mb-2">
                          <AlertCircle className="w-4 h-4" />
                          Issues
                        </div>
                        <ul className="list-disc list-inside text-sm space-y-1">
                          {relationship.issues.map((issue, idx) => (
                            <li key={idx}>{issue}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {relationship.strengths.length > 0 && (
                      <div className="p-3 bg-white bg-opacity-50 rounded border border-current">
                        <div className="flex items-center gap-2 text-green-700 font-semibold mb-2">
                          <CheckCircle className="w-4 h-4" />
                          Strengths
                        </div>
                        <ul className="list-disc list-inside text-sm space-y-1">
                          {relationship.strengths.map((strength, idx) => (
                            <li key={idx}>{strength}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Contact Info */}
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-3 pt-3 border-t border-current">
                    <div>
                      Last Contact: <strong>{new Date(relationship.lastContact).toLocaleDateString()}</strong>
                    </div>
                    {relationship.nextScheduledMeeting && (
                      <div>
                        Next Meeting: <strong>{new Date(relationship.nextScheduledMeeting).toLocaleDateString()}</strong>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => onScheduleMeeting(relationship.clientId)}
                      className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-semibold flex items-center gap-1"
                    >
                      <Calendar className="w-4 h-4" />
                      Schedule Meeting
                    </button>
                    <button className="px-3 py-1 bg-gray-600 text-white rounded-lg hover:bg-gray-700 text-sm font-semibold flex items-center gap-1">
                      <MessageSquare className="w-4 h-4" />
                      View Communication Log
                    </button>
                    <button className="px-3 py-1 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm font-semibold flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      Relationship Strategy
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* New Meeting Modal */}
      {showNewMeetingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Schedule New Meeting</h3>
            <p className="text-gray-600 mb-4">Meeting scheduling form would go here...</p>
            <div className="flex gap-3">
              <button className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
                Schedule Meeting
              </button>
              <button
                onClick={() => setShowNewMeetingModal(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
