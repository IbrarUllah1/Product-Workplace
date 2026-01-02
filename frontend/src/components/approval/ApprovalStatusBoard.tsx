import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  Circle, 
  AlertCircle,
  TrendingUp,
  Users,
  Calendar
} from 'lucide-react';
import { ApprovalStage, APPROVAL_STAGES, ProjectApproval } from '../../types/approval';

interface ApprovalStatusBoardProps {
  projectApproval: ProjectApproval;
  projectName: string;
  projectDate?: string;
}

const ApprovalStatusBoard: React.FC<ApprovalStatusBoardProps> = ({ 
  projectApproval, 
  projectName,
  projectDate 
}) => {
  
  const getStatusIcon = (status: string, progress?: number) => {
    switch (status) {
      case 'completed':
      case 'approved':
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'in-progress':
        return (
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-500" />
            <span className="text-sm font-medium text-blue-600">{progress}%</span>
          </div>
        );
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'rejected':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Circle className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusText = (status: string, progress?: number) => {
    switch (status) {
      case 'completed':
      case 'approved':
        return <span className="text-green-600 font-medium">✅ DONE</span>;
      case 'in-progress':
        return <span className="text-blue-600 font-medium">🔄 {progress}%</span>;
      case 'pending':
        return <span className="text-yellow-600 font-medium">⏳ PENDING</span>;
      case 'rejected':
        return <span className="text-red-600 font-medium">❌ REJECTED</span>;
      default:
        return <span className="text-gray-500">○ NOT STARTED</span>;
    }
  };

  const formatDate = (date?: Date) => {
    if (!date) return 'Not Set';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric'
    });
  };

  const getResponsibleRole = (responsible: string[]) => {
    return responsible.join(', ').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-gray-800">
            🔍 Project Approval Status
          </h2>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4" />
            <span>{projectDate || 'Q4 2025'}</span>
          </div>
        </div>
        <p className="text-lg text-gray-700 font-medium">{projectName}</p>
        
        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Overall Progress</span>
            <span className="text-sm font-bold text-blue-600">{projectApproval.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${projectApproval.progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Stage Flow Visualization */}
      <div className="mb-6 overflow-x-auto">
        <div className="flex items-center justify-between min-w-[800px] pb-4">
          {APPROVAL_STAGES.map((stage, index) => {
            const stageData = projectApproval.stages[stage.stage];
            const isActive = projectApproval.currentStage === stage.stage;
            const isComplete = stageData.status === 'completed' || stageData.status === 'approved';
            
            return (
              <React.Fragment key={stage.stage}>
                <div className={`flex flex-col items-center ${isActive ? 'scale-110' : ''} transition-transform`}>
                  <div 
                    className={`
                      w-16 h-16 rounded-full flex items-center justify-center font-bold text-lg
                      ${isComplete ? 'bg-green-500 text-white' : ''}
                      ${isActive ? 'bg-blue-500 text-white ring-4 ring-blue-200' : ''}
                      ${!isComplete && !isActive ? 'bg-gray-200 text-gray-600' : ''}
                    `}
                  >
                    {isComplete ? '✓' : stage.stageNumber}
                  </div>
                  <p className={`mt-2 text-xs text-center font-medium max-w-[100px] ${isActive ? 'text-blue-600' : 'text-gray-600'}`}>
                    {stage.label.split('&')[0].trim()}
                  </p>
                </div>
                
                {index < APPROVAL_STAGES.length - 1 && (
                  <div className={`flex-1 h-1 mx-2 ${isComplete ? 'bg-green-500' : 'bg-gray-300'}`} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Detailed Status Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gradient-to-r from-blue-50 to-indigo-50">
              <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-700">STAGE</th>
              <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-700">RESPONSIBLE</th>
              <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-700">STATUS</th>
              <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-700">DUE DATE</th>
            </tr>
          </thead>
          <tbody>
            {APPROVAL_STAGES.map((stage, index) => {
              const stageData = projectApproval.stages[stage.stage];
              const isActive = projectApproval.currentStage === stage.stage;
              const progress = stage.stage === projectApproval.currentStage ? projectApproval.progress : undefined;
              
              return (
                <tr 
                  key={stage.stage}
                  className={`
                    ${isActive ? 'bg-blue-50 font-medium' : ''}
                    ${index % 2 === 0 && !isActive ? 'bg-gray-50' : ''}
                    hover:bg-blue-100 transition-colors
                  `}
                >
                  <td className="border border-gray-300 px-4 py-3">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(stageData.status, progress)}
                      <div>
                        <div className="font-medium text-gray-800">
                          {stage.stageNumber}. {stage.label.toUpperCase()}
                        </div>
                        {isActive && (
                          <div className="text-xs text-blue-600 mt-1">← Current Stage</div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-700">{getResponsibleRole(stage.responsible)}</span>
                    </div>
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    {getStatusText(stageData.status, progress)}
                  </td>
                  <td className="border border-gray-300 px-4 py-3 text-gray-700">
                    {formatDate(stageData.dueDate)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex gap-3 flex-wrap">
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
          View Full Details
        </button>
        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium">
          Advance Stage
        </button>
        <button className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium">
          View Approval History
        </button>
      </div>

      {/* Legend */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <p className="text-sm font-semibold text-gray-600 mb-3">Status Legend:</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-500" />
            <span className="text-sm text-gray-600">Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-gray-600">In Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-yellow-500" />
            <span className="text-sm text-gray-600">Pending</span>
          </div>
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-500" />
            <span className="text-sm text-gray-600">Issues</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApprovalStatusBoard;
