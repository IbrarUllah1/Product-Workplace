import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, FileText, Settings, Bell, Brain, CheckSquare, Kanban, UserCircle, Shield, FolderTree, Zap, Calculator, ClipboardCheck, Target, Workflow, Users } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/workflow', icon: Workflow, label: 'Workflow Engine' },
    { path: '/team', icon: Users, label: 'Team Management' },
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/role-dashboard', icon: Shield, label: 'Role Dashboard' },
    { path: '/my-tasks', icon: CheckSquare, label: 'My Tasks' },
    { path: '/my-workspace', icon: Target, label: 'My Workspace' },
    { path: '/team-board', icon: Kanban, label: 'Team Board' },
    { path: '/task-assignment', icon: ClipboardCheck, label: 'Task Assignment' },
    { path: '/projects', icon: FolderKanban, label: 'Projects' },
    { path: '/project-folders', icon: FolderTree, label: 'Project Folders' },
    { path: '/documents', icon: FileText, label: 'Documents' },
    { path: '/ai-hub', icon: Brain, label: 'AI Hub' },
    { path: '/ai-processor', icon: Zap, label: 'AI Processor' },
    { path: '/sampling', icon: Calculator, label: 'Sampling' },
    { path: '/client-portal', icon: UserCircle, label: 'Client Portal' },
  ];

  return (
    <aside className="w-16 bg-gray-900 text-white flex flex-col items-center py-4 space-y-6">
      {/* Logo */}
      <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center font-bold text-xl">
        AI
      </div>
      
      {/* Navigation Icons */}
      <nav className="flex-1 flex flex-col space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-800 transition-colors ${
                isActive ? 'bg-primary-600' : ''
              }`}
              title={item.label}
            >
              <Icon size={20} />
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="flex flex-col space-y-2">
        <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-800 transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <Link
          to="/settings"
          className={`w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-800 transition-colors ${
            location.pathname === '/settings' ? 'bg-primary-600' : ''
          }`}
          title="Settings"
        >
          <Settings size={20} />
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
