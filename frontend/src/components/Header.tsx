import { useState } from 'react';
import { Bell, Search, Plus, SlidersHorizontal, PanelRightClose, PanelRightOpen } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import NotificationCenter from './collaboration/NotificationCenter';
import { mockNotifications, type Notification } from '../data/collaborationMockData';

interface HeaderProps {
  onToggleRightPanel: () => void;
  rightPanelOpen: boolean;
}

const Header = ({ onToggleRightPanel, rightPanelOpen }: HeaderProps) => {
  const { user, logout } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  const handleMarkAsRead = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === notificationId ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleClearNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-3">
      <div className="flex items-center justify-between">
        {/* Search Bar */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search tasks, documents, or people..."
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>
        
        {/* Quick Actions */}
        <div className="flex items-center space-x-2 ml-6">
          <button className="px-3 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-lg flex items-center space-x-2">
            <Plus size={16} />
            <span>New Task</span>
          </button>
          
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <SlidersHorizontal size={20} className="text-gray-600" />
          </button>
          
          <button 
            onClick={onToggleRightPanel}
            className="p-2 hover:bg-gray-100 rounded-lg"
            title={rightPanelOpen ? 'Close panel' : 'Open panel'}
          >
            {rightPanelOpen ? (
              <PanelRightClose size={20} className="text-gray-600" />
            ) : (
              <PanelRightOpen size={20} className="text-gray-600" />
            )}
          </button>
          
          <NotificationCenter
            notifications={notifications}
            onMarkAsRead={handleMarkAsRead}
            onMarkAllAsRead={handleMarkAllAsRead}
            onClear={handleClearNotification}
          />
          
          <div className="flex items-center space-x-2 pl-2 border-l border-gray-200">
            <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">{user?.name || 'User'}</p>
              <button
                onClick={logout}
                className="text-xs text-gray-500 hover:text-gray-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
