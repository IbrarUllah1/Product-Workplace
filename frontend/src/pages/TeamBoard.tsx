import React from 'react';
import { TeamTaskBoard, getMockTeamTasks, TeamTask, TaskStatus } from '../components/tasks/TeamTaskBoard';

const TeamBoard: React.FC = () => {
  const { tasks: initialTasks, teamMembers } = getMockTeamTasks();
  const [tasks, setTasks] = React.useState<TeamTask[]>(initialTasks);

  const handleTaskMove = (taskId: string, newStatus: TaskStatus) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId
          ? {
              ...task,
              status: newStatus,
              progress: newStatus === 'completed' ? 100 : task.progress
            }
          : task
      )
    );
    console.log(`Task ${taskId} moved to ${newStatus}`);
  };

  const handleTaskClick = (task: TeamTask) => {
    console.log('Task clicked:', task);
    // TODO: Open task detail modal
  };

  return (
    <TeamTaskBoard
      projectName="Q4 2025 Audit"
      clientName="ABC CORP"
      tasks={tasks}
      teamMembers={teamMembers}
      onTaskMove={handleTaskMove}
      onTaskClick={handleTaskClick}
    />
  );
};

export default TeamBoard;
