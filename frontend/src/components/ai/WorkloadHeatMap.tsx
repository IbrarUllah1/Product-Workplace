import React, { useState, useMemo } from 'react';
import { Users, Clock, AlertTriangle, TrendingUp, Settings, Target, Zap, Award, BookOpen, UserCheck } from 'lucide-react';

// Workload Types
export interface TeamMember {
  id: string;
  name: string;
  role: 'partner' | 'manager' | 'senior' | 'staff' | 'intern';
  email: string;
  skills: string[];
  certifications: string[];
  currentWorkload: number; // 0-100 percentage
  capacity: number; // hours per week
  hoursAllocated: number;
  hoursAvailable: number;
  activeProjects: number;
  utilizationRate: number; // percentage
  expertiseLevel: number; // 1-5
  performanceScore: number; // 0-100
  burnoutRisk: 'low' | 'medium' | 'high' | 'critical';
  availabilityStatus: 'available' | 'partially-available' | 'at-capacity' | 'overloaded';
}

export interface Task {
  id: string;
  title: string;
  projectId: string;
  projectName: string;
  estimatedHours: number;
  requiredSkills: string[];
  priority: 'critical' | 'high' | 'medium' | 'low';
  deadline: string;
  complexity: 'simple' | 'moderate' | 'complex';
  status: 'unassigned' | 'assigned' | 'in-progress' | 'completed';
  assignedTo?: string;
  suggestedAssignees?: string[]; // AI-suggested based on skills
}

export interface SkillGap {
  skill: string;
  currentDemand: number;
  availableExperts: number;
  gapSeverity: 'critical' | 'high' | 'medium' | 'low';
  trainingRecommendation: string;
  suggestedTrainees: string[];
}

export interface WorkloadHeatMapProps {
  teamMembers: TeamMember[];
  tasks: Task[];
  onAssignTask?: (taskId: string, memberId: string) => void;
  onRequestTraining?: (memberId: string, skill: string) => void;
}

