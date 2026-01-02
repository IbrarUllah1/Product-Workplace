import React, { useState } from 'react';
import { Plus, Filter, Search } from 'lucide-react';
import TaskCard from './TaskCard';
import type { AuditTask, TaskStatus } from '../../data/taskBoardMockData';
import { statusLabels } from '../../data/taskBoardMockData';

interface TaskColumnProps {
  status: TaskStatus;
  tasks: AuditTask[];
  onDrop: (e: React.DragEvent, status: TaskStatus) => void;
  onDragOver: (e: React.DragEvent) => void;
  onTaskClick: (task: AuditTask) => void;
  onDragStart: (e: React.DragEvent, task: AuditTask) => void;
}

const TaskColumn: React.FC<TaskColumnProps> = ({
  status,
  tasks,
  onDrop,
  onDragOver,
  onTaskClick,
  onDragStart
}) => {
  const columnColors = {
    planned: { bg: 'bg-gray-50', border: 'border-gray-300', text: 'text-gray-700' },
    'in-progress': { bg: 'bg-blue-50', border: 'border-blue-300', text: 'text-blue-700' },
    review: { bg: 'bg-purple-50', border: 'border-purple-300', text: 'text-purple-700' },
    completed: { bg: 'bg-green-50', border: 'border-green-300', text: 'text-green-700' }
  };

  const colors = columnColors[status];

  return (
    <div
      className={`flex-1 min-w-[300px] rounded-lg border-2 ${colors.border} ${colors.bg} p-4`}
      onDrop={(e) => onDrop(e, status)}
      onDragOver={onDragOver}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <h3 className={`font-semibold text-sm ${colors.text}`}>
            {statusLabels[status]}
          </h3>
          <span className="bg-white px-2 py-0.5 rounded-full text-xs font-medium text-gray-600">
            {tasks.length}
          </span>
        </div>
        <button
          className="p-1 hover:bg-white rounded transition-colors"
          title="Add task"
        >
          <Plus className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      {/* Task Cards */}
      <div className="space-y-3 min-h-[400px]">
        {tasks.length === 0 ? (
          <div className="text-center text-gray-400 text-sm mt-8">
            No tasks
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDragStart={onDragStart}
              onTaskClick={onTaskClick}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskColumn;
