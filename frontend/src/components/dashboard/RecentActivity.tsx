import React from 'react';
import Card from '../shared/Card';
import { Activity, FileText, CheckCircle, MessageSquare, Upload } from 'lucide-react';

interface ActivityItem {
  id: string;
  type: 'document' | 'task' | 'comment' | 'upload';
  user: string;
  action: string;
  target: string;
  timestamp: string;
}

interface RecentActivityProps {
  activities: ActivityItem[];
}

const RecentActivity: React.FC<RecentActivityProps> = ({ activities }) => {
  const getIcon = (type: ActivityItem['type']) => {
    const iconClasses = "w-5 h-5";
    switch (type) {
      case 'document':
        return <FileText className={iconClasses} />;
      case 'task':
        return <CheckCircle className={iconClasses} />;
      case 'comment':
        return <MessageSquare className={iconClasses} />;
      case 'upload':
        return <Upload className={iconClasses} />;
    }
  };

  const getIconBg = (type: ActivityItem['type']) => {
    switch (type) {
      case 'document':
        return 'bg-blue-100 text-blue-600';
      case 'task':
        return 'bg-green-100 text-green-600';
      case 'comment':
        return 'bg-purple-100 text-purple-600';
      case 'upload':
        return 'bg-yellow-100 text-yellow-600';
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
        <Activity className="w-5 h-5 text-gray-400" />
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3">
            <div className={`p-2 rounded-lg flex-shrink-0 ${getIconBg(activity.type)}`}>
              {getIcon(activity.type)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900">
                <span className="font-medium">{activity.user}</span>{' '}
                {activity.action}{' '}
                <span className="font-medium">{activity.target}</span>
              </p>
              <p className="text-xs text-gray-500 mt-0.5">{activity.timestamp}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 
                       rounded-lg transition-colors">
        View All Activity
      </button>
    </Card>
  );
};

export default RecentActivity;
