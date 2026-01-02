import React, { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import TopBar from '../components/layout/TopBar';
import TaskColumn from '../components/tasks/TaskColumn';
import { Filter, Search, LayoutGrid, List } from 'lucide-react';
import type { AuditTask, TaskStatus, AuditArea } from '../data/taskBoardMockData';
import { mockAuditTasks, auditAreaLabels } from '../data/taskBoardMockData';

const TaskBoard: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [tasks, setTasks] = useState<AuditTask[]>(mockAuditTasks);
  const [selectedArea, setSelectedArea] = useState<AuditArea | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [draggedTask, setDraggedTask] = useState<AuditTask | null>(null);
  const [selectedTask, setSelectedTask] = useState<AuditTask | null>(null);

  const statusColumns: TaskStatus[] = ['planned', 'in-progress', 'review', 'completed'];

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    const matchesArea = selectedArea === 'all' || task.auditArea === selectedArea;
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesArea && matchesSearch;
  });

  // Group tasks by status
  const tasksByStatus = statusColumns.reduce((acc, status) => {
    acc[status] = filteredTasks.filter(task => task.status === status);
    return acc;
  }, {} as Record<TaskStatus, AuditTask[]>);

  // Drag and drop handlers
  const handleDragStart = (e: React.DragEvent, task: AuditTask) => {
    setDraggedTask(task);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, newStatus: TaskStatus) => {
    e.preventDefault();
    
    if (!draggedTask) return;

    // Update task status
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === draggedTask.id
          ? { ...task, status: newStatus, completedDate: newStatus === 'completed' ? new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : undefined }
          : task
      )
    );

    setDraggedTask(null);
  };

  const handleTaskClick = (task: AuditTask) => {
    setSelectedTask(task);
  };

  // Statistics
  const stats = {
    total: filteredTasks.length,
    planned: tasksByStatus['planned'].length,
    inProgress: tasksByStatus['in-progress'].length,
    review: tasksByStatus['review'].length,
    completed: tasksByStatus['completed'].length,
    completionRate: Math.round((tasksByStatus['completed'].length / filteredTasks.length) * 100) || 0
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <TopBar title="Task Board" sidebarCollapsed={sidebarCollapsed} />

      <main className={`transition-all duration-300 pt-16 ${sidebarCollapsed ? 'ml-20' : 'ml-72'}`}>
        <div className="p-6 lg:p-8">
          {/* Header with Stats */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-6 gap-4 flex-1">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                  <p className="text-xs text-gray-500">Total Tasks</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-600">{stats.planned}</p>
                  <p className="text-xs text-gray-500">Planned</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
                  <p className="text-xs text-gray-500">In Progress</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-purple-600">{stats.review}</p>
                  <p className="text-xs text-gray-500">Review</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
                  <p className="text-xs text-gray-500">Completed</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">{stats.completionRate}%</p>
                  <p className="text-xs text-gray-500">Complete</p>
                </div>
              </div>
            </div>
          </div>

          {/* Filters and Search */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg 
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Area Filter */}
              <select
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value as AuditArea | 'all')}
                className="px-4 py-2 border border-gray-300 rounded-lg 
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Areas</option>
                {Object.entries(auditAreaLabels).map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>

              {/* View Toggle */}
              <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
                <button className="p-2 bg-white rounded shadow-sm">
                  <LayoutGrid className="w-4 h-4 text-gray-700" />
                </button>
                <button className="p-2 hover:bg-white rounded transition-colors">
                  <List className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            </div>
          </div>

          {/* Kanban Board */}
          <div className="flex gap-4 overflow-x-auto pb-4">
            {statusColumns.map((status) => (
              <TaskColumn
                key={status}
                status={status}
                tasks={tasksByStatus[status]}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onTaskClick={handleTaskClick}
                onDragStart={handleDragStart}
              />
            ))}
          </div>
        </div>
      </main>

      {/* Task Detail Modal (Simple version) */}
      {selectedTask && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedTask(null)}
        >
          <div
            className="bg-white rounded-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{selectedTask.title}</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-700">Description</p>
                <p className="text-gray-600">{selectedTask.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-700">Assignee</p>
                  <p className="text-gray-600">{selectedTask.assignee.name}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Due Date</p>
                  <p className="text-gray-600">{selectedTask.dueDate}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Audit Area</p>
                  <p className="text-gray-600">{auditAreaLabels[selectedTask.auditArea]}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Risk Rating</p>
                  <p className="text-gray-600">{selectedTask.riskRating.toUpperCase()}</p>
                </div>
              </div>
              {selectedTask.attachedDocuments.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Attached Documents</p>
                  {selectedTask.attachedDocuments.map((doc, idx) => (
                    <div key={idx} className="text-blue-600 hover:underline cursor-pointer">
                      {doc}
                    </div>
                  ))}
                </div>
              )}
              {selectedTask.comments.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Comments</p>
                  <div className="space-y-2">
                    {selectedTask.comments.map((comment) => (
                      <div key={comment.id} className="bg-gray-50 rounded-lg p-3">
                        <div className="flex justify-between items-start mb-1">
                          <span className="font-medium text-sm text-gray-900">{comment.userName}</span>
                          <span className="text-xs text-gray-500">{comment.timestamp}</span>
                        </div>
                        <p className="text-sm text-gray-700">{comment.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <button
              onClick={() => setSelectedTask(null)}
              className="mt-6 w-full py-2 bg-gray-200 hover:bg-gray-300 rounded-lg font-medium transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskBoard;
