import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { 
  WorkflowTask, 
  AuditProject, 
  WorkflowUser, 
  WorkflowAction,
  WorkflowAttachment,
  ClientRequest,
  DEFAULT_PROJECT_FOLDERS
} from '../types/workflow';
import { useAuth } from './AuthContext';
import { authService } from '../services/authService';

interface WorkflowContextType {
  currentUser: WorkflowUser | null;
  currentProject: AuditProject | null;
  tasks: WorkflowTask[];
  clientRequests: ClientRequest[];
  
  // Actions
  assignTask: (task: Omit<WorkflowTask, 'id' | 'createdAt' | 'timeSpent' | 'attachments' | 'comments'>) => void;
  assignSubtask: (parentTaskId: string, subtask: Omit<WorkflowTask, 'id' | 'createdAt' | 'timeSpent' | 'attachments' | 'comments' | 'parentTaskId'>) => void;
  startTask: (taskId: string) => void;
  submitTask: (taskId: string, attachments: WorkflowAttachment[], notes?: string) => void;
  submitToIncharge: (taskId: string, notes?: string) => void;
  submitToManager: (taskId: string, notes?: string) => void;
  submitToPartner: (taskId: string, notes?: string) => void;
  reviewTask: (taskId: string, approved: boolean, reviewNotes: string, reviewerLevel: 'job-incharge' | 'manager' | 'partner') => void;
  uploadDocument: (folderId: string, file: File) => void;
  requestClientDocument: (request: Omit<ClientRequest, 'id' | 'documents' | 'messages'>) => void;
  clientUploadDocument: (requestId: string, file: File) => void;
  
  // Helpers
  getTasksByUser: (userId: string) => WorkflowTask[];
  getTasksForReview: (userId: string, level: 'job-incharge' | 'manager' | 'partner') => WorkflowTask[];
  getSubtasks: (parentTaskId: string) => WorkflowTask[];
  getClientRequests: (clientId: string) => ClientRequest[];
  canAccessFolder: (folderId: string, userId: string) => boolean;
}

const WorkflowContext = createContext<WorkflowContextType | undefined>(undefined);

