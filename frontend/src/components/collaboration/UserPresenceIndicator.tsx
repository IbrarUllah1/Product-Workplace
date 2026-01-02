import React from 'react';
import { Circle } from 'lucide-react';
import { type User, type UserPresence } from '../../data/collaborationMockData';

interface UserPresenceIndicatorProps {
  user: User;
  presence: UserPresence;
  showLocation?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const UserPresenceIndicator: React.FC<UserPresenceIndicatorProps> = ({
  user,
  presence,
  showLocation = false,
  size = 'md'
}) => {
  const getStatusColor = (status: UserPresence['status']) => {
    switch (status) {
      case 'online':
        return 'bg-green-500';
      case 'away':
        return 'bg-yellow-500';
      case 'offline':
        return 'bg-gray-400';
    }
  };

  const sizeClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-10 h-10 text-base'
  };

  const indicatorSizes = {
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3 h-3'
  };

  return (
    <div className="flex items-center space-x-2">
      <div className="relative">
        {user.avatar ? (
          <img
            src={user.avatar}
            alt={user.name}
            className={`${sizeClasses[size]} rounded-full`}
          />
        ) : (
          <div className={`${sizeClasses[size]} bg-blue-600 rounded-full flex items-center justify-center text-white font-medium`}>
            {user.name.charAt(0).toUpperCase()}
          </div>
        )}
        <div
          className={`absolute bottom-0 right-0 ${indicatorSizes[size]} ${getStatusColor(
            presence.status
          )} rounded-full border-2 border-white`}
        />
      </div>

      {showLocation && (
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
          {presence.status === 'online' && presence.currentPage ? (
            <p className="text-xs text-gray-500 truncate">Viewing {presence.currentPage}</p>
          ) : presence.status === 'away' || presence.status === 'offline' ? (
            <p className="text-xs text-gray-500 truncate">
              Last seen {presence.lastSeen}
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default UserPresenceIndicator;
