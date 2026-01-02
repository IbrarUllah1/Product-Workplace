import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import TeamMemberWorkspace from '../components/workflow/TeamMemberWorkspace';

const MyWorkspacePage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="h-full">
      <TeamMemberWorkspace userId={user?.id || 'user-1'} />
    </div>
  );
};

export default MyWorkspacePage;
