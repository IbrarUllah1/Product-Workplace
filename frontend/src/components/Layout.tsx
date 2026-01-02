import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import WorkspaceSidebar from './WorkspaceSidebar';
import RightPanel from './RightPanel';

const Layout = () => {
  const [rightPanelOpen, setRightPanelOpen] = useState(true);
  const [selectedTask, setSelectedTask] = useState<any>(null);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Left Navigation Sidebar */}
      <Sidebar />
      
      {/* Workspace Sidebar */}
      <WorkspaceSidebar />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          onToggleRightPanel={() => setRightPanelOpen(!rightPanelOpen)}
          rightPanelOpen={rightPanelOpen}
        />
        <main className="flex-1 overflow-auto">
          <Outlet context={{ setSelectedTask, setRightPanelOpen }} />
        </main>
      </div>

      {/* Right Panel - Task Details / Document Info */}
      {rightPanelOpen && (
        <RightPanel 
          selectedTask={selectedTask}
          onClose={() => setRightPanelOpen(false)}
        />
      )}
    </div>
  );
};

export default Layout;
