import React, { useState } from 'react';
import { CheckCircle, Target, Users, DollarSign, Shield, BarChart3, ChevronDown } from 'lucide-react';

interface PartnerActionsBarProps {
  onActionClick: (action: string) => void;
  pendingApprovals: number;
  qualityIssues: number;
  complianceAlerts: number;
}

export const PartnerActionsBar: React.FC<PartnerActionsBarProps> = ({
  onActionClick,
  pendingApprovals,
  qualityIssues,
  complianceAlerts,
}) => {
  const [hoveredAction, setHoveredAction] = useState<string | null>(null);

  const actions = [
    {
      id: 'final-signoff',
      label: 'Final Sign-Off',
      icon: CheckCircle,
      color: 'bg-green-600 hover:bg-green-700',
      badge: pendingApprovals,
      submenu: [
        { label: 'ABC Corp - Q4 2025 Audit', count: 1, urgent: true },
        { label: 'XYZ Ltd - Annual Audit', count: 1, urgent: false },
        { label: 'TechStar - Internal Controls', count: 1, urgent: true },
      ],
    },
    {
      id: 'review-quality',
      label: 'Review Quality',
      icon: Target,
      color: 'bg-blue-600 hover:bg-blue-700',
      badge: qualityIssues,
      submenu: [
        { label: 'Tax department below threshold', urgent: true },
        { label: '2 auditors need retraining', urgent: false },
        { label: 'Standards implementation delayed', urgent: false },
      ],
    },
    {
      id: 'team-overview',
      label: 'Team Overview',
      icon: Users,
      color: 'bg-purple-600 hover:bg-purple-700',
      submenu: [
        { label: 'Team Utilization: 82%', urgent: false },
        { label: 'Performance Ratings', urgent: false },
        { label: 'Capacity Planning', urgent: false },
      ],
    },
    {
      id: 'financials',
      label: 'Financials',
      icon: DollarSign,
      color: 'bg-orange-600 hover:bg-orange-700',
      submenu: [
        { label: 'Revenue: $2.4M / $2.5M', urgent: false },
        { label: 'Profit Margin: 32%', urgent: false },
        { label: 'Collection Period: 45 days', urgent: false },
      ],
    },
    {
      id: 'compliance-check',
      label: 'Compliance Check',
      icon: Shield,
      color: 'bg-red-600 hover:bg-red-700',
      badge: complianceAlerts,
      submenu: [
        { label: 'License Management', urgent: false },
        { label: 'Insurance Status', urgent: false },
        { label: 'Regulatory Compliance', urgent: complianceAlerts > 0 },
      ],
    },
    {
      id: 'firm-analytics',
      label: 'Firm Analytics',
      icon: BarChart3,
      color: 'bg-indigo-600 hover:bg-indigo-700',
      submenu: [
        { label: 'Revenue Trends', urgent: false },
        { label: 'Client Profitability', urgent: false },
        { label: 'Export Reports', urgent: false },
      ],
    },
  ];

  return (
    <div className="bg-white border-b-4 border-primary-600 shadow-lg sticky top-0 z-40">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-gray-900">Partner Actions</h3>
          <div className="text-sm text-gray-600">Quick access to critical functions</div>
        </div>

        <div className="flex gap-3 flex-wrap">
          {actions.map((action) => {
            const Icon = action.icon;
            const isHovered = hoveredAction === action.id;

            return (
              <div key={action.id} className="relative">
                <button
                  onClick={() => onActionClick(action.id)}
                  onMouseEnter={() => setHoveredAction(action.id)}
                  onMouseLeave={() => setHoveredAction(null)}
                  className={`${action.color} text-white px-6 py-3 rounded-lg transition-all font-semibold flex items-center gap-2 shadow-md hover:shadow-xl transform hover:-translate-y-0.5`}
                >
                  <Icon className="w-5 h-5" />
                  {action.label}
                  {action.badge !== undefined && action.badge > 0 && (
                    <span className="px-2 py-1 bg-white text-red-600 rounded-full text-xs font-bold">
                      {action.badge}
                    </span>
                  )}
                  <ChevronDown className="w-4 h-4 ml-1" />
                </button>

                {/* Hover Menu */}
                {isHovered && action.submenu && (
                  <div
                    className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-2xl border-2 border-gray-200 z-50"
                    onMouseEnter={() => setHoveredAction(action.id)}
                    onMouseLeave={() => setHoveredAction(null)}
                  >
                    <div className="p-3">
                      <div className="text-sm font-bold text-gray-700 mb-2 border-b pb-2">
                        {action.label}
                      </div>
                      <div className="space-y-1">
                        {action.submenu.map((item, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              onActionClick(action.id);
                              setHoveredAction(null);
                            }}
                            className={`w-full text-left px-3 py-2 rounded hover:bg-gray-100 transition-colors flex items-center justify-between ${
                              item.urgent ? 'bg-red-50' : ''
                            }`}
                          >
                            <span className={`text-sm ${item.urgent ? 'font-semibold text-red-700' : 'text-gray-700'}`}>
                              {item.label}
                            </span>
                            {item.urgent && (
                              <span className="text-xs bg-red-500 text-white px-2 py-1 rounded-full font-bold">
                                URGENT
                              </span>
                            )}
                            {item.count !== undefined && (
                              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-semibold">
                                {item.count}
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
