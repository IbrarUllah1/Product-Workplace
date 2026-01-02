import React, { useState } from 'react';
import {
  Clock, DollarSign, TrendingUp, Calendar, Filter,
  Download, Plus, CheckCircle2, XCircle
} from 'lucide-react';
import TimeTimer from '../components/time/TimeTimer';
import TimeEntryCard from '../components/time/TimeEntryCard';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import {
  mockTimeEntries,
  mockBillingRates,
  getTodayEntries,
  getWeekEntries,
  getTotalHours,
  getTotalBillable,
  formatDuration,
  type TimeEntry
} from '../data/timeTrackingMockData';

const TimeTracking: React.FC = () => {
  const [entries, setEntries] = useState<TimeEntry[]>(mockTimeEntries);
  const [selectedPeriod, setSelectedPeriod] = useState<'today' | 'week' | 'all'>('today');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showBillableOnly, setShowBillableOnly] = useState(false);

  const handleSaveTimer = (newEntry: {
    projectId: string;
    taskId?: string;
    description: string;
    duration: number;
    category: string;
  }) => {
    const entry: TimeEntry = {
      id: `time-${Date.now()}`,
      userId: '1',
      userName: 'Sarah Johnson',
      projectId: newEntry.projectId,
      projectName: 'TechCorp Annual Audit 2025',
      taskId: newEntry.taskId,
      taskName: newEntry.taskId ? `Task ${newEntry.taskId}` : undefined,
      description: newEntry.description,
      startTime: new Date(Date.now() - newEntry.duration * 60000).toISOString(),
      endTime: new Date().toISOString(),
      duration: newEntry.duration,
      isBillable: true,
      billableRate: 150,
      category: newEntry.category as TimeEntry['category'],
      date: new Date().toISOString().split('T')[0],
      isApproved: false
    };

    setEntries([entry, ...entries]);
  };

  const handleEditEntry = (entry: TimeEntry) => {
    console.log('Edit entry:', entry);
  };

  const handleDeleteEntry = (entry: TimeEntry) => {
    if (confirm(`Delete time entry: ${entry.description}?`)) {
      setEntries(entries.filter(e => e.id !== entry.id));
    }
  };

  // Filter entries
  let filteredEntries = entries;
  
  if (selectedPeriod === 'today') {
    filteredEntries = getTodayEntries(filteredEntries);
  } else if (selectedPeriod === 'week') {
    filteredEntries = getWeekEntries(filteredEntries);
  }

  if (selectedCategory !== 'all') {
    filteredEntries = filteredEntries.filter(e => e.category === selectedCategory);
  }

  if (showBillableOnly) {
    filteredEntries = filteredEntries.filter(e => e.isBillable);
  }

  // Calculate statistics
  const totalHours = getTotalHours(filteredEntries);
  const totalBillable = getTotalBillable(filteredEntries);
  const billableHours = getTotalHours(filteredEntries.filter(e => e.isBillable));
  const approvedEntries = filteredEntries.filter(e => e.isApproved).length;

  // Group entries by date
  const entriesByDate = filteredEntries.reduce((acc, entry) => {
    const date = entry.date;
    if (!acc[date]) acc[date] = [];
    acc[date].push(entry);
    return acc;
  }, {} as Record<string, TimeEntry[]>);

  const sortedDates = Object.keys(entriesByDate).sort((a, b) => b.localeCompare(a));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Time Tracking</h1>
          <p className="text-gray-600 mt-1">
            Track billable hours and manage timesheets
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4" />
            <span>Manual Entry</span>
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Hours</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {totalHours.toFixed(1)}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Billable Hours</p>
              <p className="text-2xl font-bold text-green-600 mt-1">
                {billableHours.toFixed(1)}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                ${totalBillable.toFixed(0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Approved</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {approvedEntries}/{filteredEntries.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Timer Section */}
      <TimeTimer onSave={handleSaveTimer} />

      {/* Filters */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {/* Period Filter */}
          <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
            {(['today', 'week', 'all'] as const).map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedPeriod === period
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {period === 'today' ? 'Today' : period === 'week' ? 'This Week' : 'All Time'}
              </button>
            ))}
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Categories</option>
            <option value="planning">Planning</option>
            <option value="fieldwork">Field Work</option>
            <option value="testing">Testing</option>
            <option value="review">Review</option>
            <option value="reporting">Reporting</option>
            <option value="admin">Administrative</option>
          </select>

          {/* Billable Filter */}
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showBillableOnly}
              onChange={(e) => setShowBillableOnly(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">Billable only</span>
          </label>
        </div>

        <div className="text-sm text-gray-600">
          {filteredEntries.length} entries
        </div>
      </div>

      {/* Time Entries */}
      {filteredEntries.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <Clock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No time entries found
            </h3>
            <p className="text-gray-600 mb-4">
              Start tracking your time or adjust your filters
            </p>
          </div>
        </Card>
      ) : (
        <div className="space-y-6">
          {sortedDates.map((date) => (
            <div key={date}>
              {/* Date Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <h3 className="text-lg font-semibold text-gray-900">
                    {new Date(date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </h3>
                </div>
                <div className="text-sm text-gray-600">
                  {formatDuration(
                    entriesByDate[date].reduce((sum, e) => sum + e.duration, 0)
                  )}
                </div>
              </div>

              {/* Entries for this date */}
              <div className="space-y-3">
                {entriesByDate[date].map((entry) => (
                  <TimeEntryCard
                    key={entry.id}
                    entry={entry}
                    onEdit={handleEditEntry}
                    onDelete={handleDeleteEntry}
                    compact={false}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TimeTracking;
