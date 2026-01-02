import React from 'react';
import {
  CheckCircle2,
  Clock,
  TrendingUp,
  User,
  Calendar,
  AlertCircle
} from 'lucide-react';
import {
  AccountCreationWorkflow,
  ACCOUNT_CREATION_STEPS,
  AccountCreationStep,
  calculateProgress
} from '../../types/accountAccess';

interface AccountCreationStatusBoardProps {
  workflow: AccountCreationWorkflow;
}

const AccountCreationStatusBoard: React.FC<AccountCreationStatusBoardProps> = ({
  workflow
}) => {
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'in-progress':
        return <TrendingUp className="w-5 h-5 text-blue-500" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'rejected':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return <span className="text-green-600 font-medium">✅ DONE</span>;
      case 'in-progress':
        return <span className="text-blue-600 font-medium">🔄 IN PROG</span>;
      case 'pending':
        return <span className="text-yellow-600 font-medium">⏳ PENDING</span>;
      case 'rejected':
        return <span className="text-red-600 font-medium">❌ REJECTED</span>;
      default:
        return <span className="text-gray-500">-- NOT STARTED</span>;
    }
  };

  const getResponsibleRole = (responsible: string[]) => {
    return responsible
      .map(r => r.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()))
      .join(', ');
  };

  const formatTimeElapsed = (timeElapsed?: string) => {
    return timeElapsed || '--';
  };

  const progress = calculateProgress(workflow);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-gray-800">
            📋 Account Creation Status
          </h2>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <User className="w-4 h-4" />
            <span>{workflow.newMemberName}</span>
          </div>
        </div>
        <p className="text-sm text-gray-600">Request ID: {workflow.requestId}</p>
        
        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Overall Progress</span>
            <span className="text-sm font-bold text-blue-600">{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Step Flow Visualization */}
      <div className="mb-6 overflow-x-auto">
        <div className="flex items-center justify-between min-w-[900px] pb-4">
          {ACCOUNT_CREATION_STEPS.map((step, index) => {
            const stepData = workflow.steps[step.step];
            const isActive = workflow.currentStep === step.step;
            const isComplete = stepData.status === 'completed';
            
            return (
              <React.Fragment key={step.step}>
                <div className={`flex flex-col items-center ${isActive ? 'scale-110' : ''} transition-transform`}>
                  <div 
                    className={`
                      w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm
                      ${isComplete ? 'bg-green-500 text-white' : ''}
                      ${isActive ? 'bg-blue-500 text-white ring-4 ring-blue-200' : ''}
                      ${!isComplete && !isActive ? 'bg-gray-200 text-gray-600' : ''}
                    `}
                  >
                    {isComplete ? '✓' : step.stepNumber}
                  </div>
                  <p className={`mt-2 text-xs text-center font-medium max-w-[90px] ${isActive ? 'text-blue-600' : 'text-gray-600'}`}>
                    {step.label.split(' ').slice(0, 2).join(' ')}
                  </p>
                </div>
                
                {index < ACCOUNT_CREATION_STEPS.length - 1 && (
                  <div className={`flex-1 h-1 mx-1 ${isComplete ? 'bg-green-500' : 'bg-gray-300'}`} />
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
              <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-700">STEP</th>
              <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-700">RESPONSIBLE</th>
              <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-700">STATUS</th>
              <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-700">TIME ELAPSED</th>
            </tr>
          </thead>
          <tbody>
            {ACCOUNT_CREATION_STEPS.map((step, index) => {
              const stepData = workflow.steps[step.step];
              const isActive = workflow.currentStep === step.step;
              
              return (
                <tr 
                  key={step.step}
                  className={`
                    ${isActive ? 'bg-blue-50 font-medium' : ''}
                    ${index % 2 === 0 && !isActive ? 'bg-gray-50' : ''}
                    hover:bg-blue-100 transition-colors
                  `}
                >
                  <td className="border border-gray-300 px-4 py-3">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(stepData.status)}
                      <div>
                        <div className="font-medium text-gray-800">
                          {step.stepNumber}. {step.label.toUpperCase()}
                        </div>
                        {isActive && (
                          <div className="text-xs text-blue-600 mt-1">← Current Step</div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-700">{getResponsibleRole(step.responsible)}</span>
                    </div>
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    {getStatusText(stepData.status)}
                  </td>
                  <td className="border border-gray-300 px-4 py-3 text-gray-700">
                    {formatTimeElapsed(stepData.timeElapsed)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Estimated Completion */}
      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center gap-2 text-gray-600">
          <Calendar className="w-5 h-5" />
          <span className="font-semibold">Estimated Completion:</span>
          <span className="text-blue-600 font-bold">{workflow.estimatedCompletion}</span>
        </div>
        
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
          View Full Timeline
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

export default AccountCreationStatusBoard;
