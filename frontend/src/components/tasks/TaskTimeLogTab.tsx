import React, { useState, useEffect } from 'react';
import { Play, Pause, Clock, Plus, Trash2, DollarSign, Calendar } from 'lucide-react';
import { Task, TimeEntry, TimerState } from '../../types/task';

interface TaskTimeLogTabProps {
  task: Task;
  onUpdate: (task: Task) => void;
}

const TaskTimeLogTab: React.FC<TaskTimeLogTabProps> = ({ task, onUpdate }) => {
  const [timerState, setTimerState] = useState<TimerState>({
    taskId: null,
    startTime: null,
    elapsedSeconds: 0,
    isRunning: false,
  });
  const [showManualEntry, setShowManualEntry] = useState(false);
  const [manualEntry, setManualEntry] = useState({
    date: new Date().toISOString().split('T')[0],
    hours: '',
    minutes: '',
    description: '',
    billable: true,
    rate: 150,
  });

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timerState.isRunning) {
      interval = setInterval(() => {
        setTimerState(prev => ({
          ...prev,
          elapsedSeconds: prev.elapsedSeconds + 1,
        }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerState.isRunning]);

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDuration = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours === 0) return `${mins}m`;
    if (mins === 0) return `${hours}h`;
    return `${hours}h ${mins}m`;
  };

  const handleStartTimer = () => {
    setTimerState({
      taskId: task.id,
      startTime: new Date().toISOString(),
      elapsedSeconds: 0,
      isRunning: true,
    });
  };

  const handleStopTimer = () => {
    const duration = Math.floor(timerState.elapsedSeconds / 60); // Convert to minutes
    const newEntry: TimeEntry = {
      id: Math.random().toString(36).substr(2, 9),
      taskId: task.id,
      user: task.assignee || task.createdBy,
      startTime: timerState.startTime!,
      endTime: new Date().toISOString(),
      duration,
      description: 'Time tracked automatically',
      billable: true,
      rate: 150,
      createdAt: new Date().toISOString(),
      isRunning: false,
    };

    const updatedTask = {
      ...task,
      timeEntries: [...task.timeEntries, newEntry],
      totalTimeLogged: (task.totalTimeLogged || 0) + duration,
    };
    onUpdate(updatedTask);

    setTimerState({
      taskId: null,
      startTime: null,
      elapsedSeconds: 0,
      isRunning: false,
    });
  };

  const handleManualEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const hours = parseInt(manualEntry.hours) || 0;
    const minutes = parseInt(manualEntry.minutes) || 0;
    const totalMinutes = hours * 60 + minutes;

    if (totalMinutes === 0) {
      alert('Please enter a valid duration');
      return;
    }

    const newEntry: TimeEntry = {
      id: Math.random().toString(36).substr(2, 9),
      taskId: task.id,
      user: task.assignee || task.createdBy,
      startTime: new Date(manualEntry.date).toISOString(),
      duration: totalMinutes,
      description: manualEntry.description,
      billable: manualEntry.billable,
      rate: manualEntry.billable ? manualEntry.rate : undefined,
      createdAt: new Date().toISOString(),
      isRunning: false,
    };

    const updatedTask = {
      ...task,
      timeEntries: [...task.timeEntries, newEntry],
      totalTimeLogged: (task.totalTimeLogged || 0) + totalMinutes,
    };
    onUpdate(updatedTask);

    setManualEntry({
      date: new Date().toISOString().split('T')[0],
      hours: '',
      minutes: '',
      description: '',
      billable: true,
      rate: 150,
    });
    setShowManualEntry(false);
  };

  const handleDeleteEntry = (entryId: string) => {
    if (confirm('Are you sure you want to delete this time entry?')) {
      const entry = task.timeEntries.find(e => e.id === entryId);
      if (entry) {
        const updatedTask = {
          ...task,
          timeEntries: task.timeEntries.filter(e => e.id !== entryId),
          totalTimeLogged: (task.totalTimeLogged || 0) - entry.duration,
        };
        onUpdate(updatedTask);
      }
    }
  };

  const totalHours = task.timeEntries.reduce((sum, entry) => sum + entry.duration, 0) / 60;
  const billableHours = task.timeEntries
    .filter(e => e.billable)
    .reduce((sum, entry) => sum + entry.duration, 0) / 60;
  const totalAmount = task.timeEntries
    .filter(e => e.billable && e.rate)
    .reduce((sum, entry) => sum + (entry.duration / 60) * (entry.rate || 0), 0);

  return (
    <div className="space-y-6">
      {/* Timer Section */}
      <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">Active Timer</h3>
            <p className="text-sm text-gray-600">Track time in real-time</p>
          </div>
          {timerState.isRunning ? (
            <div className="flex items-center gap-4">
              <div className="text-3xl font-bold text-primary-600 font-mono">
                {formatTime(timerState.elapsedSeconds)}
              </div>
              <button
                onClick={handleStopTimer}
                className="flex items-center gap-2 px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                <Pause size={20} />
                <span>Stop</span>
              </button>
            </div>
          ) : (
            <button
              onClick={handleStartTimer}
              className="flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              <Play size={20} />
              <span>Start Timer</span>
            </button>
          )}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center gap-2 text-gray-600 mb-1">
            <Clock size={16} />
            <span className="text-sm">Total Time</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {totalHours.toFixed(1)}h
          </div>
        </div>
        <div className="bg-green-50 rounded-lg p-4">
          <div className="flex items-center gap-2 text-green-600 mb-1">
            <DollarSign size={16} />
            <span className="text-sm">Billable</span>
          </div>
          <div className="text-2xl font-bold text-green-700">
            {billableHours.toFixed(1)}h
          </div>
        </div>
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center gap-2 text-blue-600 mb-1">
            <DollarSign size={16} />
            <span className="text-sm">Amount</span>
          </div>
          <div className="text-2xl font-bold text-blue-700">
            ${totalAmount.toFixed(0)}
          </div>
        </div>
      </div>

      {/* Manual Entry Form */}
      {showManualEntry && (
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="font-medium text-gray-900 mb-4">Add Manual Entry</h4>
          <form onSubmit={handleManualEntry} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={manualEntry.date}
                  onChange={(e) => setManualEntry({ ...manualEntry, date: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Hours
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={manualEntry.hours}
                    onChange={(e) => setManualEntry({ ...manualEntry, hours: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Minutes
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="59"
                    value={manualEntry.minutes}
                    onChange={(e) => setManualEntry({ ...manualEntry, minutes: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="0"
                  />
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <input
                type="text"
                value={manualEntry.description}
                onChange={(e) => setManualEntry({ ...manualEntry, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                placeholder="What did you work on?"
                required
              />
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={manualEntry.billable}
                  onChange={(e) => setManualEntry({ ...manualEntry, billable: e.target.checked })}
                  className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                />
                <span className="text-sm text-gray-700">Billable</span>
              </label>
              {manualEntry.billable && (
                <div className="flex items-center gap-2">
                  <label className="text-sm text-gray-700">Rate:</label>
                  <input
                    type="number"
                    value={manualEntry.rate}
                    onChange={(e) => setManualEntry({ ...manualEntry, rate: parseInt(e.target.value) })}
                    className="w-24 px-3 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    min="0"
                  />
                  <span className="text-sm text-gray-700">/hour</span>
                </div>
              )}
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Add Entry
              </button>
              <button
                type="button"
                onClick={() => setShowManualEntry(false)}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {!showManualEntry && (
        <button
          onClick={() => setShowManualEntry(true)}
          className="w-full px-4 py-2 text-primary-600 border border-primary-600 rounded-lg hover:bg-primary-50 transition-colors flex items-center justify-center gap-2"
        >
          <Plus size={18} />
          <span>Add Manual Time Entry</span>
        </button>
      )}

      {/* Time Entries List */}
      {task.timeEntries.length > 0 ? (
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-gray-700">
            Time Log ({task.timeEntries.length} entries)
          </h3>
          <div className="space-y-2">
            {task.timeEntries.map((entry) => (
              <div
                key={entry.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-medium flex-shrink-0">
                    {entry.user.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900">
                      {entry.description}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {new Date(entry.startTime).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {formatDuration(entry.duration)}
                      </span>
                      {entry.billable && (
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-full">
                          Billable
                        </span>
                      )}
                      {entry.rate && (
                        <span className="text-gray-600">
                          ${entry.rate}/hr
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="font-semibold text-gray-900">
                      {formatDuration(entry.duration)}
                    </div>
                    {entry.billable && entry.rate && (
                      <div className="text-sm text-green-600">
                        ${((entry.duration / 60) * entry.rate).toFixed(2)}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => handleDeleteEntry(entry.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-12 text-gray-500">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Clock className="w-8 h-8 text-gray-300" />
          </div>
          <p>No time logged yet</p>
          <p className="text-sm mt-1">Start the timer or add a manual entry</p>
        </div>
      )}
    </div>
  );
};

export default TaskTimeLogTab;
