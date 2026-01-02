import React, { useState, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  BarChart3, 
  FileText, 
  Users, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Search,
  User,
  CheckCircle2,
  Clock,
  AlertCircle,
  ListTodo,
  TrendingUp,
  AlertTriangle,
  Building2,
  Target,
  Briefcase,
  MessageSquare,
  Calendar,
  Upload,
  HelpCircle
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types/roles';

interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
  active?: boolean;
  roles: UserRole[];
}

interface AuditPhase {
  label: string;
  status: 'completed' | 'in-progress' | 'pending';
}

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed: controlledCollapsed, onToggle }) => {
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const isCollapsed = controlledCollapsed !== undefined ? controlledCollapsed : internalCollapsed;
  
  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    } else {
      setInternalCollapsed(!internalCollapsed);
    }
  };

  // Complete role-based navigation items
  const allNavItems: NavItem[] = [
    // PARTNER NAVIGATION (PRT-xxxxx)
    { 
      icon: LayoutDashboard, 
      label: 'Dashboard', 
      path: '/partner-dashboard',
      roles: ['partner']
    },
    { 
      icon: Building2, 
      label: 'Firm Management', 
      path: '/firm-management',
      roles: ['partner']
    },
    { 
      icon: BarChart3, 
      label: 'Financial Oversight', 
      path: '/financials',
      roles: ['partner']
    },
    { 
      icon: AlertCircle, 
      label: 'Compliance & Quality', 
      path: '/compliance',
      roles: ['partner']
    },
    { 
      icon: Target, 
      label: 'Strategic Planning', 
      path: '/strategy',
      roles: ['partner']
    },
    { 
      icon: CheckCircle2, 
      label: 'Partner Approvals', 
      path: '/partner-approvals',
      roles: ['partner']
    },
    { 
      icon: Briefcase, 
      label: 'Client Portfolio', 
      path: '/client-portfolio',
      roles: ['partner']
    },
    { 
      icon: Users, 
      label: 'Team Overview', 
      path: '/team-overview',
      roles: ['partner']
    },
    { 
      icon: Settings, 
      label: 'Settings & Administration', 
      path: '/settings',
      roles: ['partner']
    },
    
    // AUDIT MANAGER NAVIGATION (MGR-xxxxx)
    { 
      icon: LayoutDashboard, 
      label: 'Dashboard', 
      path: '/dashboard/manager',
      roles: ['manager']
    },
    { 
      icon: FolderKanban, 
      label: 'Project Portfolio', 
      path: '/projects',
      roles: ['manager']
    },
    { 
      icon: Users, 
      label: 'Team Assignment', 
      path: '/team-assignment',
      roles: ['manager']
    },
    { 
      icon: BarChart3, 
      label: 'Budget Tracking', 
      path: '/budget-tracking',
      roles: ['manager']
    },
    { 
      icon: MessageSquare, 
      label: 'Client Communication', 
      path: '/client-communication',
      roles: ['manager']
    },
    { 
      icon: CheckCircle2, 
      label: 'Quality Control', 
      path: '/quality-control',
      roles: ['manager']
    },
    { 
      icon: TrendingUp, 
      label: 'Performance Reviews', 
      path: '/performance-reviews',
      roles: ['manager']
    },
    { 
      icon: FileText, 
      label: 'Reports', 
      path: '/reports',
      roles: ['manager']
    },
    { 
      icon: Briefcase, 
      label: 'Resource Allocation', 
      path: '/resource-allocation',
      roles: ['manager']
    },
    { 
      icon: Settings, 
      label: 'Settings', 
      path: '/settings',
      roles: ['manager']
    },
    
    // JOB INCHARGE NAVIGATION (JIC-xxxxx)
    { 
      icon: LayoutDashboard, 
      label: 'Dashboard', 
      path: '/dashboard/job-incharge',
      roles: ['job-incharge']
    },
    { 
      icon: ListTodo, 
      label: 'Task Board', 
      path: '/task-board',
      roles: ['job-incharge']
    },
    { 
      icon: Users, 
      label: 'My Team', 
      path: '/my-team',
      roles: ['job-incharge']
    },
    { 
      icon: CheckCircle2, 
      label: 'Review Queue', 
      path: '/review-queue',
      roles: ['job-incharge']
    },
    { 
      icon: TrendingUp, 
      label: 'Audit Progress', 
      path: '/audit-progress',
      roles: ['job-incharge']
    },
    { 
      icon: AlertTriangle, 
      label: 'Findings Management', 
      path: '/findings',
      roles: ['job-incharge']
    },
    { 
      icon: Clock, 
      label: 'Time Tracking', 
      path: '/time-tracking',
      roles: ['job-incharge']
    },
    { 
      icon: MessageSquare, 
      label: 'Client Updates', 
      path: '/client-updates',
      roles: ['job-incharge']
    },
    { 
      icon: Settings, 
      label: 'Settings', 
      path: '/settings',
      roles: ['job-incharge']
    },
    
    // TEAM MEMBER NAVIGATION (TM-xxxxx)
    { 
      icon: LayoutDashboard, 
      label: 'Dashboard', 
      path: '/dashboard/team-member',
      roles: ['team-member']
    },
    { 
      icon: Target, 
      label: 'My Workspace', 
      path: '/workspace',
      roles: ['team-member']
    },
    { 
      icon: ListTodo, 
      label: 'My Tasks', 
      path: '/my-tasks',
      roles: ['team-member']
    },
    { 
      icon: Clock, 
      label: 'Time Tracking', 
      path: '/time-tracking',
      roles: ['team-member']
    },
    { 
      icon: FileText, 
      label: 'My Documents', 
      path: '/my-documents',
      roles: ['team-member']
    },
    { 
      icon: Upload, 
      label: 'Submit Work', 
      path: '/submit-work',
      roles: ['team-member']
    },
    { 
      icon: HelpCircle, 
      label: 'Training', 
      path: '/training',
      roles: ['team-member']
    },
    { 
      icon: Settings, 
      label: 'Settings', 
      path: '/settings',
      roles: ['team-member']
    },
    
    // TRAINEE/INTERN NAVIGATION (TRN-xxxxx)
    { 
      icon: LayoutDashboard, 
      label: 'Dashboard', 
      path: '/dashboard/trainee',
      roles: ['trainee']
    },
    { 
      icon: ListTodo, 
      label: 'View Tasks', 
      path: '/view-tasks',
      roles: ['trainee']
    },
    { 
      icon: HelpCircle, 
      label: 'Training Progress', 
      path: '/training-progress',
      roles: ['trainee']
    },
    { 
      icon: User, 
      label: 'My Mentor', 
      path: '/mentor',
      roles: ['trainee']
    },
    { 
      icon: FileText, 
      label: 'Learning Materials', 
      path: '/learning-materials',
      roles: ['trainee']
    },
    { 
      icon: BarChart3, 
      label: 'Performance Feedback', 
      path: '/feedback',
      roles: ['trainee']
    },
    { 
      icon: Clock, 
      label: 'Time Tracking', 
      path: '/time-tracking',
      roles: ['trainee']
    },
    { 
      icon: Settings, 
      label: 'Settings', 
      path: '/settings',
      roles: ['trainee']
    },
    
    // CLIENT NAVIGATION (CLT-xxxxx)
    { 
      icon: LayoutDashboard, 
      label: 'Dashboard', 
      path: '/client-portal',
      roles: ['client']
    },
    { 
      icon: Upload, 
      label: 'Document Upload', 
      path: '/client/upload',
      roles: ['client']
    },
    { 
      icon: TrendingUp, 
      label: 'Audit Progress', 
      path: '/client/progress',
      roles: ['client']
    },
    { 
      icon: MessageSquare, 
      label: 'Q&A with Audit Team', 
      path: '/client/qa',
      roles: ['client']
    },
    { 
      icon: Calendar, 
      label: 'Meeting Schedule', 
      path: '/client/meetings',
      roles: ['client']
    },
    { 
      icon: FileText, 
      label: 'Reports & Findings', 
      path: '/client/reports',
      roles: ['client']
    },
    { 
      icon: MessageSquare, 
      label: 'Messages', 
      path: '/client/messages',
      roles: ['client']
    },
    { 
      icon: Settings, 
      label: 'Settings', 
      path: '/settings',
      roles: ['client']
    },
    
    // ADMIN/OPERATIONS NAVIGATION (ADM-xxxxx)
    { 
      icon: LayoutDashboard, 
      label: 'Dashboard', 
      path: '/dashboard/admin',
      roles: ['admin']
    },
    { 
      icon: Users, 
      label: 'User Management', 
      path: '/user-management',
      roles: ['admin']
    },
    { 
      icon: Settings, 
      label: 'System Configuration', 
      path: '/system-config',
      roles: ['admin']
    },
    { 
      icon: BarChart3, 
      label: 'Billing & Subscriptions', 
      path: '/billing',
      roles: ['admin']
    },
    { 
      icon: FileText, 
      label: 'Report Generation', 
      path: '/reports-admin',
      roles: ['admin']
    },
    { 
      icon: AlertCircle, 
      label: 'Security Monitoring', 
      path: '/security-monitoring',
      roles: ['admin']
    },
    { 
      icon: Briefcase, 
      label: 'Integration Management', 
      path: '/integrations',
      roles: ['admin']
    },
    { 
      icon: HelpCircle, 
      label: 'Support Tickets', 
      path: '/support-tickets',
      roles: ['admin']
    },
    { 
      icon: Settings, 
      label: 'Settings', 
      path: '/admin-settings',
      roles: ['admin']
    },
    
    // COMMON FOR MULTIPLE ROLES
    { 
      icon: FileText, 
      label: 'Documents', 
      path: '/documents',
      roles: ['partner', 'manager', 'job-incharge', 'team-member']
    },
    { 
      icon: AlertTriangle, 
      label: 'Findings', 
      path: '/findings',
      roles: ['partner', 'manager', 'job-incharge']
    },
    { 
      icon: TrendingUp, 
      label: 'Audit Progress', 
      path: '/progress',
      roles: ['partner', 'manager', 'job-incharge']
    },
    { 
      icon: BarChart3, 
      label: 'Billing', 
      path: '/billing',
      roles: ['partner', 'manager']
    },
    { 
      icon: Settings, 
      label: 'Settings', 
      path: '/settings',
      roles: ['partner', 'manager', 'job-incharge', 'team-member', 'client']
    }
  ];

  // Filter navigation items based on user role
  // Note: internal-auditor is merged with team-member
  const navItems = useMemo(() => {
    if (!user) return [];
    const userRole = user.role === 'internal-auditor' ? 'team-member' : user.role;
    return allNavItems.filter(item => item.roles.includes(userRole));
  }, [user]);

  // Show audit phases only for relevant roles
  const showAuditPhases = user && ['partner', 'manager', 'job-incharge'].includes(user.role);

  const auditPhases: AuditPhase[] = [
    { label: 'Planning', status: 'completed' },
    { label: 'Risk Assessment', status: 'completed' },
    { label: 'Field Work', status: 'in-progress' },
    { label: 'Testing', status: 'pending' },
    { label: 'Reporting', status: 'pending' },
    { label: 'Review', status: 'pending' }
  ];

  const getStatusIcon = (status: AuditPhase['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      case 'in-progress':
        return <Clock className="w-4 h-4 text-blue-500 animate-pulse" />;
      case 'pending':
        return <AlertCircle className="w-4 h-4 text-gray-400" />;
    }
  };

  // Get role display name
  const getRoleDisplayName = (role: UserRole): string => {
    const roleNames: Record<UserRole, string> = {
      'partner': 'Partner',
      'manager': 'Audit Manager',
      'job-incharge': 'Job Incharge',
      'team-member': 'Team Member',
      'client': 'Client',
      'internal-auditor': 'Team Member', // Merged with team-member
      'trainee': 'Trainee/Intern',
      'admin': 'Admin/Operations',
      'external-reviewer': 'External Reviewer'
    };
    return roleNames[role] || 'User';
  };

  // Navigate to role-specific dashboard
  const handleDashboardClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    navigate(path);
  };

  if (!user) {
    return null; // Don't render sidebar if no user
  }

  return (
    <aside 
      className={`
        bg-gradient-to-b from-slate-900 to-slate-800 text-white 
        h-screen fixed left-0 top-0 z-40 
        transition-all duration-300 ease-in-out
        flex flex-col
        border-r border-slate-700
        ${isCollapsed ? 'w-20' : 'w-72'}
      `}
    >
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-slate-700">
        {!isCollapsed && (
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-lg">AI Audit</h1>
              <p className="text-xs text-slate-400">Workspace</p>
            </div>
          </div>
        )}
        <button
          onClick={handleToggle}
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Search Bar */}
      {!isCollapsed && (
        <div className="p-4 border-b border-slate-700">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg 
                       text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 
                       placeholder-slate-400"
            />
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        <div className="px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleDashboardClick(e, item.path)}
                className={`
                  flex items-center space-x-3 px-3 py-2.5 rounded-lg
                  transition-all duration-200
                  ${isActive 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50' 
                    : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                  }
                  ${isCollapsed ? 'justify-center' : ''}
                `}
                title={isCollapsed ? item.label : undefined}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!isCollapsed && <span className="font-medium">{item.label}</span>}
              </a>
            );
          })}
        </div>

        {/* Audit Phases - Only for auditors */}
        {!isCollapsed && showAuditPhases && (
          <div className="mt-8 px-3">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-3">
              Audit Phases
            </h3>
            <div className="space-y-2">
              {auditPhases.map((phase, index) => (
                <div
                  key={phase.label}
                  className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-slate-700 
                           transition-colors cursor-pointer"
                >
                  {getStatusIcon(phase.status)}
                  <span className="text-sm text-slate-300 flex-1">{phase.label}</span>
                  <span className="text-xs text-slate-500">0{index + 1}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* User Profile */}
      <div className={`p-4 border-t border-slate-700 ${isCollapsed ? 'flex justify-center' : ''}`}>
        {isCollapsed ? (
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
            <User className="w-5 h-5" />
          </div>
        ) : (
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user.name}</p>
              <p className="text-xs text-slate-400 truncate">{getRoleDisplayName(user.role)}</p>
            </div>
            <Settings className="w-4 h-4 text-slate-400 hover:text-white cursor-pointer" 
                     onClick={() => navigate('/settings')} />
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
