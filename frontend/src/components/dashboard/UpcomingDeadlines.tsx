import React from 'react';
import Card from '../shared/Card';
import Badge from '../shared/Badge';
import { Clock, AlertCircle } from 'lucide-react';

interface Deadline {
  id: string;
  title: string;
  project: string;
  dueDate: string;
  daysLeft: number;
  priority: 'high' | 'medium' | 'low';
}

interface UpcomingDeadlinesProps {
  deadlines: Deadline[];
}

const UpcomingDeadlines: React.FC<UpcomingDeadlinesProps> = ({ deadlines }) => {
  const priorityColor = {
    high: 'error' as const,
    medium: 'warning' as const,
    low: 'info' as const
  };

  const getPriorityLabel = (daysLeft: number) => {
    if (daysLeft <= 2) return 'Urgent';
    if (daysLeft <= 5) return 'Soon';
    return `${daysLeft}d left`;
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Upcoming Deadlines</h3>
        <Clock className="w-5 h-5 text-gray-400" />
      </div>

      <div className="space-y-3">
        {deadlines.map((deadline) => (
          <div
            key={deadline.id}
            className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-1">{deadline.title}</h4>
                <p className="text-sm text-gray-600">{deadline.project}</p>
              </div>
              {deadline.daysLeft <= 2 && (
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 ml-2" />
              )}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">{deadline.dueDate}</span>
              <Badge variant={priorityColor[deadline.priority]} size="sm">
                {getPriorityLabel(deadline.daysLeft)}
              </Badge>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 
                       rounded-lg transition-colors">
        View All Deadlines
      </button>
    </Card>
  );
};

export default UpcomingDeadlines;
