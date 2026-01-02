import React, { useState } from 'react';
import {
  Users,
  Clock,
  AlertTriangle,
  TrendingUp,
  CheckCircle2,
  Circle,
  MoreVertical,
  User,
  Calendar,
  Flag,
  MessageSquare,
  Paperclip
} from 'lucide-react';

export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'completed';

export interface TeamMember {
  id: string;
  name: string;
  avatar?: string;
  initials: string;
  color: string;
  currentLoad: number; // 0-100 percentage
}

export interface TeamTask {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignee: TeamMember;
  dueDate: Date;
  estimatedHours: number;
  actualHours: number;
  progress: number; // 0-100
  tags: string[];
  attachments: number;
  comments: number;
  blockedBy?: string[];
  dependencies?: string[];
}

export interface TeamTaskBoardProps {
  projectName: string;
  clientName: string;
  tasks: TeamTask[];
  teamMembers: TeamMember[];
  onTaskMove: (taskId: string, newStatus: TaskStatus) => void;
  onTaskClick: (task: TeamTask) => void;
}

export const TeamTaskBoard: React.FC<TeamTaskBoardProps> = ({
  projectName,
  clientName,
  tasks,
  teamMembers,
  onTaskMove,
  onTaskClick
}) => {
  const [draggedTask, setDraggedTask] = useState<string | null>(null);
  const [showWorkloadView, setShowWorkloadView] = useState(false);

  const columns: Array<{ status: TaskStatus; title: string; color: string }> = [
    { status: 'todo', title: 'TO DO', color: 'bg-gray-100 border-gray-300' },
    { status: 'in-progress', title: 'IN PROGRESS', color: 'bg-blue-50 border-blue-300' },
    { status: 'review', title: 'UNDER REVIEW', color: 'bg-purple-50 border-purple-300' },
    { status: 'completed', title: 'COMPLETED', color: 'bg-green-50 border-green-300' }
  ];

  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter(task => task.status === status);
  };

  const getColumnStats = (status: TaskStatus) => {
    const columnTasks = getTasksByStatus(status);
    const totalHours = columnTasks.reduce((sum, task) => sum + task.estimatedHours, 0);
    const avgProgress = columnTasks.length > 0
      ? columnTasks.reduce((sum, task) => sum + task.progress, 0) / columnTasks.length
      : 0;
    
    return { count: columnTasks.length, totalHours, avgProgress };
  };

  const getBottlenecks = () => {
    // Tasks that are blocking other tasks and overdue
    return tasks.filter(task => 
      task.status !== 'completed' &&
      task.dueDate < new Date() &&
      task.dependencies && task.dependencies.length > 0
    );
  };

  const handleDragStart = (taskId: string) => {
    setDraggedTask(taskId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (status: TaskStatus) => {
    if (draggedTask) {
      onTaskMove(draggedTask, status);
      setDraggedTask(null);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-700 border-red-300';
      case 'high': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      default: return 'bg-blue-100 text-blue-700 border-blue-300';
    }
  };

  const TaskCard: React.FC<{ task: TeamTask }> = ({ task }) => {
    const isBottleneck = getBottlenecks().some(t => t.id === task.id);
    const isOverdue = task.dueDate < new Date() && task.status !== 'completed';

    return (
      <div
        draggable
        onDragStart={() => handleDragStart(task.id)}
        onClick={() => onTaskClick(task)}
        className={`bg-white rounded-lg border-2 p-3 mb-3 cursor-pointer hover:shadow-lg transition-all ${
          isBottleneck ? 'border-red-500 ring-2 ring-red-200' : 'border-gray-200'
        } ${draggedTask === task.id ? 'opacity-50' : ''}`}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h4 className="font-medium text-gray-900 text-sm mb-1">{task.title}</h4>
            {isBottleneck && (
              <div className="flex items-center gap-1 text-xs text-red-600 mb-1">
                <AlertTriangle className="w-3 h-3" />
                <span>Bottleneck!</span>
              </div>
            )}
          </div>
          <button className="text-gray-400 hover:text-gray-600">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>

        {/* Priority Badge */}
        <div className="flex items-center gap-2 mb-2">
          <span className={`px-2 py-0.5 text-xs font-medium rounded border ${getPriorityColor(task.priority)}`}>
            {task.priority}
          </span>
          {isOverdue && (
            <span className="px-2 py-0.5 text-xs font-medium rounded bg-red-100 text-red-700">
              Overdue
            </span>
          )}
        </div>

        {/* Progress Bar */}
        {task.status !== 'completed' && (
          <div className="mb-2">
            <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
              <span>Progress</span>
              <span>{task.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <div
                className={`h-1.5 rounded-full ${
                  task.progress < 30 ? 'bg-red-500' :
                  task.progress < 70 ? 'bg-yellow-500' :
                  'bg-green-500'
                }`}
                style={{ width: `${task.progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Meta Info */}
        <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{task.actualHours}h / {task.estimatedHours}h</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>{task.dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
          </div>
        </div>

        {/* Tags */}
        {task.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {task.tags.slice(0, 2).map((tag, idx) => (
              <span key={idx} className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded">
                {tag}
              </span>
            ))}
            {task.tags.length > 2 && (
              <span className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded">
                +{task.tags.length - 2}
              </span>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          {/* Assignee Avatar */}
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium text-white ${task.assignee.color}`}
            title={task.assignee.name}
          >
            {task.assignee.initials}
          </div>

          {/* Attachments & Comments */}
          <div className="flex items-center gap-3 text-gray-500">
            {task.attachments > 0 && (
              <div className="flex items-center gap-1">
                <Paperclip className="w-3 h-3" />
                <span className="text-xs">{task.attachments}</span>
              </div>
            )}
            {task.comments > 0 && (
              <div className="flex items-center gap-1">
                <MessageSquare className="w-3 h-3" />
                <span className="text-xs">{task.comments}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const WorkloadView: React.FC = () => {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Team Workload Balance</h3>
        <div className="space-y-4">
          {teamMembers.map(member => {
            const memberTasks = tasks.filter(
              t => t.assignee.id === member.id && t.status !== 'completed'
            );
            const totalHours = memberTasks.reduce((sum, t) => sum + t.estimatedHours, 0);
            const isOverloaded = member.currentLoad > 100;

            return (
              <div key={member.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium text-white ${member.color}`}>
                      {member.initials}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{member.name}</p>
                      <p className="text-xs text-gray-500">{memberTasks.length} active tasks • {totalHours}h</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-semibold ${isOverloaded ? 'text-red-600' : 'text-gray-900'}`}>
                      {member.currentLoad}%
                    </p>
                    <p className="text-xs text-gray-500">capacity</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      member.currentLoad > 100 ? 'bg-red-500' :
                      member.currentLoad > 80 ? 'bg-yellow-500' :
                      'bg-green-500'
                    }`}
                    style={{ width: `${Math.min(member.currentLoad, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const bottlenecks = getBottlenecks();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              AUDIT TEAM - {clientName}
            </h1>
            <p className="text-gray-600">{projectName}</p>
          </div>
          <button
            onClick={() => setShowWorkloadView(!showWorkloadView)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
              showWorkloadView
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
          >
            <Users className="w-4 h-4" />
            Team Workload
          </button>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-4 gap-4 mb-4">
          {columns.map(col => {
            const stats = getColumnStats(col.status);
            return (
              <div key={col.status} className="bg-white rounded-lg border border-gray-200 p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-600">{col.title}</span>
                  <span className="text-lg font-bold text-gray-900">{stats.count}</span>
                </div>
                <div className="text-xs text-gray-500">
                  {stats.totalHours}h • {Math.round(stats.avgProgress)}% avg
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottleneck Alert */}
        {bottlenecks.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900 mb-1">
                {bottlenecks.length} Bottleneck{bottlenecks.length !== 1 ? 's' : ''} Detected
              </h3>
              <p className="text-sm text-red-700">
                These overdue tasks are blocking other work. Please prioritize!
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Workload View Toggle */}
      {showWorkloadView && (
        <div className="mb-6">
          <WorkloadView />
        </div>
      )}

      {/* Kanban Board */}
      <div className="grid grid-cols-4 gap-4">
        {columns.map(column => {
          const columnTasks = getTasksByStatus(column.status);
          return (
            <div
              key={column.status}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(column.status)}
              className="flex flex-col"
            >
              {/* Column Header */}
              <div className={`${column.color} border-2 rounded-t-lg p-3`}>
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-gray-900 text-sm">
                    {column.title}
                  </h2>
                  <span className="bg-white px-2 py-1 rounded text-xs font-medium text-gray-700">
                    {columnTasks.length}
                  </span>
                </div>
              </div>

              {/* Column Content */}
              <div className="bg-gray-100 border-2 border-t-0 border-gray-300 rounded-b-lg p-3 flex-1 min-h-[500px] overflow-y-auto">
                {columnTasks.map(task => (
                  <TaskCard key={task.id} task={task} />
                ))}
                {columnTasks.length === 0 && (
                  <div className="flex items-center justify-center h-32 text-gray-400 text-sm">
                    No tasks
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Mock data generator
export const getMockTeamTasks = (): { tasks: TeamTask[]; teamMembers: TeamMember[] } => {
  const teamMembers: TeamMember[] = [
    { id: '1', name: 'Sarah Johnson', initials: 'SJ', color: 'bg-blue-600', currentLoad: 85 },
    { id: '2', name: 'Mike Chen', initials: 'MC', color: 'bg-purple-600', currentLoad: 120 },
    { id: '3', name: 'Emily Davis', initials: 'ED', color: 'bg-green-600', currentLoad: 65 },
    { id: '4', name: 'James Wilson', initials: 'JW', color: 'bg-orange-600', currentLoad: 90 }
  ];

  const today = new Date();

  const tasks: TeamTask[] = [
    {
      id: '1',
      title: 'Cash testing procedures',
      description: 'Test cash balances and reconciliations',
      status: 'todo',
      priority: 'high',
      assignee: teamMembers[0],
      dueDate: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000),
      estimatedHours: 8,
      actualHours: 0,
      progress: 0,
      tags: ['cash', 'testing'],
      attachments: 2,
      comments: 1
    },
    {
      id: '2',
      title: 'Accounts payable testing',
      status: 'todo',
      priority: 'medium',
      assignee: teamMembers[1],
      dueDate: new Date(today.getTime() + 5 * 24 * 60 * 60 * 1000),
      estimatedHours: 12,
      actualHours: 0,
      progress: 0,
      tags: ['payables', 'liabilities'],
      attachments: 0,
      comments: 0
    },
    {
      id: '3',
      title: 'Tax provision review',
      status: 'todo',
      priority: 'high',
      assignee: teamMembers[2],
      dueDate: new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000),
      estimatedHours: 6,
      actualHours: 0,
      progress: 0,
      tags: ['tax', 'review'],
      attachments: 1,
      comments: 2
    },
    {
      id: '4',
      title: 'Lease accounting analysis',
      status: 'todo',
      priority: 'medium',
      assignee: teamMembers[3],
      dueDate: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000),
      estimatedHours: 10,
      actualHours: 0,
      progress: 0,
      tags: ['leases', 'ASC 842'],
      attachments: 3,
      comments: 0
    },
    {
      id: '5',
      title: 'AR aging analysis',
      status: 'in-progress',
      priority: 'high',
      assignee: teamMembers[0],
      dueDate: new Date(today.getTime() + 1 * 24 * 60 * 60 * 1000),
      estimatedHours: 6,
      actualHours: 4,
      progress: 65,
      tags: ['receivables', 'aging'],
      attachments: 1,
      comments: 3
    },
    {
      id: '6',
      title: 'Revenue recognition testing',
      status: 'in-progress',
      priority: 'critical',
      assignee: teamMembers[1],
      dueDate: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000), // Overdue!
      estimatedHours: 16,
      actualHours: 12,
      progress: 75,
      tags: ['revenue', 'ASC 606'],
      attachments: 5,
      comments: 8,
      dependencies: ['7', '8']
    },
    {
      id: '7',
      title: 'Expense allocation review',
      status: 'in-progress',
      priority: 'medium',
      assignee: teamMembers[2],
      dueDate: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000),
      estimatedHours: 8,
      actualHours: 3,
      progress: 40,
      tags: ['expenses', 'allocation'],
      attachments: 2,
      comments: 1
    },
    {
      id: '8',
      title: 'Inventory testing',
      status: 'review',
      priority: 'high',
      assignee: teamMembers[3],
      dueDate: new Date(today.getTime() + 1 * 24 * 60 * 60 * 1000),
      estimatedHours: 12,
      actualHours: 11,
      progress: 95,
      tags: ['inventory', 'observation'],
      attachments: 4,
      comments: 5
    },
    {
      id: '9',
      title: 'PPE valuation',
      status: 'review',
      priority: 'medium',
      assignee: teamMembers[0],
      dueDate: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000),
      estimatedHours: 8,
      actualHours: 8,
      progress: 90,
      tags: ['PPE', 'valuation'],
      attachments: 3,
      comments: 2
    },
    {
      id: '10',
      title: 'Bank reconciliations',
      status: 'completed',
      priority: 'high',
      assignee: teamMembers[1],
      dueDate: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000),
      estimatedHours: 6,
      actualHours: 5,
      progress: 100,
      tags: ['cash', 'reconciliation'],
      attachments: 2,
      comments: 1
    },
    {
      id: '11',
      title: 'Fixed assets verification',
      status: 'completed',
      priority: 'medium',
      assignee: teamMembers[2],
      dueDate: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000),
      estimatedHours: 10,
      actualHours: 9,
      progress: 100,
      tags: ['fixed-assets', 'verification'],
      attachments: 1,
      comments: 0
    },
    {
      id: '12',
      title: 'Debt covenant analysis',
      status: 'completed',
      priority: 'high',
      assignee: teamMembers[3],
      dueDate: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000),
      estimatedHours: 4,
      actualHours: 4,
      progress: 100,
      tags: ['debt', 'covenants'],
      attachments: 2,
      comments: 3
    }
  ];

  return { tasks, teamMembers };
};
