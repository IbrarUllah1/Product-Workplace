import React, { useState, useMemo } from 'react';
import { Calendar, Clock, DollarSign, Download } from 'lucide-react';
import { Task, TimeEntry, TeamMember } from '../../types/task';
import { mockTasks, mockTeam } from '../../data/mockData';

interface TimesheetViewProps {
  tasks?: Task[];
  teamMembers?: TeamMember[];
}

const TimesheetView: React.FC<TimesheetViewProps> = ({ 
  tasks = mockTasks,
  teamMembers = mockTeam 
}) => {
  const [selectedWeek, setSelectedWeek] = useState(getCurrentWeek());
  const [selectedUser, setSelectedUser] = useState<string>('all');
  const [showBillableOnly, setShowBillableOnly] = useState(false);

  function getCurrentWeek() {
    const now = new Date();
    const start = new Date(now);
    start.setDate(now.getDate() - now.getDay()); // Sunday
    start.setHours(0, 0, 0, 0);
    return start;
  }

  const getWeekDates = (startDate: Date) => {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const weekDates = getWeekDates(selectedWeek);

  const filteredEntries = useMemo(() => {
    let allEntries: Array<TimeEntry & { task: Task }> = [];
    
    tasks.forEach(task => {
      task.timeEntries.forEach(entry => {
        allEntries.push({ ...entry, task });
      });
    });

    // Filter by user
    if (selectedUser !== 'all') {
      allEntries = allEntries.filter(e => e.user.id === selectedUser);
    }

    // Filter by billable
    if (showBillableOnly) {
      allEntries = allEntries.filter(e => e.billable);
    }

    // Filter by week
    allEntries = allEntries.filter(entry => {
      const entryDate = new Date(entry.startTime);
      return entryDate >= weekDates[0] && entryDate <= weekDates[6];
    });

    return allEntries;
  }, [tasks, selectedUser, showBillableOnly, weekDates]);

  const getEntriesForDate = (date: Date) => {
    return filteredEntries.filter(entry => {
      const entryDate = new Date(entry.startTime);
      return entryDate.toDateString() === date.toDateString();
    });
  };

  const getDailyTotal = (date: Date) => {
    const entries = getEntriesForDate(date);
    return entries.reduce((sum, e) => sum + e.duration, 0);
  };

  const getWeeklyTotal = () => {
    return filteredEntries.reduce((sum, e) => sum + e.duration, 0);
  };

  const getWeeklyBillable = () => {
    return filteredEntries
      .filter(e => e.billable)
      .reduce((sum, e) => sum + e.duration, 0);
  };

  const getWeeklyAmount = () => {
    return filteredEntries
      .filter(e => e.billable && e.rate)
      .reduce((sum, e) => sum + (e.duration / 60) * (e.rate || 0), 0);
  };

  const formatTime = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const changeWeek = (offset: number) => {
    const newWeek = new Date(selectedWeek);
    newWeek.setDate(selectedWeek.getDate() + (offset * 7));
    setSelectedWeek(newWeek);
  };

  const exportToCSV = () => {
    const csv = [
      ['Date', 'User', 'Task', 'Duration', 'Billable', 'Rate', 'Amount', 'Description'].join(','),
      ...filteredEntries.map(entry => [
        new Date(entry.startTime).toLocaleDateString(),
        entry.user.name,
        entry.task.title,
        formatTime(entry.duration),
        entry.billable ? 'Yes' : 'No',
        entry.rate || '',
        entry.billable && entry.rate ? ((entry.duration / 60) * entry.rate).toFixed(2) : '',
        entry.description
      ].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `timesheet_${selectedWeek.toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="h-full p-6 bg-gray-50">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Timesheet</h1>
        <p className="text-gray-600 mt-1">Track and manage time entries</p>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          {/* Week Navigation */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => changeWeek(-1)}
              className="px-3 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              ← Previous
            </button>
            <div className="flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-lg">
              <Calendar size={18} className="text-primary-600" />
              <span className="font-medium text-gray-900">
                {weekDates[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} -{' '}
                {weekDates[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
            <button
              onClick={() => changeWeek(1)}
              className="px-3 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Next →
            </button>
            <button
              onClick={() => setSelectedWeek(getCurrentWeek())}
              className="px-3 py-2 text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
            >
              Today
            </button>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-3">
            <select
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Team Members</option>
              {teamMembers.map(member => (
                <option key={member.id} value={member.id}>{member.name}</option>
              ))}
            </select>

            <label className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg">
              <input
                type="checkbox"
                checked={showBillableOnly}
                onChange={(e) => setShowBillableOnly(e.target.checked)}
                className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
              />
              <span className="text-sm text-gray-700">Billable Only</span>
            </label>

            <button
              onClick={exportToCSV}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download size={18} />
              <span>Export CSV</span>
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center gap-2 text-gray-600 mb-2">
            <Clock size={20} />
            <span className="text-sm font-medium">Total Hours</span>
          </div>
          <div className="text-3xl font-bold text-gray-900">
            {(getWeeklyTotal() / 60).toFixed(1)}h
          </div>
          <div className="text-sm text-gray-500 mt-1">
            {filteredEntries.length} entries
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center gap-2 text-green-600 mb-2">
            <DollarSign size={20} />
            <span className="text-sm font-medium">Billable Hours</span>
          </div>
          <div className="text-3xl font-bold text-green-700">
            {(getWeeklyBillable() / 60).toFixed(1)}h
          </div>
          <div className="text-sm text-gray-500 mt-1">
            {((getWeeklyBillable() / getWeeklyTotal()) * 100 || 0).toFixed(0)}% of total
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center gap-2 text-blue-600 mb-2">
            <DollarSign size={20} />
            <span className="text-sm font-medium">Total Amount</span>
          </div>
          <div className="text-3xl font-bold text-blue-700">
            ${getWeeklyAmount().toFixed(0)}
          </div>
          <div className="text-sm text-gray-500 mt-1">
            ${(getWeeklyAmount() / (getWeeklyBillable() / 60 || 1)).toFixed(0)}/hr avg
          </div>
        </div>
      </div>

      {/* Timesheet Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {weekDates.map((date, index) => {
                  const isToday = date.toDateString() === new Date().toDateString();
                  return (
                    <th
                      key={index}
                      className={`px-4 py-3 text-left ${isToday ? 'bg-primary-50' : ''}`}
                    >
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-500 font-normal">
                          {date.toLocaleDateString('en-US', { weekday: 'short' })}
                        </span>
                        <span className={`text-sm font-semibold ${isToday ? 'text-primary-600' : 'text-gray-900'}`}>
                          {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                        <span className="text-xs text-gray-500 font-normal mt-1">
                          {formatTime(getDailyTotal(date))}
                        </span>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {weekDates.map((date, dateIndex) => {
                const entries = getEntriesForDate(date);
                return entries.length > 0 ? (
                  entries.map((entry, entryIndex) => (
                    <tr key={`${dateIndex}-${entryIndex}`} className="hover:bg-gray-50">
                      <td
                        colSpan={7}
                        className="px-4 py-3"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 flex-1">
                            <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                              {entry.user.name.charAt(0)}
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-gray-900">{entry.task.title}</div>
                              <div className="text-sm text-gray-600">{entry.description}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <div className="font-semibold text-gray-900">
                                {formatTime(entry.duration)}
                              </div>
                              {entry.billable && (
                                <div className="text-xs text-green-600">
                                  ${entry.rate}/hr
                                </div>
                              )}
                            </div>
                            {entry.billable && entry.rate && (
                              <div className="text-right min-w-[80px]">
                                <div className="font-semibold text-green-700">
                                  ${((entry.duration / 60) * entry.rate).toFixed(2)}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : null;
              })}
              {filteredEntries.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-gray-500">
                    <Clock className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p>No time entries for this week</p>
                    <p className="text-sm mt-1">Start tracking time to see entries here</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TimesheetView;
