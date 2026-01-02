import React, { useState } from 'react';
import { Calendar, User, Paperclip, MessageSquare, MoreVertical, Clock, Plus } from 'lucide-react';
import { mockTasks } from '../data/mockData';
import { Task } from '../types/task';
import { useOutletContext } from 'react-router-dom';
import TaskDetailModal from './tasks/TaskDetailModal';

interface OutletContext {
  setSelectedTask: (task: Task) => void;
  setRightPanelOpen: (open: boolean) => void;
}

const TaskBoard = () => {
  const { setSelectedTask, setRightPanelOpen } = useOutletContext<OutletContext>();
  const [tasks, setTasks] = useState(mockTasks);
  const [selectedTaskForModal, setSelectedTaskForModal] = useState<Task | null>(null);

  const columns = [
    { id: 'todo', title: 'To Do', color: 'bg-gray-100' },
    { id: 'in-progress', title: 'In Progress', color: 'bg-blue-100' },
    { id: 'review', title: 'Review', color: 'bg-purple-100' },
    { id: 'done', title: 'Done', color: 'bg-green-100' },
  ];

  const handleTaskClick = (task: Task) => {
    setSelectedTaskForModal(task);
  };

  const handleTaskUpdate = (updatedTask: Task) => {
    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
  };

  const handleModalClose = () => {
    setSelectedTaskForModal(null);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'border-l-4 border-red-500';
      case 'high':
        return 'border-l-4 border-orange-500';
      case 'medium':
        return 'border-l-4 border-yellow-500';
      default:
        return 'border-l-4 border-gray-300';
    }
  };

  return (
    <div className="h-full p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Q4 Financial Audit</h1>
        <p className="text-gray-600 mt-1">ABC Corporation • Fieldwork Phase</p>
      </div>

      {/* Board Columns */}
      <div className="grid grid-cols-4 gap-4 h-[calc(100vh-180px)]">
        {columns.map((column) => {
          const columnTasks = tasks.filter((task) => task.status === column.id);
          
          return (
            <div key={column.id} className="flex flex-col">
              {/* Column Header */}
              <div className={`${column.color} rounded-lg px-4 py-3 mb-3`}>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">{column.title}</h3>
                  <span className="text-sm text-gray-600">{columnTasks.length}</span>
                </div>
              </div>

              {/* Task Cards */}
              <div className="flex-1 space-y-3 overflow-y-auto">
                {columnTasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => handleTaskClick(task)}
                    className={`bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer ${getPriorityColor(
                      task.priority
                    )}`}
                  >
                    {/* Task Title */}
                    <h4 className="font-medium text-gray-900 mb-2">{task.title}</h4>

                    {/* Tags */}
                    {task.tags && task.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {task.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Task Meta */}
                    <div className="space-y-2 text-sm text-gray-600">
                      {/* Due Date */}
                      <div className="flex items-center space-x-2">
                        <Calendar size={14} />
                        <span className="text-xs">{task.dueDate}</span>
                      </div>

                      {/* Assignee */}
                      {task.assignee && (
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center text-white text-xs font-medium">
                            {task.assignee.name.charAt(0)}
                          </div>
                          <span className="text-xs">{task.assignee.name}</span>
                        </div>
                      )}
                    </div>

                    {/* Footer Stats */}
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                      <div className="flex items-center space-x-3 text-gray-500">
                        {task.attachments.length > 0 && (
                          <div className="flex items-center space-x-1">
                            <Paperclip size={14} />
                            <span className="text-xs">{task.attachments.length}</span>
                          </div>
                        )}
                        {task.comments.length > 0 && (
                          <div className="flex items-center space-x-1">
                            <MessageSquare size={14} />
                            <span className="text-xs">{task.comments.length}</span>
                          </div>
                        )}
                        {task.timeEntries.length > 0 && (
                          <div className="flex items-center space-x-1">
                            <Clock size={14} />
                            <span className="text-xs">
                              {(task.timeEntries.reduce((sum, e) => sum + e.duration, 0) / 60).toFixed(1)}h
                            </span>
                          </div>
                        )}
                      </div>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MoreVertical size={14} />
                      </button>
                    </div>
                  </div>
                ))}
                
                {/* Add Task Button */}
                {columnTasks.length === 0 && (
                  <div className="text-center text-gray-400 text-sm py-8">
                    No tasks
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Task Detail Modal */}
      {selectedTaskForModal && (
        <TaskDetailModal
          task={selectedTaskForModal}
          onClose={handleModalClose}
          onUpdate={handleTaskUpdate}
        />
      )}
    </div>
  );
};

export default TaskBoard;
