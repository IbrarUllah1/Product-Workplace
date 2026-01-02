import React from 'react';
import { Sparkles } from 'lucide-react';

interface WelcomeHeaderProps {
  userName?: string;
}

const WelcomeHeader: React.FC<WelcomeHeaderProps> = ({ userName = 'Sarah' }) => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-8 text-white shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">
            {getGreeting()}, {userName}! 👋
          </h1>
          <p className="text-blue-100 text-lg">
            You have <span className="font-semibold">23 pending tasks</span> and{' '}
            <span className="font-semibold">3 upcoming deadlines</span> this week.
          </p>
        </div>
        <div className="hidden md:flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-3 rounded-lg">
          <Sparkles className="w-5 h-5" />
          <span className="font-medium">AI Assistant Active</span>
        </div>
      </div>
    </div>
  );
};

export default WelcomeHeader;
