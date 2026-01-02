import React, { useState, useMemo } from 'react';
import { Search, Plus, FileText, TrendingUp, Edit, Copy, Trash2, Clock, CheckCircle } from 'lucide-react';
import { RequestTemplate } from '../../types/clientRequest';

// Mock templates data
const defaultTemplates: RequestTemplate[] = [
  {
    id: '1',
    name: 'Financial Audit - Full Package',
    description: 'Complete financial statement audit documentation package',
    category: 'Financial',
    items: [
      {
        id: '1',
        title: 'Trial Balance',
        description: 'Most recent trial balance report',
        format: ['Excel', 'PDF'],
        required: true,
        order: 1,
        status: 'pending'
      },
      {
        id: '2',
        title: 'Bank Statements',
        description: 'All bank statements for the audit period',
        format: ['PDF'],
        required: true,
        order: 2,
        status: 'pending'
      },
      {
        id: '3',
        title: 'Bank Reconciliations',
        description: 'Monthly bank reconciliations for the audit period',
        format: ['Excel', 'PDF'],
        required: true,
        order: 3,
        status: 'pending'
      },
      {
        id: '4',
        title: 'General Ledger',
        description: 'Detailed general ledger for all accounts',
        format: ['Excel', 'CSV'],
        required: true,
        order: 4,
        status: 'pending'
      },
      {
        id: '5',
        title: 'Fixed Assets Register',
        description: 'Complete fixed assets register with depreciation schedules',
        format: ['Excel', 'PDF'],
        required: true,
        order: 5,
        status: 'pending'
      },
      {
        id: '6',
        title: 'Aged Receivables',
        description: 'Accounts receivable aging report',
        format: ['Excel', 'PDF'],
        required: true,
        order: 6,
        status: 'pending'
      },
      {
        id: '7',
        title: 'Aged Payables',
        description: 'Accounts payable aging report',
        format: ['Excel', 'PDF'],
        required: true,
        order: 7,
        status: 'pending'
      }
    ],
    reminderSettings: {
      enabled: true,
      frequency: 'daily',
      escalateAfterDays: 3,
      escalateTo: ['manager@audit.com']
    },
    usageCount: 45,
    lastUsed: '2024-01-10',
    createdBy: 'system',
    createdDate: '2024-01-01',
    isDefault: true
  },
  {
    id: '2',
    name: 'Inventory Audit',
    description: 'Inventory count and valuation documentation',
    category: 'Inventory',
    items: [
      {
        id: '1',
        title: 'Inventory Count Sheets',
        description: 'Physical inventory count documentation',
        format: ['Excel', 'PDF'],
        required: true,
        order: 1,
        status: 'pending'
      },
      {
        id: '2',
        title: 'Inventory Valuation Report',
        description: 'Inventory valuation with cost breakdown',
        format: ['Excel'],
        required: true,
        order: 2,
        status: 'pending'
      },
      {
        id: '3',
        title: 'Inventory Movement Report',
        description: 'Inventory movements for the period',
        format: ['Excel', 'CSV'],
        required: true,
        order: 3,
        status: 'pending'
      },
      {
        id: '4',
        title: 'Obsolete Inventory Analysis',
        description: 'Analysis of slow-moving and obsolete inventory',
        format: ['Excel', 'PDF'],
        required: false,
        order: 4,
        status: 'pending'
      }
    ],
    reminderSettings: {
      enabled: true,
      frequency: 'every-2-days',
      escalateAfterDays: 5,
      escalateTo: ['supervisor@audit.com']
    },
    usageCount: 32,
    lastUsed: '2024-01-08',
    createdBy: 'system',
    createdDate: '2024-01-01',
    isDefault: true
  },
  {
    id: '3',
    name: 'Internal Controls Testing',
    description: 'Documentation for controls testing',
    category: 'Controls',
    items: [
      {
        id: '1',
        title: 'Process Documentation',
        description: 'Flowcharts and written procedures for key processes',
        format: ['Word', 'PDF', 'Visio'],
        required: true,
        order: 1,
        status: 'pending'
      },
      {
        id: '2',
        title: 'Control Matrix',
        description: 'Risk and control matrix documentation',
        format: ['Excel', 'PDF'],
        required: true,
        order: 2,
        status: 'pending'
      },
      {
        id: '3',
        title: 'Exception Reports',
        description: 'System-generated exception reports',
        format: ['Excel', 'PDF'],
        required: true,
        order: 3,
        status: 'pending'
      },
      {
        id: '4',
        title: 'Authorization Evidence',
        description: 'Evidence of approvals and authorizations',
        format: ['PDF', 'Email'],
        required: true,
        order: 4,
        status: 'pending'
      }
    ],
    reminderSettings: {
      enabled: true,
      frequency: 'every-3-days',
      escalateAfterDays: 7,
      escalateTo: ['manager@audit.com']
    },
    usageCount: 28,
    lastUsed: '2024-01-05',
    createdBy: 'system',
    createdDate: '2024-01-01',
    isDefault: true
  },
  {
    id: '4',
    name: 'Tax Compliance',
    description: 'Tax return preparation documentation',
    category: 'Tax',
    items: [
      {
        id: '1',
        title: 'Prior Year Tax Returns',
        description: 'Previous year federal and state tax returns',
        format: ['PDF'],
        required: true,
        order: 1,
        status: 'pending'
      },
      {
        id: '2',
        title: 'Tax Depreciation Schedule',
        description: 'Tax depreciation calculations',
        format: ['Excel', 'PDF'],
        required: true,
        order: 2,
        status: 'pending'
      },
      {
        id: '3',
        title: 'Form 1099s Issued',
        description: 'All 1099 forms issued to vendors',
        format: ['PDF'],
        required: true,
        order: 3,
        status: 'pending'
      },
      {
        id: '4',
        title: 'State Tax Filings',
        description: 'State tax return filings and correspondence',
        format: ['PDF'],
        required: true,
        order: 4,
        status: 'pending'
      }
    ],
    reminderSettings: {
      enabled: true,
      frequency: 'daily',
      escalateAfterDays: 2,
      escalateTo: ['tax-manager@audit.com']
    },
    usageCount: 18,
    lastUsed: '2024-01-12',
    createdBy: 'system',
    createdDate: '2024-01-01',
    isDefault: true
  },
  {
    id: '5',
    name: 'Payroll Audit',
    description: 'Payroll processing and compliance documentation',
    category: 'Payroll',
    items: [
      {
        id: '1',
        title: 'Payroll Registers',
        description: 'Detailed payroll registers for the audit period',
        format: ['Excel', 'PDF'],
        required: true,
        order: 1,
        status: 'pending'
      },
      {
        id: '2',
        title: 'Payroll Tax Returns',
        description: 'Quarterly payroll tax returns (941, 940, etc.)',
        format: ['PDF'],
        required: true,
        order: 2,
        status: 'pending'
      },
      {
        id: '3',
        title: 'W-2 Forms',
        description: 'Employee W-2 forms',
        format: ['PDF'],
        required: true,
        order: 3,
        status: 'pending'
      },
      {
        id: '4',
        title: 'Benefits Administration',
        description: 'Employee benefits enrollment and changes',
        format: ['Excel', 'PDF'],
        required: false,
        order: 4,
        status: 'pending'
      }
    ],
    reminderSettings: {
      enabled: true,
      frequency: 'daily',
      escalateAfterDays: 3,
      escalateTo: ['payroll-manager@audit.com']
    },
    usageCount: 15,
    lastUsed: '2024-01-09',
    createdBy: 'system',
    createdDate: '2024-01-01',
    isDefault: true
  }
];

