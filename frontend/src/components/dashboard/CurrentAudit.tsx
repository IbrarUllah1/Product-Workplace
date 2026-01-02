import React from 'react';
import Card from '../shared/Card';
import ProgressBar from '../shared/ProgressBar';
import Badge from '../shared/Badge';
import { Building2, Calendar, Users } from 'lucide-react';

interface CurrentAuditProps {
  project: {
    name: string;
    client: string;
    dueDate: string;
    progress: number;
    teamSize: number;
    status: 'on-track' | 'at-risk' | 'delayed';
  };
}

const CurrentAudit: React.FC<CurrentAuditProps> = ({ project }) => {
  const statusVariant = {
    'on-track': 'success' as const,
    'at-risk': 'warning' as const,
    'delayed': 'error' as const
  };

  const statusLabel = {
    'on-track': 'On Track',
    'at-risk': 'At Risk',
    'delayed': 'Delayed'
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Current Audit Focus</h3>
        <Badge variant={statusVariant[project.status]}>
          {statusLabel[project.status]}
        </Badge>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="text-xl font-bold text-gray-900 mb-1">{project.name}</h4>
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Building2 className="w-4 h-4" />
              <span>{project.client}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>Due: {project.dueDate}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{project.teamSize} members</span>
            </div>
          </div>
        </div>

        <div>
          <ProgressBar 
            percentage={project.progress} 
            color="blue" 
            size="lg"
            showLabel
            label="Overall Progress"
          />
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
          <div>
            <p className="text-xs text-gray-500 mb-1">Completed</p>
            <p className="text-2xl font-bold text-green-600">12</p>
            <p className="text-xs text-gray-500">Tasks</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">In Progress</p>
            <p className="text-2xl font-bold text-blue-600">8</p>
            <p className="text-xs text-gray-500">Tasks</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Pending</p>
            <p className="text-2xl font-bold text-gray-600">15</p>
            <p className="text-xs text-gray-500">Tasks</p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default CurrentAudit;