export const WorkflowProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Mock current user - in real app, this comes from auth
  const [currentUser] = useState<WorkflowUser>({
    id: 'user-1',
    name: 'Sarah Johnson',
    email: 'sarah@audit.com',
    role: 'team-member',
    avatar: 'SJ'
  });

  // Mock project
  const [currentProject] = useState<AuditProject>({
    id: 'project-1',
    name: 'ABC Corp Q4 2024 Audit',
    client: {
      id: 'client-1',
      name: 'John Smith',
      email: 'john@abccorp.com',
      role: 'client',
      avatar: 'JS'
    },
    manager: {
      id: 'manager-1',
      name: 'Michael Chen',
      email: 'michael@audit.com',
      role: 'manager',
      avatar: 'MC'
    },
    partner: {
      id: 'partner-1',
      name: 'Robert Davis',
      email: 'robert@audit.com',
      role: 'partner',
      avatar: 'RD'
    },
    team: [
      currentUser,
      {
        id: 'user-2',
        name: 'Emily Davis',
        email: 'emily@audit.com',
        role: 'team-member',
        avatar: 'ED'
      }
    ],
    status: 'fieldwork',
    startDate: new Date('2024-10-01'),
    endDate: new Date('2024-12-31'),
    progress: 45,
    folders: DEFAULT_PROJECT_FOLDERS.map((folder, index) => ({
      ...folder,
      id: `folder-${index + 1}`
    })),
    tasks: [],
    budget: {
      estimated: 500000,
      actual: 225000,
      variance: -275000,
      hoursByRole: {
        'client': 5,
        'team-member': 200,
        'job-incharge': 80,
        'manager': 60,
        'partner': 15
      },
      realization: 82
    },
    riskAssessment: 'medium',
    clientSatisfaction: 4.5
  });

  const [tasks, setTasks] = useState<WorkflowTask[]>([
    {
      id: 'task-1',
      title: 'Review Cash & Bank Reconciliations',
      description: 'Perform detailed review of all bank reconciliations for Q4',
      auditArea: 'Cash & Bank',
      assignedTo: currentUser,
      assignedBy: currentProject.manager,
      status: 'assigned',
      priority: 'high',
      dueDate: new Date('2024-12-25'),
      createdAt: new Date('2024-12-20'),
      timeSpent: 0,
      estimatedTime: 480,
      attachments: [],
      comments: [],
      revisionHistory: [],
      isBlocking: false,
      dependencies: [],
      folderId: 'folder-2'
    }
  ]);

  const [clientRequests, setClientRequests] = useState<ClientRequest[]>([
    {
      id: 'request-1',
      title: 'Q4 Bank Statements',
      description: 'Please upload all bank statements for October-December 2024',
      dueDate: new Date('2024-12-24'),
      status: 'pending',
      requestedBy: currentProject.manager,
      documents: [],
      messages: []
    }
  ]);

  // Assign Task (Manager creates main task and assigns to Job Incharge)
  const assignTask = useCallback((taskData: Omit<WorkflowTask, 'id' | 'createdAt' | 'timeSpent' | 'attachments' | 'comments'>) => {
    const newTask: WorkflowTask = {
      ...taskData,
      id: `task-${Date.now()}`,
      createdAt: new Date(),
      timeSpent: 0,
      attachments: [],
      comments: [],
      reviewChain: []
    };
    setTasks(prev => [...prev, newTask]);
    
    console.log(`Task assigned to ${taskData.assignedTo.name} (${taskData.assignedTo.role})`);
  }, []);

  // Assign Subtask (Job Incharge breaks task into subtasks for team members)
  const assignSubtask = useCallback((parentTaskId: string, subtaskData: Omit<WorkflowTask, 'id' | 'createdAt' | 'timeSpent' | 'attachments' | 'comments' | 'parentTaskId'>) => {
    const parentTask = tasks.find(t => t.id === parentTaskId);
    if (!parentTask) return;

    const subtask: WorkflowTask = {
      ...subtaskData,
      id: `subtask-${Date.now()}`,
      parentTaskId,
      jobIncharge: parentTask.assignedTo, // Job Incharge who created this subtask
      createdAt: new Date(),
      timeSpent: 0,
      attachments: [],
      comments: [],
      reviewChain: []
    };
    
    setTasks(prev => [...prev, subtask]);
    console.log(`Subtask created under ${parentTaskId} and assigned to ${subtaskData.assignedTo.name}`);
  }, [tasks]);

  // Start Task (Team member action)
  const startTask = useCallback((taskId: string) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, status: 'in-progress', startedAt: new Date() }
        : task
    ));
  }, []);

  // Submit to Job Incharge (Team member submits work)
  const submitToIncharge = useCallback((taskId: string, notes?: string) => {
    setTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const updatedReviewChain = [
          ...(task.reviewChain || []),
          {
            level: 'team-member' as const,
            reviewer: currentUser!,
            status: 'approved' as const,
            reviewedAt: new Date(),
            notes: notes || 'Work completed'
          }
        ];
        
        return { 
          ...task, 
          status: 'submitted-to-incharge', 
          submittedAt: new Date(),
          reviewChain: updatedReviewChain,
          comments: notes ? [...task.comments, {
            id: `comment-${Date.now()}`,
            text: notes,
            author: currentUser!,
            createdAt: new Date(),
            isInternal: false
          }] : task.comments
        };
      }
      return task;
    }));
    
    console.log(`Task ${taskId} submitted to Job Incharge for review`);
  }, [currentUser]);

  // Submit to Manager (Job Incharge reviews and forwards)
  const submitToManager = useCallback((taskId: string, notes?: string) => {
    setTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const updatedReviewChain = [
          ...(task.reviewChain || []),
          {
            level: 'job-incharge' as const,
            reviewer: currentUser!,
            status: 'approved' as const,
            reviewedAt: new Date(),
            notes: notes || 'Reviewed and approved'
          }
        ];
        
        return { 
          ...task, 
          status: 'submitted-to-manager', 
          reviewChain: updatedReviewChain
        };
      }
      return task;
    }));
    
    console.log(`Task ${taskId} submitted to Manager for review`);
  }, [currentUser]);

  // Submit to Partner (Manager reviews and forwards)
  const submitToPartner = useCallback((taskId: string, notes?: string) => {
    setTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const updatedReviewChain = [
          ...(task.reviewChain || []),
          {
            level: 'manager' as const,
            reviewer: currentUser!,
            status: 'approved' as const,
            reviewedAt: new Date(),
            notes: notes || 'Manager approved'
          }
        ];
        
        return { 
          ...task, 
          status: 'submitted-to-partner', 
          reviewChain: updatedReviewChain
        };
      }
      return task;
    }));
    
    console.log(`Task ${taskId} submitted to Partner for final approval`);
  }, [currentUser]);

  // Submit Task (Legacy - for backward compatibility)
  const submitTask = useCallback((taskId: string, attachments: WorkflowAttachment[], notes?: string) => {
    submitToIncharge(taskId, notes);
  }, [submitToIncharge]);

  // Review Task (Multi-level review)
  const reviewTask = useCallback((taskId: string, approved: boolean, reviewNotes: string, reviewerLevel: 'job-incharge' | 'manager' | 'partner') => {
    setTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const updatedReviewChain = [
          ...(task.reviewChain || []),
          {
            level: reviewerLevel,
            reviewer: currentUser!,
            status: approved ? 'approved' as const : 'rejected' as const,
            reviewedAt: new Date(),
            notes: reviewNotes
          }
        ];

        let newStatus: typeof task.status;
        if (!approved) {
          newStatus = 'revision-requested';
        } else {
          // Move to next level or complete
          if (reviewerLevel === 'job-incharge') {
            newStatus = 'submitted-to-manager';
          } else if (reviewerLevel === 'manager') {
            newStatus = 'submitted-to-partner';
          } else {
            newStatus = 'approved';
          }
        }

        return { 
          ...task, 
          status: newStatus,
          reviewedAt: new Date(),
          reviewedBy: currentUser!,
          reviewNotes: reviewNotes,
          approvedAt: approved && reviewerLevel === 'partner' ? new Date() : task.approvedAt,
          reviewChain: updatedReviewChain,
          comments: [...task.comments, {
            id: `comment-${Date.now()}`,
            text: `Review: ${reviewNotes}`,
            author: currentUser!,
            createdAt: new Date(),
            isInternal: true
          }]
        };
      }
      return task;
    }));
    
    console.log(`Task ${taskId} ${approved ? 'approved' : 'rejected'} by ${reviewerLevel}`);
  }, [currentUser]);

  // Upload Document
  const uploadDocument = useCallback((folderId: string, file: File) => {
    // TODO: Implement actual file upload
    console.log(`Uploading ${file.name} to folder ${folderId}`);
  }, []);

  // Request Client Document (Manager action)
  const requestClientDocument = useCallback((requestData: Omit<ClientRequest, 'id' | 'documents' | 'messages'>) => {
    const newRequest: ClientRequest = {
      ...requestData,
      id: `request-${Date.now()}`,
      documents: [],
      messages: []
    };
    setClientRequests(prev => [...prev, newRequest]);
    
    // TODO: Send notification to client
    console.log(`Document request sent to client`);
  }, []);

  // Client Upload Document
  const clientUploadDocument = useCallback((requestId: string, file: File) => {
    // TODO: Implement actual file upload
    console.log(`Client uploading ${file.name} for request ${requestId}`);
    
    setClientRequests(prev => prev.map(req => 
      req.id === requestId 
        ? { ...req, status: 'uploaded' as const }
        : req
    ));
  }, []);

  // Helper: Get tasks by user
  const getTasksByUser = useCallback((userId: string) => {
    return tasks.filter(task => task.assignedTo.id === userId && !task.parentTaskId);
  }, [tasks]);

  // Helper: Get tasks for review (based on level)
  const getTasksForReview = useCallback((userId: string, level: 'job-incharge' | 'manager' | 'partner') => {
    const statusMap = {
      'job-incharge': 'submitted-to-incharge',
      'manager': 'submitted-to-manager',
      'partner': 'submitted-to-partner'
    };
    
    return tasks.filter(task => 
      task.status === statusMap[level]
    );
  }, [tasks]);

  // Helper: Get subtasks of a parent task
  const getSubtasks = useCallback((parentTaskId: string) => {
    return tasks.filter(task => task.parentTaskId === parentTaskId);
  }, [tasks]);

  // Helper: Get client requests
  const getClientRequests = useCallback((clientId: string) => {
    return clientRequests;
  }, [clientRequests]);

  // Helper: Check folder permissions
  const canAccessFolder = useCallback((folderId: string, userId: string) => {
    const folder = currentProject.folders.find(f => f.id === folderId);
    if (!folder) return false;
    
    const user = [currentProject.client, currentProject.manager, ...currentProject.team]
      .find(u => u.id === userId);
    if (!user) return false;
    
    const role = user.role;
    if (role === 'partner') return true;
    if (role === 'manager') return folder.permissions.manager.canView;
    if (role === 'team-member') return folder.permissions.teamMember.canView;
    if (role === 'client') return folder.permissions.client.canView;
    
    return false;
  }, [currentProject]);

  const value: WorkflowContextType = {
    currentUser,
    currentProject,
    tasks,
    clientRequests,
    assignTask,
    assignSubtask,
    startTask,
    submitTask,
    submitToIncharge,
    submitToManager,
    submitToPartner,
    reviewTask,
    uploadDocument,
    requestClientDocument,
    clientUploadDocument,
    getTasksByUser,
    getTasksForReview,
    getSubtasks,
    getClientRequests,
    canAccessFolder
  };

  return (
    <WorkflowContext.Provider value={value}>
      {children}
    </WorkflowContext.Provider>
  );
};

export const useWorkflow = () => {
  const context = useContext(WorkflowContext);
  if (!context) {
    throw new Error('useWorkflow must be used within WorkflowProvider');
  }
  return context;
};
