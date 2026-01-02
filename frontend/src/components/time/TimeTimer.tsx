import React, { useState, useEffect } from 'react';
import { Play, Pause, Square, Clock } from 'lucide-react';
import type { TimerState } from '../../data/timeTrackingMockData';
import { categoryLabels } from '../../data/timeTrackingMockData';

interface TimeTimerProps {
  onSave: (entry: {
    projectId: string;
    taskId?: string;
    description: string;
    duration: number;
    category: string;
  }) => void;
}

const TimeTimer: React.FC<TimeTimerProps> = ({ onSave }) => {
  const [timerState, setTimerState] = useState<TimerState>({
    isRunning: false
  });
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<string>('fieldwork');
  const [projectId, setProjectId] = useState('proj-1');
  const [taskId, setTaskId] = useState('');

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (timerState.isRunning && timerState.startTime) {
      interval = setInterval(() => {
        const start = new Date(timerState.startTime!).getTime();
        const now = new Date().getTime();
        const elapsed = Math.floor((now - start) / 1000);
        setElapsedSeconds(elapsed);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerState]);

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    setTimerState({
      isRunning: true,
      startTime: new Date().toISOString(),
      projectId,
      taskId,
      description,
      category
    });
  };

  const handlePause = () => {
    setTimerState({
      ...timerState,
      isRunning: false
    });
  };

  const handleStop = () => {
    if (timerState.startTime) {
      const durationMinutes = Math.floor(elapsedSeconds / 60);
      
      onSave({
        projectId: timerState.projectId || projectId,
        taskId: timerState.taskId || taskId || undefined,
        description: timerState.description || description,
        duration: durationMinutes,
        category: timerState.category || category
      });

      // Reset timer
      setTimerState({ isRunning: false });
      setElapsedSeconds(0);
      setDescription('');
      setTaskId('');
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-6">
      {/* Timer Display */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <Clock className="w-6 h-6 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Time Tracker</h3>
        </div>
        <div className="text-5xl font-bold text-blue-600 mb-2 font-mono">
          {formatTime(elapsedSeconds)}
        </div>
        {timerState.isRunning && (
          <p className="text-sm text-gray-600">Timer running...</p>
        )}
      </div>

      {/* Input Fields */}
      <div className="space-y-3 mb-4">
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What are you working on?"
          disabled={timerState.isRunning}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
        />

        <div className="grid grid-cols-2 gap-3">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            disabled={timerState.isRunning}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
          >
            {Object.entries(categoryLabels).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>

          <input
            type="text"
            value={taskId}
            onChange={(e) => setTaskId(e.target.value)}
            placeholder="Task ID (optional)"
            disabled={timerState.isRunning}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
          />
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center justify-center space-x-3">
        {!timerState.isRunning ? (
          <button
            onClick={handleStart}
            disabled={!description.trim()}
            className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Play className="w-5 h-5" />
            <span className="font-semibold">Start</span>
          </button>
        ) : (
          <>
            <button
              onClick={handlePause}
              className="flex items-center space-x-2 px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
            >
              <Pause className="w-5 h-5" />
              <span className="font-semibold">Pause</span>
            </button>
            <button
              onClick={handleStop}
              className="flex items-center space-x-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <Square className="w-5 h-5" />
              <span className="font-semibold">Stop</span>
            </button>
          </>
        )}
      </div>

      {/* Quick Stats */}
      {timerState.isRunning && (
        <div className="mt-4 pt-4 border-t border-blue-200">
          <div className="grid grid-cols-3 gap-4 text-center text-sm">
            <div>
              <p className="text-gray-600">Hours</p>
              <p className="text-lg font-semibold text-gray-900">
                {Math.floor(elapsedSeconds / 3600)}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Minutes</p>
              <p className="text-lg font-semibold text-gray-900">
                {Math.floor((elapsedSeconds % 3600) / 60)}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Seconds</p>
              <p className="text-lg font-semibold text-gray-900">
                {elapsedSeconds % 60}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimeTimer;
