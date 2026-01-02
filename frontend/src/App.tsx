import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { RoleProvider } from './contexts/RoleContext';
import { WorkflowProvider } from './contexts/WorkflowContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Unauthorized from './pages/Unauthorized';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Documents from './pages/Documents';
import TaskBoard from './pages/TaskBoard';
import AuditProgress from './pages/AuditProgress';
import Findings from './pages/Findings';
import TimeTracking from './pages/TimeTracking';
import Billing from './pages/Billing';
import Templates from './pages/Templates';
import AIHub from './pages/AIHub';
import MyTasks from './pages/MyTasks';
import TeamBoard from './pages/TeamBoard';
import ClientPortal from './pages/ClientPortal';
import RoleBasedDashboard from './pages/RoleBasedDashboard';
import ProjectFolders from './pages/ProjectFolders';
import AIProcessorPage from './pages/AIProcessorPage';
import SamplingPage from './pages/SamplingPage';
import TaskAssignmentPage from './pages/TaskAssignmentPage';
import MyWorkspacePage from './pages/MyWorkspacePage';
import WorkflowDashboard from './pages/WorkflowDashboard';
import TeamManagementPage from './pages/TeamManagementPage';
import FirmManagementDashboard from './pages/FirmManagementDashboard';
import PartnerDashboardFull from './pages/PartnerDashboardFull';
import TeamMemberDashboard from './pages/TeamMemberDashboard';
import ManagerDashboard from './pages/ManagerDashboard';
import JobInchargeDashboard from './pages/JobInchargeDashboard';
import InternalAuditorDashboard from './pages/InternalAuditorDashboard';
import ExternalReviewerDashboard from './pages/ExternalReviewerDashboard';
import TraineeDashboard from './pages/TraineeDashboard';
import ITAdminDashboard from './pages/ITAdminDashboard';
import TeamMemberWorkspace from './components/workspace/TeamMemberWorkspace';
import OnboardingChecklist from './components/onboarding/OnboardingChecklist';
import TeamApprovalsPage from './pages/TeamApprovalsPage';
import ProjectAcceptancePage from './pages/ProjectAcceptancePage';
import TaskAcceptancePage from './pages/TaskAcceptancePage';
import PrivateRoute from './components/PrivateRoute';
import PermissionGuard from './components/auth/PermissionGuard';

function App() {
  return (
    <AuthProvider>
      <RoleProvider>
        <WorkflowProvider>
          <Router>
          <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Navigate to="/workflow" replace />
              </PrivateRoute>
            }
          />
          <Route
            path="/workflow"
            element={
              <PrivateRoute>
                <WorkflowDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/team"
            element={
              <PrivateRoute>
                <TeamManagementPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/projects"
            element={
              <PrivateRoute>
                <Projects />
              </PrivateRoute>
            }
          />
          <Route
            path="/tasks"
            element={
              <PrivateRoute>
                <TaskBoard />
              </PrivateRoute>
            }
          />
          <Route
            path="/progress"
            element={
              <PrivateRoute>
                <AuditProgress />
              </PrivateRoute>
            }
          />
          <Route
            path="/findings"
            element={
              <PrivateRoute>
                <Findings />
              </PrivateRoute>
            }
          />
          <Route
            path="/documents"
            element={
              <PrivateRoute>
                <Documents />
              </PrivateRoute>
            }
          />
          <Route
            path="/time"
            element={
              <PrivateRoute>
                <TimeTracking />
              </PrivateRoute>
            }
          />
          <Route
            path="/billing"
            element={
              <PrivateRoute>
                <Billing />
              </PrivateRoute>
            }
          />
          <Route
            path="/templates"
            element={
              <PrivateRoute>
                <Templates />
              </PrivateRoute>
            }
          />
          <Route
            path="/ai-hub"
            element={
              <PrivateRoute>
                <AIHub />
              </PrivateRoute>
            }
          />
          <Route
            path="/my-tasks"
            element={
              <PrivateRoute>
                <MyTasks />
              </PrivateRoute>
            }
          />
          <Route
            path="/team-board"
            element={
              <PrivateRoute>
                <TeamBoard />
              </PrivateRoute>
            }
          />
          <Route
            path="/client-portal"
            element={
              <PrivateRoute>
                <ClientPortal />
              </PrivateRoute>
            }
          />
          <Route
            path="/project-folders"
            element={
              <PrivateRoute>
                <ProjectFolders />
              </PrivateRoute>
            }
          />
          <Route
            path="/ai-processor"
            element={
              <PrivateRoute>
                <AIProcessorPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/sampling"
            element={
              <PrivateRoute>
                <SamplingPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/task-assignment"
            element={
              <PrivateRoute>
                <TaskAssignmentPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/my-workspace"
            element={
              <PrivateRoute>
                <MyWorkspacePage />
              </PrivateRoute>
            }
          />
          <Route
            path="/role-dashboard"
            element={
              <PrivateRoute>
                <RoleBasedDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/firm-management"
            element={
              <PrivateRoute>
                <FirmManagementDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/partner-dashboard"
            element={
              <PrivateRoute>
                <PartnerDashboardFull />
              </PrivateRoute>
            }
          />
          <Route
            path="/team-member-dashboard"
            element={
              <PrivateRoute>
                <TeamMemberDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/manager-dashboard"
            element={
              <PrivateRoute>
                <ManagerDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/job-incharge-dashboard"
            element={
              <PrivateRoute>
                <JobInchargeDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/internal-auditor-dashboard"
            element={
              <PrivateRoute>
                <InternalAuditorDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/external-reviewer-dashboard"
            element={
              <PrivateRoute>
                <ExternalReviewerDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/trainee-dashboard"
            element={
              <PrivateRoute>
                <TraineeDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/it-admin-dashboard"
            element={
              <PrivateRoute>
                <ITAdminDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/team-approvals"
            element={
              <PrivateRoute>
                <TeamApprovalsPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/project-acceptance"
            element={
              <PrivateRoute>
                <ProjectAcceptancePage />
              </PrivateRoute>
            }
          />
          <Route
            path="/task-acceptance"
            element={
              <PrivateRoute>
                <TaskAcceptancePage />
              </PrivateRoute>
            }
          />
          <Route
            path="/workspace"
            element={
              <PrivateRoute>
                <TeamMemberWorkspace 
                  teamMemberId="TM-001" 
                  teamMemberName="Current User" 
                  teamMemberRole="Junior Auditor" 
                />
              </PrivateRoute>
            }
          />
          <Route
            path="/onboarding"
            element={
              <PrivateRoute>
                <OnboardingChecklist 
                  employeeId="AUD-2025-001" 
                  employeeName="New Employee" 
                  role="Junior Auditor" 
                />
              </PrivateRoute>
            }
          />
          </Routes>
          </Router>
        </WorkflowProvider>
      </RoleProvider>
    </AuthProvider>
  );
}

export default App;
