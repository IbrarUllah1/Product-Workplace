import React from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquare,
  Edit3,
  Plus,
  CheckCircle2,
  Upload,
  AtSign,
  ArrowRightLeft,
  FileText,
  AlertCircle,
  File
} from 'lucide-react';
import { type Activity } from '../../data/collaborationMockData';

interface ActivityFeedProps {
  activities: Activity[];
  maxItems?: number;
  showAll?: boolean;
}

const ActivityFeed: React.FC<ActivityFeedProps> = ({
  activities,
  maxItems = 10,
  showAll = false
}) => {
  const displayedActivities = showAll ? activities : activities.slice(0, maxItems);

  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'comment':
        return <MessageSquare className="w-4 h-4" />;
      case 'edit':
        return <Edit3 className="w-4 h-4" />;
      case 'create':
        return <Plus className="w-4 h-4" />;
      case 'complete':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'upload':
        return <Upload className="w-4 h-4" />;
      case 'mention':
        return <AtSign className="w-4 h-4" />;
      case 'status_change':
        return <ArrowRightLeft className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getActivityColor = (type: Activity['type']) => {
    switch (type) {
      case 'comment':
        return 'bg-blue-100 text-blue-600';
      case 'edit':
        return 'bg-purple-100 text-purple-600';
      case 'create':
        return 'bg-green-100 text-green-600';
      case 'complete':
        return 'bg-green-100 text-green-600';
      case 'upload':
        return 'bg-indigo-100 text-indigo-600';
      case 'mention':
        return 'bg-orange-100 text-orange-600';
      case 'status_change':
        return 'bg-yellow-100 text-yellow-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getTargetRoute = (targetType: Activity['targetType'], targetId: string) => {
    switch (targetType) {
      case 'task':
        return '/tasks';
      case 'finding':
        return '/findings';
      case 'document':
        return '/documents';
      case 'template':
        return '/templates';
      default:
        return '/dashboard';
    }
  };

  return (
    <div className="space-y-3">
      {displayedActivities.map((activity) => (
        <Link
          key={activity.id}
          to={getTargetRoute(activity.targetType, activity.targetId)}
          className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
        >
          {/* Icon */}
          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${getActivityColor(activity.type)}`}>
            {getActivityIcon(activity.type)}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-900">
              <span className="font-medium">{activity.userName}</span>{' '}
              <span className="text-gray-600">{activity.description}</span>{' '}
              <span className="font-medium text-gray-900">"{activity.targetName}"</span>
            </p>
            <p className="text-xs text-gray-500 mt-1">{activity.timestamp}</p>
          </div>

          {/* Target Type Badge */}
          <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
              {activity.targetType}
            </span>
          </div>
        </Link>
      ))}

      {!showAll && activities.length > maxItems && (
        <button className="w-full text-center text-sm text-blue-600 hover:text-blue-700 font-medium py-2">
          View all {activities.length} activities
        </button>
      )}

      {displayedActivities.length === 0 && (
        <div className="text-center py-8">
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600 text-sm">No recent activity</p>
        </div>
      )}
    </div>
  );
};

export default ActivityFeed;
