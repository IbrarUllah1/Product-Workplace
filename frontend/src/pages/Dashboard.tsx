import React, { useState } from 'react';
import { FolderKanban, ListTodo, CheckCircle, Users, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Layout Components
import Sidebar from '../components/layout/Sidebar';
import TopBar from '../components/layout/TopBar';

// Dashboard Components
import WelcomeHeader from '../components/dashboard/WelcomeHeader';
import StatsCards from '../components/dashboard/StatsCards';
import CurrentAudit from '../components/dashboard/CurrentAudit';
import UpcomingDeadlines from '../components/dashboard/UpcomingDeadlines';
import RecentActivity from '../components/dashboard/RecentActivity';
import TeamStatus from '../components/dashboard/TeamStatus';

// Mock Data
import {
  mockStats,
  mockCurrentProject,
  mockDeadlines,
  mockActivities,
  mockTeamMembers
} from '../data/dashboardMockData';

const Dashboard: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Stats for cards
  const statsData = [
    {
      icon: FolderKanban,
      title: 'Active Projects',
      value: mockStats.activeProjects,
      change: { value: 12, isPositive: true },
      color: 'blue' as const
    },
    {
      icon: ListTodo,
      title: 'Pending Tasks',
      value: mockStats.pendingTasks,
      change: { value: 8, isPositive: false },
      color: 'yellow' as const
    },
    {
      icon: CheckCircle,
      title: 'Completed This Month',
      value: mockStats.completedThisMonth,
      change: { value: 23, isPositive: true },
      color: 'green' as const
    },
    {
      icon: Users,
      title: 'Team Members',
      value: mockStats.teamMembers,
      change: undefined,
      color: 'purple' as const
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

      {/* Top Navigation */}
      <TopBar title="Dashboard" sidebarCollapsed={sidebarCollapsed} />

      {/* Main Content */}
      <main
        className={`
          transition-all duration-300 pt-16
          ${sidebarCollapsed ? 'ml-20' : 'ml-72'}
        `}
      >
        <div className="p-6 lg:p-8 space-y-6">
          {/* Welcome Header */}
          <WelcomeHeader userName="Sarah" />

          {/* NEW FEATURES BANNER */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg p-6 text-white">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <Sparkles className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">🎉 New Features Available!</h3>
                <p className="text-blue-100 mb-4">
                  Explore our latest AI-powered tools and workspace enhancements designed for modern auditors
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                  <Link 
                    to="/ai-processor" 
                    className="bg-white/20 hover:bg-white/30 rounded-lg p-3 transition-colors group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">🤖 AI Processor</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <p className="text-sm text-blue-100 mt-1">OCR, validation & auto-filing</p>
                  </Link>
                  
                  <Link 
                    to="/sampling" 
                    className="bg-white/20 hover:bg-white/30 rounded-lg p-3 transition-colors group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">📊 Sampling Tool</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <p className="text-sm text-blue-100 mt-1">Statistical sampling & selection</p>
                  </Link>
                  
                  <Link 
                    to="/my-workspace" 
                    className="bg-white/20 hover:bg-white/30 rounded-lg p-3 transition-colors group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">💼 My Workspace</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <p className="text-sm text-blue-100 mt-1">Excel, testing & analysis tools</p>
                  </Link>
                  
                  <Link 
                    to="/task-assignment" 
                    className="bg-white/20 hover:bg-white/30 rounded-lg p-3 transition-colors group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">📋 Task Manager</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <p className="text-sm text-blue-100 mt-1">Assign & track team work</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <StatsCards stats={statsData} />

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Current Audit Focus */}
            <CurrentAudit project={mockCurrentProject} />

            {/* Upcoming Deadlines */}
            <UpcomingDeadlines deadlines={mockDeadlines} />
          </div>

          {/* Three Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Activity - Takes 2 columns */}
            <div className="lg:col-span-2">
              <RecentActivity activities={mockActivities} />
            </div>

            {/* Team Status - Takes 1 column */}
            <div className="lg:col-span-1">
              <TeamStatus members={mockTeamMembers} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