interface RequestTemplateLibraryProps {
  onSelectTemplate: (template: RequestTemplate) => void;
  onCreateFromTemplate: (template: RequestTemplate) => void;
}

const RequestTemplateLibrary: React.FC<RequestTemplateLibraryProps> = ({
  onSelectTemplate,
  onCreateFromTemplate
}) => {
  const [templates] = useState<RequestTemplate[]>(defaultTemplates);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTemplate, setSelectedTemplate] = useState<RequestTemplate | null>(null);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(templates.map(t => t.category)));
    return ['all', ...cats];
  }, [templates]);

  const filteredTemplates = useMemo(() => {
    return templates.filter(template => {
      const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        template.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [templates, searchTerm, selectedCategory]);

  const categoryStats = useMemo(() => {
    return categories.reduce((acc, cat) => {
      if (cat === 'all') {
        acc[cat] = templates.length;
      } else {
        acc[cat] = templates.filter(t => t.category === cat).length;
      }
      return acc;
    }, {} as Record<string, number>);
  }, [templates, categories]);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Request Templates</h1>
        <p className="text-gray-600">Use pre-built templates to quickly create common audit requests</p>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search templates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
              selectedCategory === category
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)} ({categoryStats[category]})
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map(template => (
          <div
            key={template.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <FileText className="text-primary-600" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900">{template.name}</h3>
                    <span className="text-xs text-gray-500">{template.category}</span>
                  </div>
                </div>
                {template.isDefault && (
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full">
                    Default
                  </span>
                )}
              </div>

              <p className="text-sm text-gray-600 mb-4">{template.description}</p>

              {/* Stats */}
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center gap-1">
                  <FileText size={16} />
                  <span>{template.items.length} items</span>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp size={16} />
                  <span>{template.usageCount} uses</span>
                </div>
              </div>

              {/* Last Used */}
              {template.lastUsed && (
                <div className="flex items-center gap-1 text-xs text-gray-500 mb-4">
                  <Clock size={14} />
                  <span>Last used {new Date(template.lastUsed).toLocaleDateString()}</span>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => onCreateFromTemplate(template)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm font-medium"
                >
                  <Plus size={16} />
                  <span>Use Template</span>
                </button>
                <button
                  onClick={() => setSelectedTemplate(template)}
                  className="px-3 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                  title="View Details"
                >
                  <FileText size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Template Preview Modal */}
      {selectedTemplate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-2xl font-bold text-gray-900">{selectedTemplate.name}</h2>
                <button
                  onClick={() => setSelectedTemplate(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              <p className="text-gray-600">{selectedTemplate.description}</p>
              <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
                <span className="px-3 py-1 bg-gray-100 rounded-full">{selectedTemplate.category}</span>
                <span>{selectedTemplate.items.length} items</span>
                <span>{selectedTemplate.usageCount} uses</span>
              </div>
            </div>

            <div className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Template Items</h3>
              <div className="space-y-3">
                {selectedTemplate.items.map((item, index) => (
                  <div key={item.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-gray-900">
                            {index + 1}. {item.title}
                          </span>
                          {item.required && (
                            <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded-full">
                              Required
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                        <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                          <span>Format:</span>
                          {item.format.map((fmt, i) => (
                            <span key={i} className="px-2 py-0.5 bg-white rounded text-xs">
                              {fmt}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {selectedTemplate.reminderSettings?.enabled && (
                <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-500">
                  <h4 className="font-medium text-blue-900 mb-2">Reminder Settings</h4>
                  <div className="text-sm text-blue-700 space-y-1">
                    <p>Frequency: {selectedTemplate.reminderSettings.frequency}</p>
                    <p>Escalate after: {selectedTemplate.reminderSettings.escalateAfterDays} days</p>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => {
                  onCreateFromTemplate(selectedTemplate);
                  setSelectedTemplate(null);
                }}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                <Plus size={18} />
                <span>Create Request from Template</span>
              </button>
              <button
                onClick={() => setSelectedTemplate(null)}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RequestTemplateLibrary;
