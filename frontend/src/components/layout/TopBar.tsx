import React from 'react';
import { 
  Upload, 
  Plus, 
  FileText, 
  Bell, 
  Calendar,
  Clock
} from 'lucide-react';

interface TopBarProps {
  title?: string;
  sidebarCollapsed?: boolean;
}

const TopBar: React.FC<TopBarProps> = ({ 
  title = 'Dashboard', 
  sidebarCollapsed = false 
}) => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <header 
      className={`
        bg-white border-b border-gray-200 h-16 fixed top-0 right-0 z-30
        transition-all duration-300
        ${sidebarCollapsed ? 'left-20' : 'left-72'}
      `}
    >
      <div className="h-full px-6 flex items-center justify-between">
        {/* Left Section - Title */}
        <div className="flex items-center space-x-4">
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          <div className="hidden md:flex items-center space-x-2 text-sm text-gray-500">
            <Calendar className="w-4 h-4" />
            <span>{currentDate}</span>
          </div>
        </div>

        {/* Right Section - Actions and Info */}
        <div className="flex items-center space-x-3">
          {/* Time Display */}
          <div className="hidden lg:flex items-center space-x-2 px-4 py-2 bg-gray-50 rounded-lg">
            <Clock className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">{currentTime}</span>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center space-x-2">
            <button
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg
                       hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md"
              title="Upload Document"
            >
              <Upload className="w-4 h-4" />
              <span className="hidden sm:inline font-medium">Upload</span>
            </button>

            <button
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg
                       hover:bg-green-700 transition-colors shadow-sm hover:shadow-md"
              title="New Task"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline font-medium">New Task</span>
            </button>

            <button
              className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg
                       hover:bg-purple-700 transition-colors shadow-sm hover:shadow-md"
              title="Generate Report"
            >
              <FileText className="w-4 h-4" />
              <span className="hidden md:inline font-medium">Report</span>
            </button>
          </div>

          {/* Notifications */}
          <button
            className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 
                     rounded-lg transition-colors"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
