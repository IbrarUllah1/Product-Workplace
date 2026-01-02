import React, { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import TopBar from '../components/layout/TopBar';
import Card from '../components/shared/Card';
import ProgressBar from '../components/shared/ProgressBar';
import Badge from '../components/shared/Badge';
import { 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  TrendingUp,
  Users,
  FileText,
  MessageSquare,
  Calendar
} from 'lucide-react';
import { mockAuditTasks, mockTeamMembers, auditAreaLabels, type AuditArea } from '../data/taskBoardMockData';

const AuditProgress: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Calculate overall statistics
  const totalTasks = mockAuditTasks.length;
  const completedTasks = mockAuditTasks.filter(t => t.status === 'completed').length;
  const inProgressTasks = mockAuditTasks.filter(t => t.status === 'in-progress').length;
  const reviewTasks = mockAuditTasks.filter(t => t.status === 'review').length;
  const remainingTasks = totalTasks - completedTasks;
  const completionPercentage = Math.round((completedTasks / totalTasks) * 100);

  // Calculate progress by area
  const auditAreas: AuditArea[] = ['cash', 'receivables', 'inventory', 'payables'];
  const progressByArea = auditAreas.map(area => {
    const areaTasks = mockAuditTasks.filter(t => t.auditArea === area);
    const areaCompleted = areaTasks.filter(t => t.status === 'completed').length;
    const percentage = areaTasks.length > 0 ? Math.round((areaCompleted / areaTasks.length) * 100) : 0;
    
    return {
      area,
      label: auditAreaLabels[area],
      total: areaTasks.length,
      completed: areaCompleted,
      percentage
    };
  });

  // Mock timeline data
  const timeline = {
    startDate: 'Nov 25, 2025',
    currentDate: 'Dec 19, 2025',
    deadline: 'Dec 31, 2025',
    daysElapsed: 24,
    daysRemaining: 12,
    totalDays: 36
  };

  const timelineProgress = Math.round((timeline.daysElapsed / timeline.totalDays) * 100);

  // Recent activity (from tasks with recent updates)
  const recentActivity = mockAuditTasks
    .filter(t => t.comments.length > 0 || t.completedDate)
    .slice(0, 8)
    .map(task => ({
      id: task.id,
      type: task.status === 'completed' ? 'completed' : 'comment',
      user: task.assignee.name,
      action: task.status === 'completed' ? 'completed' : 'commented on',
      task: task.title,
      timestamp: task.completedDate || task.comments[task.comments.length - 1]?.timestamp || 'Recently'
    }));

  // Team activity
  const teamActivity = mockTeamMembers.map(member => {
    const memberTasks = mockAuditTasks.filter(t => t.assignee.id === member.id);
    const activeTasks = memberTasks.filter(t => t.status === 'in-progress' || t.status === 'review');
    
    return {
      ...member,
      totalTasks: memberTasks.length,
      completed: memberTasks.filter(t => t.status === 'completed').length,
      active: activeTasks.length,
      currentTask: activeTasks[0]?.title || 'No active tasks'
    };
  });

  // Mock key metrics
  const keyMetrics = {
    hoursLogged: 120,
    estimatedHours: 400,
    findingsIdentified: 8,
    documentsUploaded: 45,
    highRiskTasks: mockAuditTasks.filter(t => t.riskRating === 'high').length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <TopBar title="Audit Progress" sidebarCollapsed={sidebarCollapsed} />

      <main className={`transition-all duration-300 pt-16 ${sidebarCollapsed ? 'ml-20' : 'ml-72'}`}>
        <div className="p-6 lg:p-8 space-y-6">
          
          {/* Progress Summary */}
          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Overall Progress Summary</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">{totalTasks}</div>
                <div className="text-sm text-gray-600">Total Procedures</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">{completedTasks}</div>
                <div className="text-sm text-gray-600">Completed</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-600 mb-2">{remainingTasks}</div>
                <div className="text-sm text-gray-600">Remaining</div>
              </div>
            </div>

            <ProgressBar
              percentage={completionPercentage}
              color="blue"
              size="lg"
              showLabel
              label="Overall Completion"
            />

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <div>
                  <div className="font-semibold text-gray-900">{inProgressTasks}</div>
                  <div className="text-xs text-gray-500">In Progress</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-purple-600" />
                <div>
                  <div className="font-semibold text-gray-900">{reviewTasks}</div>
                  <div className="text-xs text-gray-500">In Review</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <div>
                  <div className="font-semibold text-gray-900">{completionPercentage}%</div>
                  <div className="text-xs text-gray-500">Complete</div>
                </div>
              </div>
            </div>
          </Card>

          {/* Timeline */}
          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Audit Timeline</h2>
            
            <div className="relative">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Start: {timeline.startDate}</span>
                <span className="text-blue-600 font-medium">Current: {timeline.currentDate}</span>
                <span className="text-gray-600">Deadline: {timeline.deadline}</span>
              </div>
              
              <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="absolute h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                  style={{ width: `${timelineProgress}%` }}
                />
              </div>
              
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>{timeline.daysElapsed} days elapsed</span>
                <span>{timeline.daysRemaining} days remaining</span>
              </div>
            </div>
          </Card>

          {/* Status by Area */}
          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Status by Audit Area</h2>
            
            <div className="space-y-4">
              {progressByArea.map(area => (
                <div key={area.area}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center space-x-3">
                      <h3 className="font-semibold text-gray-900">{area.label}</h3>
                      <span className="text-sm text-gray-500">
                        {area.completed}/{area.total} tasks
                      </span>
                    </div>
                    <Badge
                      variant={
                        area.percentage >= 80 ? 'success' :
                        area.percentage >= 50 ? 'info' :
                        area.percentage >= 25 ? 'warning' : 'error'
                      }
                    >
                      {area.percentage}%
                    </Badge>
                  </div>
                  <ProgressBar
                    percentage={area.percentage}
                    color={
                      area.percentage >= 75 ? 'green' :
                      area.percentage >= 50 ? 'blue' :
                      area.percentage >= 25 ? 'yellow' : 'red'
                    }
                    size="md"
                  />
                </div>
              ))}
            </div>
          </Card>

          {/* Key Metrics and Team Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Key Metrics */}
            <Card className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Key Metrics</h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-8 h-8 text-blue-600" />
                    <div>
                      <div className="text-sm text-gray-600">Hours Logged</div>
                      <div className="text-2xl font-bold text-gray-900">
                        {keyMetrics.hoursLogged}/{keyMetrics.estimatedHours}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-blue-600">
                      {Math.round((keyMetrics.hoursLogged / keyMetrics.estimatedHours) * 100)}%
                    </div>
                    <div className="text-xs text-gray-500">of estimated</div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="w-8 h-8 text-red-600" />
                    <div>
                      <div className="text-sm text-gray-600">Findings Identified</div>
                      <div className="text-2xl font-bold text-gray-900">{keyMetrics.findingsIdentified}</div>
                    </div>
                  </div>
                  <Badge variant="error">{keyMetrics.highRiskTasks} High Risk</Badge>
                </div>

                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FileText className="w-8 h-8 text-green-600" />
                    <div>
                      <div className="text-sm text-gray-600">Documents Uploaded</div>
                      <div className="text-2xl font-bold text-gray-900">{keyMetrics.documentsUploaded}</div>
                    </div>
                  </div>
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </Card>

            {/* Team Activity */}
            <Card className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Team Activity</h2>
              
              <div className="space-y-3">
                {teamActivity.map(member => (
                  <div key={member.id} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full 
                                     flex items-center justify-center text-white font-semibold text-sm">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{member.name}</div>
                          <div className="text-xs text-gray-500">{member.role}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-900">
                          {member.completed}/{member.totalTasks}
                        </div>
                        <div className="text-xs text-gray-500">completed</div>
                      </div>
                    </div>
                    {member.active > 0 && (
                      <div className="text-xs text-gray-600 truncate">
                        📋 {member.currentTask}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Recent Activity Feed */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Updates</h2>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                View All
              </button>
            </div>
            
            <div className="space-y-3">
              {recentActivity.map(activity => (
                <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className={`p-2 rounded-lg flex-shrink-0 ${
                    activity.type === 'completed' ? 'bg-green-100' : 'bg-blue-100'
                  }`}>
                    {activity.type === 'completed' ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    ) : (
                      <MessageSquare className="w-5 h-5 text-blue-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">
                      <span className="font-medium">{activity.user}</span>{' '}
                      {activity.action}{' '}
                      <span className="font-medium">{activity.task}</span>
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{activity.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

        </div>
      </main>
    </div>
  );
};

export default AuditProgress;
