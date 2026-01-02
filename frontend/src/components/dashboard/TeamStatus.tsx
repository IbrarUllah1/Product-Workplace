import React from 'react';
import Card from '../shared/Card';
import Badge from '../shared/Badge';
import { Users as UsersIcon } from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  status: 'online' | 'away' | 'offline';
  currentTask?: string;
}

interface TeamStatusProps {
  members: TeamMember[];
}

const TeamStatus: React.FC<TeamStatusProps> = ({ members }) => {
  const statusColor = {
    online: 'bg-green-500',
    away: 'bg-yellow-500',
    offline: 'bg-gray-400'
  };

  const statusLabel = {
    online: 'success' as const,
    away: 'warning' as const,
    offline: 'neutral' as const
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Team Status</h3>
        <div className="flex items-center space-x-2">
          <UsersIcon className="w-5 h-5 text-gray-400" />
          <span className="text-sm text-gray-600">{members.length} members</span>
        </div>
      </div>

      <div className="space-y-3">
        {members.map((member) => (
          <div
            key={member.id}
            className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 
                     transition-colors cursor-pointer"
          >
            <div className="relative flex-shrink-0">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full 
                           flex items-center justify-center text-white font-semibold text-sm">
                {getInitials(member.name)}
              </div>
              <span
                className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                  statusColor[member.status]
                }`}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-medium text-gray-900 truncate">{member.name}</h4>
                <Badge variant={statusLabel[member.status]} size="sm">
                  {member.status}
                </Badge>
              </div>
              <p className="text-xs text-gray-500 truncate">{member.role}</p>
              {member.currentTask && (
                <p className="text-xs text-gray-600 mt-1 truncate">
                  📋 {member.currentTask}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 
                       rounded-lg transition-colors">
        View Full Team
      </button>
    </Card>
  );
};

export default TeamStatus;
