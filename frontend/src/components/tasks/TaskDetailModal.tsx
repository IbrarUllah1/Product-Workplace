import React, { useState } from 'react';
import { X, Paperclip, MessageSquare, Clock, CheckSquare, Calendar, User, Tag } from 'lucide-react';
import { Task } from '../../types/task';
import TaskAttachmentsTab from './TaskAttachmentsTab';
import TaskCommentsTab from './TaskCommentsTab';
import TaskTimeLogTab from './TaskTimeLogTab';

interface TaskDetailModalProps {
  task: Task;
  onClose: () => void;
  onUpdate: (task: Task) => void;
}

type TabType = 'details' | 'attachments' | 'comments' | 'time';

const TaskDetailModal: React.FC<TaskDetailModalProps> = ({ task, onClose, onUpdate }) => {
  const [activeTab, setActiveTab] = useState<TabType>('details');
  const [editedTask, setEditedTask] = useState<Task>(task);

  const tabs = [
    { id: 'details' as TabType, label: 'Details', icon: CheckSquare },
    { id: 'attachments' as TabType, label: 'Attachments', icon: Paperclip, badge: task.attachments.length },
    { id: 'comments' as TabType, label: 'Comments', icon: MessageSquare, badge: task.comments.length },
    { id: 'time' as TabType, label: 'Time Log', icon: Clock, badge: task.timeEntries.length },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-700 border-red-300';
      case 'high': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'done': return 'bg-green-100 text-green-700';
      case 'in-progress': return 'bg-blue-100 text-blue-700';
      case 'review': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleSave = () => {
    onUpdate(editedTask);
    onClose();
  };

  const totalHours = task.timeEntries.reduce((sum, entry) => sum + entry.duration, 0) / 60;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-5xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-gray-200">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                {task.priority.toUpperCase()}
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                {task.status.replace('-', ' ').toUpperCase()}
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{task.title}</h2>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Calendar size={16} />
                <span>Due: {task.dueDate}</span>
              </div>
              {task.assignee && (
                <div className="flex items-center gap-1">
                  <User size={16} />
                  <span>{task.assignee.name}</span>
                </div>
              )}
              {totalHours > 0 && (
                <div className="flex items-center gap-1">
                  <Clock size={16} />
                  <span>{totalHours.toFixed(1)}h logged</span>
                </div>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 px-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon size={18} />
                <span className="font-medium">{tab.label}</span>
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className="bg-gray-200 text-gray-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'details' && (
            <div className="space-y-6">
              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={editedTask.description}
                  onChange={(e) => setEditedTask({ ...editedTask, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  rows={4}
                  placeholder="Add task description..."
                />
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                <div className="flex flex-wrap gap-2">
                  {task.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                    >
                      <Tag size={14} />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Checklist Items */}
              {task.checklistItems && task.checklistItems.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Checklist</label>
                  <div className="space-y-2">
                    {task.checklistItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={item.completed}
                          className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                          readOnly
                        />
                        <span className={item.completed ? 'line-through text-gray-500' : 'text-gray-900'}>
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Audit Area */}
              {task.auditArea && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Audit Area</label>
                  <div className="px-3 py-2 bg-blue-50 text-blue-700 rounded-lg inline-block">
                    {task.auditArea}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'attachments' && (
            <TaskAttachmentsTab task={editedTask} onUpdate={setEditedTask} />
          )}

          {activeTab === 'comments' && (
            <TaskCommentsTab task={editedTask} onUpdate={setEditedTask} />
          )}

          {activeTab === 'time' && (
            <TaskTimeLogTab task={editedTask} onUpdate={setEditedTask} />
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <div className="text-sm text-gray-600">
            Created {new Date(task.createdAt).toLocaleDateString()} by {task.createdBy.name}
          </div>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailModal;