export const WorkloadHeatMap: React.FC<WorkloadHeatMapProps> = ({
  teamMembers,
  tasks,
  onAssignTask,
  onRequestTraining
}) => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [viewMode, setViewMode] = useState<'heatmap' | 'skills' | 'tasks'>('heatmap');
  const [skillFilter, setSkillFilter] = useState<string>('all');

  // Calculate team statistics
  const teamStats = useMemo(() => {
    const totalMembers = teamMembers.length;
    const avgUtilization = teamMembers.reduce((sum, m) => sum + m.utilizationRate, 0) / totalMembers;
    const overloaded = teamMembers.filter(m => m.burnoutRisk === 'high' || m.burnoutRisk === 'critical').length;
    const underutilized = teamMembers.filter(m => m.utilizationRate < 60).length;
    const unassignedTasks = tasks.filter(t => t.status === 'unassigned').length;
    const totalCapacity = teamMembers.reduce((sum, m) => sum + m.hoursAvailable, 0);

    return {
      totalMembers,
      avgUtilization: Math.round(avgUtilization),
      overloaded,
      underutilized,
      unassignedTasks,
      totalCapacity: Math.round(totalCapacity)
    };
  }, [teamMembers, tasks]);

  // Identify skill gaps
  const skillGaps = useMemo(() => {
    const allSkills = new Set<string>();
    tasks.forEach(t => t.requiredSkills.forEach(s => allSkills.add(s)));
    
    const gaps: SkillGap[] = [];
    
    allSkills.forEach(skill => {
      const demandCount = tasks.filter(t => 
        t.requiredSkills.includes(skill) && t.status === 'unassigned'
      ).length;
      
      const experts = teamMembers.filter(m => 
        m.skills.includes(skill) && m.expertiseLevel >= 4
      ).length;
      
      if (demandCount > 0 && experts < 2) {
        gaps.push({
          skill,
          currentDemand: demandCount,
          availableExperts: experts,
          gapSeverity: experts === 0 ? 'critical' : demandCount > 5 ? 'high' : 'medium',
          trainingRecommendation: `Train ${3 - experts} more team members in ${skill}`,
          suggestedTrainees: teamMembers
            .filter(m => !m.skills.includes(skill) && m.availabilityStatus === 'available')
            .slice(0, 3)
            .map(m => m.id)
        });
      }
    });
    
    return gaps.sort((a, b) => {
      const severityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
      return severityOrder[b.gapSeverity] - severityOrder[a.gapSeverity];
    });
  }, [teamMembers, tasks]);

  // Get workload color
  const getWorkloadColor = (workload: number) => {
    if (workload >= 90) return 'bg-red-600';
    if (workload >= 75) return 'bg-orange-500';
    if (workload >= 60) return 'bg-yellow-500';
    if (workload >= 40) return 'bg-green-500';
    return 'bg-blue-500';
  };

  // Get workload intensity for heat map
  const getWorkloadIntensity = (workload: number) => {
    if (workload >= 90) return 'bg-red-600 text-white';
    if (workload >= 80) return 'bg-red-500 text-white';
    if (workload >= 70) return 'bg-orange-500 text-white';
    if (workload >= 60) return 'bg-yellow-500 text-gray-900';
    if (workload >= 40) return 'bg-green-500 text-white';
    if (workload >= 20) return 'bg-blue-500 text-white';
    return 'bg-gray-300 text-gray-700';
  };

  // Get burnout risk badge
  const getBurnoutBadge = (risk: TeamMember['burnoutRisk']) => {
    switch (risk) {
      case 'critical': return 'bg-red-600 text-white';
      case 'high': return 'bg-orange-600 text-white';
      case 'medium': return 'bg-yellow-600 text-white';
      case 'low': return 'bg-green-600 text-white';
    }
  };

  // Get role badge color
  const getRoleBadge = (role: TeamMember['role']) => {
    switch (role) {
      case 'partner': return 'bg-purple-600 text-white';
      case 'manager': return 'bg-blue-600 text-white';
      case 'senior': return 'bg-indigo-600 text-white';
      case 'staff': return 'bg-gray-600 text-white';
      case 'intern': return 'bg-gray-400 text-white';
    }
  };

  // AI-powered task assignment suggestion
  const getSuggestedAssignee = (task: Task): TeamMember | null => {
    const eligible = teamMembers.filter(m => 
      m.availabilityStatus !== 'overloaded' &&
      task.requiredSkills.every(skill => m.skills.includes(skill)) &&
      m.hoursAvailable >= task.estimatedHours
    );

    if (eligible.length === 0) return null;

    // Score based on availability, skill match, and performance
    return eligible.sort((a, b) => {
      const scoreA = (100 - a.currentWorkload) + a.performanceScore + (a.expertiseLevel * 10);
      const scoreB = (100 - b.currentWorkload) + b.performanceScore + (b.expertiseLevel * 10);
      return scoreB - scoreA;
    })[0];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Audit Resource Manager</h2>
            <p className="text-sm text-gray-600 mt-1">
              Optimize team workload and skill allocation
            </p>
          </div>
          <Users className="h-8 w-8 text-blue-600" />
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-6 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center justify-between">
              <Users className="h-5 w-5 text-blue-600" />
              <span className="text-2xl font-bold text-blue-600">{teamStats.totalMembers}</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Team Members</div>
          </div>

          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="flex items-center justify-between">
              <TrendingUp className="h-5 w-5 text-green-600" />
              <span className="text-2xl font-bold text-green-600">{teamStats.avgUtilization}%</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Avg Utilization</div>
          </div>

          <div className="bg-red-50 rounded-lg p-4 border border-red-200">
            <div className="flex items-center justify-between">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <span className="text-2xl font-bold text-red-600">{teamStats.overloaded}</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Overloaded</div>
          </div>

          <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
            <div className="flex items-center justify-between">
              <Target className="h-5 w-5 text-yellow-600" />
              <span className="text-2xl font-bold text-yellow-600">{teamStats.underutilized}</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Underutilized</div>
          </div>

          <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
            <div className="flex items-center justify-between">
              <Zap className="h-5 w-5 text-purple-600" />
              <span className="text-2xl font-bold text-purple-600">{teamStats.unassignedTasks}</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Unassigned</div>
          </div>

          <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
            <div className="flex items-center justify-between">
              <Clock className="h-5 w-5 text-indigo-600" />
              <span className="text-2xl font-bold text-indigo-600">{teamStats.totalCapacity}h</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">Available</div>
          </div>
        </div>
      </div>

      {/* View Mode Toggle */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode('heatmap')}
            className={`px-4 py-2 rounded-lg font-medium ${
              viewMode === 'heatmap'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Workload Heat Map
          </button>
          <button
            onClick={() => setViewMode('skills')}
            className={`px-4 py-2 rounded-lg font-medium ${
              viewMode === 'skills'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Skills Matrix
          </button>
          <button
            onClick={() => setViewMode('tasks')}
            className={`px-4 py-2 rounded-lg font-medium ${
              viewMode === 'tasks'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            AI Task Assignment
          </button>
        </div>
      </div>

      {/* Workload Heat Map View */}
      {viewMode === 'heatmap' && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Team Workload Visualization</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {teamMembers.map((member) => (
                <div
                  key={member.id}
                  onClick={() => setSelectedMember(member)}
                  className={`rounded-lg p-4 cursor-pointer border-2 transition-all ${getWorkloadIntensity(member.currentWorkload)} hover:scale-105`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="font-semibold">{member.name}</div>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${getRoleBadge(member.role)}`}>
                        {member.role}
                      </span>
                    </div>
                    <div className="text-2xl font-bold">
                      {member.currentWorkload}%
                    </div>
                  </div>
                  
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="opacity-80">Projects:</span>
                      <span className="font-medium">{member.activeProjects}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="opacity-80">Available:</span>
                      <span className="font-medium">{member.hoursAvailable}h</span>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-white border-opacity-30">
                    <span className={`text-xs px-2 py-1 rounded ${getBurnoutBadge(member.burnoutRisk)}`}>
                      {member.burnoutRisk} risk
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Color Legend */}
          <div className="px-6 py-4 bg-gray-50 border-t">
            <div className="flex items-center justify-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-red-600 rounded"></div>
                <span>Overloaded (90%+)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-orange-500 rounded"></div>
                <span>High (75-89%)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                <span>Optimal (60-74%)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span>Available (40-59%)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                <span>Low (20-39%)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Skills Matrix View */}
      {viewMode === 'skills' && (
        <div className="space-y-6">
          {/* Skill Gaps Alert */}
          {skillGaps.length > 0 && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-6 w-6 text-orange-600 mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Skill Gaps Detected ({skillGaps.length})
                  </h3>
                  <div className="space-y-3">
                    {skillGaps.map((gap, index) => (
                      <div key={index} className="bg-white rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <span className="font-medium text-gray-900">{gap.skill}</span>
                              <span className={`text-xs px-2 py-0.5 rounded ${
                                gap.gapSeverity === 'critical' ? 'bg-red-600 text-white' :
                                gap.gapSeverity === 'high' ? 'bg-orange-600 text-white' :
                                'bg-yellow-600 text-white'
                              }`}>
                                {gap.gapSeverity}
                              </span>
                            </div>
                            <div className="text-sm text-gray-600 mt-1">
                              {gap.currentDemand} tasks need this skill • Only {gap.availableExperts} expert(s) available
                            </div>
                            <div className="text-sm text-blue-600 mt-2">
                              💡 {gap.trainingRecommendation}
                            </div>
                          </div>
                          <button
                            onClick={() => onRequestTraining?.(gap.suggestedTrainees[0], gap.skill)}
                            className="ml-4 px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
                          >
                            Request Training
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Skills Matrix Table */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Team Skills Inventory</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Team Member</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Skills</th>
                      <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Expertise</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Certifications</th>
                      <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {teamMembers.map((member) => (
                      <tr key={member.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium text-gray-900">{member.name}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-1 rounded ${getRoleBadge(member.role)}`}>
                            {member.role}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-1">
                            {member.skills.slice(0, 4).map((skill, i) => (
                              <span key={i} className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded">
                                {skill}
                              </span>
                            ))}
                            {member.skills.length > 4 && (
                              <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                                +{member.skills.length - 4} more
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center justify-center">
                            <Award className="h-4 w-4 text-yellow-500 mr-1" />
                            <span className="font-medium">{member.expertiseLevel}/5</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-1">
                            {member.certifications.map((cert, i) => (
                              <span key={i} className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded">
                                {cert}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <button className="text-blue-600 hover:text-blue-800 text-sm">
                            <BookOpen className="h-4 w-4 inline mr-1" />
                            Add Skill
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AI Task Assignment View */}
      {viewMode === 'tasks' && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              AI-Powered Task Assignment ({tasks.filter(t => t.status === 'unassigned').length} Unassigned)
            </h3>
            <div className="space-y-3">
              {tasks.filter(t => t.status === 'unassigned').map((task) => {
                const suggested = getSuggestedAssignee(task);
                return (
                  <div key={task.id} className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h4 className="font-medium text-gray-900">{task.title}</h4>
                          <span className={`text-xs px-2 py-0.5 rounded ${
                            task.priority === 'critical' ? 'bg-red-600 text-white' :
                            task.priority === 'high' ? 'bg-orange-600 text-white' :
                            task.priority === 'medium' ? 'bg-yellow-600 text-white' :
                            'bg-gray-600 text-white'
                          }`}>
                            {task.priority}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <div>📁 {task.projectName}</div>
                          <div>⏱️ {task.estimatedHours} hours • 📅 Due: {new Date(task.deadline).toLocaleDateString()}</div>
                          <div className="flex items-center space-x-1">
                            <span>Required skills:</span>
                            {task.requiredSkills.map((skill, i) => (
                              <span key={i} className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        {suggested && (
                          <div className="mt-3 bg-green-50 border border-green-200 rounded p-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <UserCheck className="h-5 w-5 text-green-600" />
                                <div>
                                  <div className="text-sm font-medium text-gray-900">
                                    AI Suggestion: {suggested.name}
                                  </div>
                                  <div className="text-xs text-gray-600">
                                    {suggested.hoursAvailable}h available • {suggested.performanceScore} performance score
                                  </div>
                                </div>
                              </div>
                              <button
                                onClick={() => onAssignTask?.(task.id, suggested.id)}
                                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
                              >
                                Assign
                              </button>
                            </div>
                          </div>
                        )}
                        {!suggested && (
                          <div className="mt-3 bg-orange-50 border border-orange-200 rounded p-3 text-sm text-orange-800">
                            ⚠️ No team member has required skills and availability. Consider training or external resources.
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Selected Member Detail Modal */}
      {selectedMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedMember.name}</h3>
                  <span className={`text-xs px-3 py-1 rounded ${getRoleBadge(selectedMember.role)}`}>
                    {selectedMember.role}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedMember(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="text-2xl">×</span>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Workload Overview */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Workload Overview</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600">Current Workload</div>
                    <div className={`text-3xl font-bold ${selectedMember.currentWorkload >= 80 ? 'text-red-600' : 'text-green-600'}`}>
                      {selectedMember.currentWorkload}%
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600">Hours Available</div>
                    <div className="text-3xl font-bold text-blue-600">{selectedMember.hoursAvailable}h</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600">Active Projects</div>
                    <div className="text-3xl font-bold text-purple-600">{selectedMember.activeProjects}</div>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Skills & Certifications</h4>
                <div className="space-y-3">
                  <div>
                    <div className="text-sm text-gray-600 mb-2">Skills:</div>
                    <div className="flex flex-wrap gap-2">
                      {selectedMember.skills.map((skill, i) => (
                        <span key={i} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 mb-2">Certifications:</div>
                    <div className="flex flex-wrap gap-2">
                      {selectedMember.certifications.map((cert, i) => (
                        <span key={i} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Performance & Risk */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Performance Score</h4>
                  <div className="flex items-center space-x-3">
                    <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-600"
                        style={{ width: `${selectedMember.performanceScore}%` }}
                      ></div>
                    </div>
                    <span className="font-bold">{selectedMember.performanceScore}</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Burnout Risk</h4>
                  <span className={`px-4 py-2 rounded text-sm font-medium ${getBurnoutBadge(selectedMember.burnoutRisk)}`}>
                    {selectedMember.burnoutRisk.toUpperCase()} RISK
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkloadHeatMap;
