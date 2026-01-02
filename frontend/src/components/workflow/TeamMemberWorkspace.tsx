import React, { useState } from 'react';
import {
  Play, Pause, CheckCircle, Clock, FileText, Upload, MessageSquare,
  AlertCircle, TrendingUp, Target, BarChart3, Calendar, User
} from 'lucide-react';
import {
  TaskAssignment,
  WorkSession,
  Workpaper,
  TaskNote
} from '../../types/taskWorkflow';

interface TeamMemberWorkspaceProps {
  userId: string;
}

export const TeamMemberWorkspace: React.FC<TeamMemberWorkspaceProps> = ({ userId }) => {
  const [activeTasks, setActiveTasks] = useState<TaskAssignment[]>([
    {
      id: 'task-1',
      taskName: 'Revenue Recognition Testing',
      description: 'Perform substantive tests on Q4 2025 revenue transactions',
      auditArea: 'Revenue Recognition',
      assignedTo: {
        id: userId,
        name: 'Sarah Johnson',
        email: 'sarah@audit.com',
        role: 'auditor',
        availability: { status: 'busy', currentTasks: 3, hoursThisWeek: 28, utilization: 70 },
        skills: ['Revenue', 'Financial Statements'],
        currentWorkload: 28,
        maxCapacity: 40
      },
      assignedBy: {
        id: 'mgr-1',
        name: 'John Parker',
        email: 'john@audit.com',
        role: 'manager',
        availability: { status: 'available', currentTasks: 0, hoursThisWeek: 35, utilization: 88 },
        skills: [],
        currentWorkload: 35,
        maxCapacity: 40
      },
      priority: 'high',
      dueDate: new Date('2025-12-30'),
      bufferDays: 2,
      estimatedHours: 16,
      status: 'in-progress',
      referenceDocuments: [
        { id: 'doc-1', name: 'Revenue Policy.pdf', type: 'pdf', url: '#', description: 'Client revenue recognition policy' },
        { id: 'doc-2', name: 'Sales Register Q4.xlsx', type: 'excel', url: '#' }
      ],
      specialInstructions: 'Focus on transactions over $100k. Sample size: 25 items.',
      dependencies: [],
      tags: ['revenue', 'substantive', 'q4-2025'],
      createdAt: new Date('2025-12-15'),
      assignedAt: new Date('2025-12-15'),
      startedAt: new Date('2025-12-20')
    }
  ]);

  const [selectedTask, setSelectedTask] = useState<TaskAssignment | null>(activeTasks[0]);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [currentSession, setCurrentSession] = useState<WorkSession | null>(null);
  const [timeSpent, setTimeSpent] = useState(0);
  const [workpapers, setWorkpapers] = useState<Workpaper[]>([]);
  const [notes, setNotes] = useState<TaskNote[]>([]);
  const [newNote, setNewNote] = useState('');

  const startTimer = () => {
    if (!selectedTask) return;
    
    const session: WorkSession = {
      id: `session-${Date.now()}`,
      taskId: selectedTask.id,
      startTime: new Date(),
      duration: 0,
      activities: [],
      breaks: []
    };
    
    setCurrentSession(session);
    setIsTimerActive(true);
    
    // Simulate time tracking
    const interval = setInterval(() => {
      setTimeSpent(prev => prev + 1);
    }, 1000);
    
    return () => clearInterval(interval);
  };

  const stopTimer = () => {
    if (currentSession) {
      const updatedSession = {
        ...currentSession,
        endTime: new Date(),
        duration: timeSpent
      };
      setCurrentSession(updatedSession);
    }
    setIsTimerActive(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !selectedTask) return;

    const newWorkpapers: Workpaper[] = Array.from(files).map((file, idx) => ({
      id: `wp-${Date.now()}-${idx}`,
      name: file.name,
      type: file.name.endsWith('.xlsx') ? 'excel' : file.name.endsWith('.docx') ? 'word' : file.name.endsWith('.pdf') ? 'pdf' : 'image',
      fileUrl: URL.createObjectURL(file),
      size: file.size,
      version: 1,
      description: '',
      completionPercentage: 0,
      qualityScore: 0
    }));

    setWorkpapers([...workpapers, ...newWorkpapers]);
  };

  const submitForReview = () => {
    if (!selectedTask) return;

    const updatedTasks = activeTasks.map(task => 
      task.id === selectedTask.id 
        ? { ...task, status: 'submitted' as const }
        : task
    );
    setActiveTasks(updatedTasks);
    setSelectedTask({ ...selectedTask, status: 'submitted' });
  };

  const addNote = () => {
    if (!newNote.trim() || !selectedTask) return;

    const note: TaskNote = {
      id: `note-${Date.now()}`,
      taskId: selectedTask.id,
      author: selectedTask.assignedTo,
      content: newNote,
      type: 'general',
      createdAt: new Date()
    };

    setNotes([...notes, note]);
    setNewNote('');
  };

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressPercentage = (): number => {
    if (!selectedTask) return 0;
    // Calculate based on workpapers and time spent
    const workpapersProgress = Math.min((workpapers.length / 3) * 50, 50);
    const timeProgress = Math.min((timeSpent / (selectedTask.estimatedHours * 3600)) * 50, 50);
    return Math.round(workpapersProgress + timeProgress);
  };

  return (
    <div className="h-full flex bg-gray-50">
      {/* Task Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="font-bold text-gray-900">My Tasks</h2>
          <p className="text-sm text-gray-600 mt-1">{activeTasks.length} active</p>
        </div>

        <div className="flex-1 overflow-auto">
          {activeTasks.map(task => (
            <div
              key={task.id}
              onClick={() => setSelectedTask(task)}
              className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 ${
                selectedTask?.id === task.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-gray-900 text-sm">{task.taskName}</h3>
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                  task.priority === 'urgent' ? 'bg-red-100 text-red-700' :
                  task.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {task.priority.toUpperCase()}
                </span>
              </div>
              <p className="text-xs text-gray-600 mb-2">{task.auditArea}</p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>Due: {task.dueDate.toLocaleDateString()}</span>
                <span className={`px-2 py-0.5 rounded font-medium ${
                  task.status === 'submitted' ? 'bg-purple-100 text-purple-700' :
                  task.status === 'in-progress' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {task.status.replace('-', ' ').toUpperCase()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col">
        {selectedTask ? (
          <>
            {/* Header */}
            <div className="bg-white border-b border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-2xl font-bold text-gray-900">{selectedTask.taskName}</h1>
                  <p className="text-gray-600 mt-1">{selectedTask.description}</p>
                </div>
                <div className="flex gap-2">
                  {isTimerActive ? (
                    <button
                      onClick={stopTimer}
                      className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                    >
                      <Pause className="w-4 h-4" />
                      Pause
                    </button>
                  ) : (
                    <button
                      onClick={startTimer}
                      className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      <Play className="w-4 h-4" />
                      Start Work
                    </button>
                  )}
                  <button
                    onClick={submitForReview}
                    disabled={selectedTask.status === 'submitted'}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Submit for Review
                  </button>
                </div>
              </div>

              {/* Task Info Cards */}
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-900">Time Spent</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-600">{formatTime(timeSpent)}</p>
                  <p className="text-xs text-blue-700 mt-1">Est: {selectedTask.estimatedHours}h</p>
                </div>

                <div className="bg-green-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium text-green-900">Progress</span>
                  </div>
                  <p className="text-2xl font-bold text-green-600">{getProgressPercentage()}%</p>
                  <div className="w-full bg-green-200 rounded-full h-1 mt-2">
                    <div className="bg-green-600 h-1 rounded-full" style={{ width: `${getProgressPercentage()}%` }} />
                  </div>
                </div>

                <div className="bg-purple-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <FileText className="w-4 h-4 text-purple-600" />
                    <span className="text-sm font-medium text-purple-900">Workpapers</span>
                  </div>
                  <p className="text-2xl font-bold text-purple-600">{workpapers.length}</p>
                  <p className="text-xs text-purple-700 mt-1">Documents uploaded</p>
                </div>

                <div className="bg-yellow-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="w-4 h-4 text-yellow-600" />
                    <span className="text-sm font-medium text-yellow-900">Due Date</span>
                  </div>
                  <p className="text-lg font-bold text-yellow-600">{selectedTask.dueDate.toLocaleDateString()}</p>
                  <p className="text-xs text-yellow-700 mt-1">
                    {Math.ceil((selectedTask.dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))} days left
                  </p>
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-auto p-6">
              <div className="grid grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Reference Documents */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <h3 className="font-bold text-gray-900 mb-3">Reference Documents</h3>
                    <div className="space-y-2">
                      {selectedTask.referenceDocuments.map(doc => (
                        <div key={doc.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded">
                          <FileText className="w-5 h-5 text-blue-600" />
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                            {doc.description && (
                              <p className="text-xs text-gray-600">{doc.description}</p>
                            )}
                          </div>
                          <button className="text-sm text-blue-600 hover:text-blue-700">View</button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Special Instructions */}
                  {selectedTask.specialInstructions && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-medium text-yellow-900 mb-1">Special Instructions</h4>
                          <p className="text-sm text-yellow-800">{selectedTask.specialInstructions}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Workpapers Upload */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-gray-900">My Workpapers</h3>
                      <label className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded text-sm cursor-pointer hover:bg-blue-700">
                        <Upload className="w-4 h-4" />
                        Upload
                        <input
                          type="file"
                          multiple
                          onChange={handleFileUpload}
                          className="hidden"
                          accept=".xlsx,.pdf,.docx,.jpg,.png"
                        />
                      </label>
                    </div>
                    <div className="space-y-2">
                      {workpapers.map(wp => (
                        <div key={wp.id} className="flex items-center gap-3 p-2 border border-gray-200 rounded">
                          <FileText className="w-5 h-5 text-gray-600" />
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">{wp.name}</p>
                            <p className="text-xs text-gray-600">
                              {(wp.size / 1024).toFixed(1)} KB • v{wp.version}
                            </p>
                          </div>
                          <button className="text-xs text-red-600 hover:text-red-700">Remove</button>
                        </div>
                      ))}
                      {workpapers.length === 0 && (
                        <p className="text-sm text-gray-500 text-center py-4">No workpapers uploaded yet</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Notes & Comments */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <h3 className="font-bold text-gray-900 mb-3">Notes & Comments</h3>
                    <div className="space-y-3 mb-3 max-h-64 overflow-auto">
                      {notes.map(note => (
                        <div key={note.id} className="p-3 bg-gray-50 rounded">
                          <div className="flex items-start justify-between mb-1">
                            <span className="text-sm font-medium text-gray-900">{note.author.name}</span>
                            <span className="text-xs text-gray-500">{note.createdAt.toLocaleTimeString()}</span>
                          </div>
                          <p className="text-sm text-gray-700">{note.content}</p>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newNote}
                        onChange={(e) => setNewNote(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addNote()}
                        placeholder="Add a note..."
                        className="flex-1 px-3 py-2 border border-gray-300 rounded text-sm"
                      />
                      <button
                        onClick={addNote}
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                      >
                        <MessageSquare className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Quick Tools */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                    <h3 className="font-bold text-gray-900 mb-3">Quick Tools</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <button className="flex items-center gap-2 p-3 border border-gray-300 rounded hover:bg-gray-50">
                        <BarChart3 className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium">Sampling</span>
                      </button>
                      <button className="flex items-center gap-2 p-3 border border-gray-300 rounded hover:bg-gray-50">
                        <Target className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium">Testing</span>
                      </button>
                      <button className="flex items-center gap-2 p-3 border border-gray-300 rounded hover:bg-gray-50">
                        <FileText className="w-4 h-4 text-purple-600" />
                        <span className="text-sm font-medium">Excel</span>
                      </button>
                      <button className="flex items-center gap-2 p-3 border border-gray-300 rounded hover:bg-gray-50">
                        <TrendingUp className="w-4 h-4 text-orange-600" />
                        <span className="text-sm font-medium">Analysis</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No task selected</p>
              <p className="text-gray-400 text-sm mt-1">Select a task from the sidebar to start working</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamMemberWorkspace;
