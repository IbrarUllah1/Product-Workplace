import React, { useState, useMemo } from 'react';
import {
  Clock,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronRight,
  Play,
  Pause,
  MoreVertical,
  Plus,
  Filter,
  Search,
  Mail,
  Bell,
  TrendingUp,
  Target,
  Timer
} from 'lucide-react';
import { PersonalTask, TaskCategory, TaskStatus } from '../../types/personalTask';

interface PersonalTaskDashboardProps {
  userId: string;
  onTaskUpdate?: (task: PersonalTask) => void;
  onTaskCreate?: () => void;
}

export const PersonalTaskDashboard: React.FC<PersonalTaskDashboardProps> = ({
  userId,
  onTaskUpdate,
  onTaskCreate
}) => {
  const [tasks, setTasks] = useState<PersonalTask[]>(getMockTasks());
  const [expandedCategories, setExpandedCategories] = useState<Set<TaskCategory>>(
    new Set(['urgent', 'today'])
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTimer, setActiveTimer] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  // Categorize tasks
  const categorizedTasks = useMemo(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const filtered = tasks.filter(task => {
      if (task.status === 'completed') return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          task.title.toLowerCase().includes(query) ||
          task.description?.toLowerCase().includes(query) ||
          task.projectName?.toLowerCase().includes(query) ||
          task.clientName?.toLowerCase().includes(query)
        );
      }
      return true;
    });

    const urgent = filtered.filter(
      task => task.isOverdue || task.dueDate <= tomorrow
    );

    const todayTasks = filtered.filter(
      task => !task.isOverdue && task.dueDate >= today && task.dueDate < tomorrow
    );

    const upcoming = filtered.filter(
      task => task.dueDate >= tomorrow
    );

    return {
      urgent: urgent.sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime()),
      today: todayTasks.sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime()),
      upcoming: upcoming.sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime())
    };
  }, [tasks, searchQuery]);

  const stats = useMemo(() => {
    const totalHoursEstimated = tasks
      .filter(t => t.status !== 'completed')
      .reduce((sum, t) => sum + (t.timeEstimate.estimated || 0), 0);

    const totalHoursActual = tasks
      .filter(t => t.status !== 'completed')
      .reduce((sum, t) => sum + (t.timeEstimate.actual || 0), 0);

    const completionRate = tasks.length > 0
      ? (tasks.filter(t => t.status === 'completed').length / tasks.length) * 100
      : 0;

    return {
      urgent: categorizedTasks.urgent.length,
      today: categorizedTasks.today.length,
      upcoming: categorizedTasks.upcoming.length,
      totalHoursEstimated,
      totalHoursActual,
      completionRate
    };
  }, [tasks, categorizedTasks]);

  const toggleCategory = (category: TaskCategory) => {
    setExpandedCategories(prev => {
      const next = new Set(prev);
      if (next.has(category)) {
        next.delete(category);
      } else {
        next.add(category);
      }
      return next;
    });
  };

  const updateTaskStatus = (taskId: string, status: TaskStatus) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId
          ? { ...task, status, updatedAt: new Date() }
          : task
      )
    );
  };

  const startTimer = (taskId: string) => {
    setActiveTimer(taskId);
    updateTaskStatus(taskId, 'in-progress');
  };

  const stopTimer = (taskId: string) => {
    setActiveTimer(null);
    // In real app, save the time logged
  };

  const getStatusIcon = (status: TaskStatus) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case 'in-progress':
        return <Play className="w-5 h-5 text-blue-600" />;
      case 'blocked':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Circle className="w-5 h-5 text-gray-400" />;
    }
  };

  const getPriorityColor = (isOverdue: boolean, dueDate: Date) => {
    if (isOverdue) return 'border-l-red-500 bg-red-50';
    const hoursUntilDue = (dueDate.getTime() - Date.now()) / (1000 * 60 * 60);
    if (hoursUntilDue < 24) return 'border-l-orange-500 bg-orange-50';
    if (hoursUntilDue < 72) return 'border-l-yellow-500 bg-yellow-50';
    return 'border-l-blue-500 bg-white';
  };

  const formatDueDate = (dueDate: Date, isOverdue: boolean) => {
    const now = new Date();
    const hours = Math.abs(dueDate.getTime() - now.getTime()) / (1000 * 60 * 60);

    if (isOverdue) {
      const days = Math.floor(hours / 24);
      return `Overdue: ${days} day${days !== 1 ? 's' : ''}`;
    }

    if (hours < 24) {
      return `Due: Today ${dueDate.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`;
    }

    const days = Math.ceil(hours / 24);
    if (days === 1) return 'Due: Tomorrow';
    if (days < 7) return `Due: ${days} days`;

    return `Due: ${dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
  };

  const TaskCard: React.FC<{ task: PersonalTask }> = ({ task }) => {
    const [showDetails, setShowDetails] = useState(false);
    const isTimerActive = activeTimer === task.id;

    return (
      <div
        className={`border-l-4 rounded-lg p-4 mb-3 transition-all hover:shadow-md ${getPriorityColor(
          task.isOverdue,
          task.dueDate
        )}`}
      >
        <div className="flex items-start gap-3">
          {/* Status Icon */}
          <button
            onClick={() => {
              const nextStatus: TaskStatus =
                task.status === 'todo' ? 'in-progress' :
                task.status === 'in-progress' ? 'review' :
                task.status === 'review' ? 'completed' : 'todo';
              updateTaskStatus(task.id, nextStatus);
            }}
            className="flex-shrink-0 mt-1"
          >
            {getStatusIcon(task.status)}
          </button>

          {/* Task Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">{task.title}</h3>
                {task.description && (
                  <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                )}
                
                <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                  {/* Due Date */}
                  <span className={`flex items-center gap-1 ${task.isOverdue ? 'text-red-600 font-medium' : ''}`}>
                    <Clock className="w-3 h-3" />
                    {formatDueDate(task.dueDate, task.isOverdue)}
                  </span>

                  {/* Project */}
                  {task.projectName && (
                    <span className="flex items-center gap-1">
                      <Target className="w-3 h-3" />
                      {task.projectName}
                    </span>
                  )}

                  {/* Client */}
                  {task.clientName && (
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded">
                      {task.clientName}
                    </span>
                  )}

                  {/* Time Estimate */}
                  <span className="flex items-center gap-1">
                    <Timer className="w-3 h-3" />
                    {task.timeEstimate.actual || 0}h / {task.timeEstimate.estimated}h
                  </span>
                </div>

                {/* Tags */}
                {task.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {task.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1">
                {/* Timer */}
                <button
                  onClick={() => isTimerActive ? stopTimer(task.id) : startTimer(task.id)}
                  className={`p-1.5 rounded hover:bg-gray-100 ${
                    isTimerActive ? 'text-blue-600 bg-blue-50' : 'text-gray-600'
                  }`}
                  title={isTimerActive ? 'Stop timer' : 'Start timer'}
                >
                  {isTimerActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>

                {/* More Options */}
                <button className="p-1.5 rounded hover:bg-gray-100 text-gray-600">
                  <MoreVertical className="w-4 h-4" />
                </button>

                {/* Expand/Collapse */}
                {(task.subtasks?.length || task.comments?.length) && (
                  <button
                    onClick={() => setShowDetails(!showDetails)}
                    className="p-1.5 rounded hover:bg-gray-100 text-gray-600"
                  >
                    {showDetails ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>
                )}
              </div>
            </div>

            {/* Expanded Details */}
            {showDetails && (
              <div className="mt-3 pt-3 border-t border-gray-200 space-y-2">
                {task.subtasks && task.subtasks.length > 0 && (
                  <div>
                    <h4 className="text-xs font-medium text-gray-700 mb-1">Subtasks:</h4>
                    <div className="space-y-1">
                      {task.subtasks.map(subtask => (
                        <div key={subtask.id} className="flex items-center gap-2 text-sm">
                          {getStatusIcon(subtask.status)}
                          <span className={subtask.status === 'completed' ? 'line-through text-gray-500' : ''}>
                            {subtask.title}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const CategorySection: React.FC<{
    category: TaskCategory;
    title: string;
    icon: React.ReactNode;
    color: string;
    tasks: PersonalTask[];
  }> = ({ category, title, icon, color, tasks }) => {
    const isExpanded = expandedCategories.has(category);

    return (
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <button
          onClick={() => toggleCategory(category)}
          className={`w-full px-4 py-3 flex items-center justify-between ${color} hover:opacity-90 transition-opacity`}
        >
          <div className="flex items-center gap-3">
            {icon}
            <h2 className="text-lg font-semibold text-gray-900">
              {title} ({tasks.length})
            </h2>
          </div>
          {isExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
        </button>

        {isExpanded && (
          <div className="p-4">
            {tasks.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p>No {title.toLowerCase()} tasks</p>
              </div>
            ) : (
              tasks.map(task => <TaskCard key={task.id} task={task} />)
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Tasks</h1>
            <p className="text-gray-600 mt-1">
              {stats.urgent + stats.today + stats.upcoming} active tasks
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {/* Send daily digest */}}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <Mail className="w-4 h-4" />
              Daily Digest
            </button>
            <button
              onClick={onTaskCreate}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Plus className="w-4 h-4" />
              New Task
            </button>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Urgent</p>
                <p className="text-2xl font-bold text-red-600">{stats.urgent}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Today</p>
                <p className="text-2xl font-bold text-orange-600">{stats.today}</p>
              </div>
              <Calendar className="w-8 h-8 text-orange-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Upcoming</p>
                <p className="text-2xl font-bold text-blue-600">{stats.upcoming}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Hours Today</p>
                <p className="text-2xl font-bold text-green-600">
                  {stats.totalHoursActual.toFixed(1)}h
                </p>
                <p className="text-xs text-gray-500">of {stats.totalHoursEstimated.toFixed(1)}h planned</p>
              </div>
              <Clock className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex items-center gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks, projects, or clients..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`px-4 py-2 border rounded-lg flex items-center gap-2 ${
              showFilters ? 'bg-blue-50 border-blue-300 text-blue-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      {/* Task Categories */}
      <div className="space-y-4">
        <CategorySection
          category="urgent"
          title="URGENT"
          icon={<AlertCircle className="w-5 h-5 text-red-600" />}
          color="bg-red-50"
          tasks={categorizedTasks.urgent}
        />

        <CategorySection
          category="today"
          title="TODAY"
          icon={<Calendar className="w-5 h-5 text-orange-600" />}
          color="bg-orange-50"
          tasks={categorizedTasks.today}
        />

        <CategorySection
          category="upcoming"
          title="UPCOMING"
          icon={<TrendingUp className="w-5 h-5 text-blue-600" />}
          color="bg-blue-50"
          tasks={categorizedTasks.upcoming}
        />
      </div>
    </div>
  );
};

