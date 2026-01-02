import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight, Plus, Search } from 'lucide-react';
import { mockWorkspaces, auditPhases, views } from '../data/mockData';

const WorkspaceSidebar: React.FC = () => {
  const location = useLocation();
  const [activeWorkspace, setActiveWorkspace] = useState(mockWorkspaces[0]);
  const [expandedPhases, setExpandedPhases] = useState<string[]>(['planning', 'fieldwork']);

  const togglePhase = (phaseId: string) => {
    setExpandedPhases(prev =>
      prev.includes(phaseId)
        ? prev.filter(id => id !== phaseId)
        : [...prev, phaseId]
    );
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Workspace Switcher */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Workspace
          </h2>
          <button className="text-gray-400 hover:text-gray-600">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <div className="relative">
          <button className="w-full flex items-center space-x-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded-lg">
            <span className="text-xl">{activeWorkspace.icon}</span>
            <span className="flex-1 text-left text-sm font-medium text-gray-900 truncate">
              {activeWorkspace.name}
            </span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="px-4 py-3 border-b border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-audit-500"
          />
        </div>
      </div>

      {/* Views */}
      <div className="px-4 py-3 border-b border-gray-200">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Pages
        </h3>
        <div className="space-y-1">
          {views.map((view) => (
            <Link
              key={view.id}
              to={view.path}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm ${
                location.pathname === view.path
                  ? 'bg-audit-50 text-audit-700 font-medium'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span>{view.icon}</span>
              <span>{view.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Audit Phases */}
      <div className="flex-1 overflow-auto px-4 py-3">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Audit Phases
        </h3>
        <div className="space-y-1">
          {auditPhases.map((phase) => (
            <div key={phase.id}>
              <button
                onClick={() => togglePhase(phase.id)}
                className="w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50"
              >
                {expandedPhases.includes(phase.id) ? (
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                )}
                <span>{phase.icon}</span>
                <span className="flex-1 text-left">{phase.name}</span>
                <span className="text-xs text-gray-500">3</span>
              </button>
              
              {expandedPhases.includes(phase.id) && (
                <div className="ml-8 mt-1 space-y-1">
                  <div className="px-3 py-1.5 text-sm text-gray-600 hover:text-audit-600 cursor-pointer rounded">
                    Risk Assessment
                  </div>
                  <div className="px-3 py-1.5 text-sm text-gray-600 hover:text-audit-600 cursor-pointer rounded">
                    Control Testing
                  </div>
                  <div className="px-3 py-1.5 text-sm text-gray-600 hover:text-audit-600 cursor-pointer rounded">
                    Documentation
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-gray-200">
        <button className="w-full px-3 py-2 text-sm font-medium text-audit-600 bg-audit-50 hover:bg-audit-100 rounded-lg flex items-center justify-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </button>
      </div>
    </aside>
  );
};

export default WorkspaceSidebar;
