import React from 'react';
import { PersonalTaskDashboard } from '../components/tasks/PersonalTaskDashboard';

const MyTasksPage: React.FC = () => {
  const handleTaskUpdate = (task: any) => {
    console.log('Task updated:', task);
    // In production: API call to update task
  };

  const handleTaskCreate = () => {
    console.log('Create new task');
    // In production: Open task creation modal
  };

  return (
    <PersonalTaskDashboard
      userId="current-user-id"
      onTaskUpdate={handleTaskUpdate}
      onTaskCreate={handleTaskCreate}
    />
  );
};

export default MyTasksPage;