// Mock data generator
function getMockTasks(): PersonalTask[] {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  return [
    {
      id: '1',
      title: 'Review bank reconciliations',
      description: 'Complete review of all bank accounts for Q4',
      status: 'todo',
      priority: 'urgent',
      category: 'urgent',
      dueDate: new Date(today.getTime() + 17 * 60 * 60 * 1000), // Today 5 PM
      createdAt: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
      assignedTo: 'current-user',
      projectName: 'ABC Corp Year-End Audit',
      clientName: 'ABC Corporation',
      timeEstimate: { estimated: 4, actual: 2.5 },
      tags: ['financial', 'review', 'q4'],
      isOverdue: false
    },
    {
      id: '2',
      title: 'Client meeting preparation',
      description: 'Prepare slides and agenda for client status meeting',
      status: 'in-progress',
      priority: 'urgent',
      category: 'urgent',
      dueDate: new Date(today.getTime() + 34 * 60 * 60 * 1000), // Tomorrow 10 AM
      createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
      assignedTo: 'current-user',
      projectName: 'XYZ Industries Audit',
      clientName: 'XYZ Industries',
      timeEstimate: { estimated: 2, actual: 1 },
      tags: ['meeting', 'client-facing'],
      isOverdue: false
    },
    {
      id: '3',
      title: 'Timesheet submission',
      description: 'Submit timesheets for the week',
      status: 'todo',
      priority: 'urgent',
      category: 'urgent',
      dueDate: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      createdAt: new Date(today.getTime() - 9 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
      assignedTo: 'current-user',
      timeEstimate: { estimated: 0.5, actual: 0 },
      tags: ['admin', 'recurring'],
      isOverdue: true,
      isRecurring: true,
      recurringPattern: 'weekly'
    },
    {
      id: '4',
      title: 'Test revenue recognition procedures',
      description: 'Execute test procedures for revenue recognition controls',
      status: 'todo',
      priority: 'high',
      category: 'today',
      dueDate: new Date(today.getTime() + 20 * 60 * 60 * 1000),
      createdAt: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
      assignedTo: 'current-user',
      projectName: 'ABC Corp Year-End Audit',
      clientName: 'ABC Corporation',
      timeEstimate: { estimated: 6, actual: 0 },
      tags: ['testing', 'revenue', 'controls'],
      isOverdue: false
    },
    {
      id: '5',
      title: 'Update workpaper index',
      description: 'Update the master workpaper index with new documents',
      status: 'review',
      priority: 'medium',
      category: 'today',
      dueDate: new Date(today.getTime() + 22 * 60 * 60 * 1000),
      createdAt: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
      assignedTo: 'current-user',
      projectName: 'DEF Company Audit',
      clientName: 'DEF Company',
      timeEstimate: { estimated: 1, actual: 0.5 },
      tags: ['documentation', 'admin'],
      isOverdue: false
    },
    {
      id: '6',
      title: 'Follow up on client query',
      description: 'Client asked about valuation methodology',
      status: 'todo',
      priority: 'high',
      category: 'today',
      dueDate: new Date(today.getTime() + 18 * 60 * 60 * 1000),
      createdAt: new Date(),
      updatedAt: new Date(),
      assignedTo: 'current-user',
      projectName: 'XYZ Industries Audit',
      clientName: 'XYZ Industries',
      timeEstimate: { estimated: 1, actual: 0 },
      tags: ['client-query', 'valuation'],
      isOverdue: false
    },
    {
      id: '7',
      title: 'Inventory testing',
      description: 'Complete inventory observation and testing procedures',
      status: 'todo',
      priority: 'high',
      category: 'upcoming',
      dueDate: new Date(today.getTime() + 6 * 24 * 60 * 60 * 1000), // Dec 28
      createdAt: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
      assignedTo: 'current-user',
      projectName: 'ABC Corp Year-End Audit',
      clientName: 'ABC Corporation',
      timeEstimate: { estimated: 8, actual: 0 },
      tags: ['inventory', 'testing', 'field-work'],
      isOverdue: false
    },
    {
      id: '8',
      title: 'Draft findings report',
      description: 'Prepare initial draft of audit findings and recommendations',
      status: 'todo',
      priority: 'high',
      category: 'upcoming',
      dueDate: new Date(today.getTime() + 8 * 24 * 60 * 60 * 1000), // Dec 30
      createdAt: new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
      assignedTo: 'current-user',
      projectName: 'DEF Company Audit',
      clientName: 'DEF Company',
      timeEstimate: { estimated: 12, actual: 0 },
      tags: ['reporting', 'findings', 'writing'],
      isOverdue: false
    },
    {
      id: '9',
      title: 'Peer review preparation',
      description: 'Organize workpapers and documentation for peer review',
      status: 'todo',
      priority: 'medium',
      category: 'upcoming',
      dueDate: new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000), // Jan 5
      createdAt: new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000),
      updatedAt: new Date(),
      assignedTo: 'current-user',
      projectName: 'ABC Corp Year-End Audit',
      clientName: 'ABC Corporation',
      timeEstimate: { estimated: 4, actual: 0 },
      tags: ['peer-review', 'quality-control'],
      isOverdue: false
    }
  ];
}
