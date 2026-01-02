import React, { useState } from 'react';
import { X, Calendar, User, Tag, Paperclip, MessageSquare, Clock, MoreVertical } from 'lucide-react';
import { mockTeam, mockComments } from '../data/mockData';

interface RightPanelProps {
  selectedTask: any;
  onClose: () => void;
}

const RightPanel: React.FC<RightPanelProps> = ({ selectedTask, onClose }) => {
  const [activeTab, setActiveTab] = useState<'details' | 'activity' | 'comments'>('details');

  if (!selectedTask) {
    return (
      <aside className="w-96 bg-white border-l border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Task Details</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 flex items-center justify-center text-gray-500">
          <p>Select a task to view details</p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="w-96 bg-white border-l border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <h2 className="text-base font-semibold text-gray-900">Task Details</h2>
        <div className="flex items-center space-x-2">
          <button className="text-gray-400 hover:text-gray-600">
            <MoreVertical className="w-5 h-5" />
          </button>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        {(['details', 'activity', 'comments'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 px-4 py-2 text-sm font-medium ${
              activeTab === tab
                ? 'text-audit-600 border-b-2 border-audit-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4">
        {activeTab === 'details' && (
          <div className="space-y-6">
            {/* Task Title */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {selectedTask.title}
              </h3>
              <p className="text-sm text-gray-600">{selectedTask.description}</p>
            </div>

            {/* Status */}
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Status
              </label>
              <div className="mt-2">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  selectedTask.status === 'done' ? 'bg-green-100 text-green-800' :
                  selectedTask.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                  selectedTask.status === 'review' ? 'bg-purple-100 text-purple-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {selectedTask.status.replace('-', ' ').toUpperCase()}
                </span>
              </div>
            </div>

            {/* Priority */}
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Priority
              </label>
              <div className="mt-2">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  selectedTask.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                  selectedTask.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                  selectedTask.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {selectedTask.priority.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Assignee */}
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center">
                <User className="w-4 h-4 mr-1" />
                Assignee
              </label>
              <div className="mt-2 flex items-center space-x-2">
                <div className="w-8 h-8 bg-audit-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  {selectedTask.assignee?.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{selectedTask.assignee?.name}</p>
                  <p className="text-xs text-gray-500">{selectedTask.assignee?.role}</p>
                </div>
              </div>
            </div>

            {/* Due Date */}
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                Due Date
              </label>
              <p className="mt-2 text-sm text-gray-900">{selectedTask.dueDate}</p>
            </div>

            {/* Tags */}
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center">
                <Tag className="w-4 h-4 mr-1" />
                Tags
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedTask.tags?.map((tag: string, index: number) => (
                  <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Attachments */}
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center">
                <Paperclip className="w-4 h-4 mr-1" />
                Attachments
              </label>
              <p className="mt-2 text-sm text-gray-900">{selectedTask.attachments} files attached</p>
            </div>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="space-y-4">
            <div className="flex space-x-3">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-blue-600" />
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">
                  <span className="font-medium">Sarah Smith</span> changed status to In Progress
                </p>
                <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Paperclip className="w-4 h-4 text-green-600" />
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">
                  <span className="font-medium">John Doe</span> added 2 attachments
                </p>
                <p className="text-xs text-gray-500 mt-1">5 hours ago</p>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-4 h-4 text-purple-600" />
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">
                  <span className="font-medium">Mike Johnson</span> added a comment
                </p>
                <p className="text-xs text-gray-500 mt-1">1 day ago</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'comments' && (
          <div className="space-y-4">
            {mockComments.slice(0, 3).map((comment) => (
              <div key={comment.id} className="flex space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-audit-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                    {comment.user.name.charAt(0)}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-900">{comment.user.name}</span>
                    <span className="text-xs text-gray-500">{comment.timestamp}</span>
                  </div>
                  <p className="text-sm text-gray-700 mt-1">{comment.message}</p>
                </div>
              </div>
            ))}
            
            <div className="mt-4">
              <textarea
                placeholder="Add a comment..."
                rows={3}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-audit-500"
              />
              <button className="mt-2 px-4 py-2 text-sm font-medium text-white bg-audit-600 hover:bg-audit-700 rounded-lg">
                Post Comment
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default RightPanel;
