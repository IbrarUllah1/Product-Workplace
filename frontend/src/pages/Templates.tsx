import React, { useState, useMemo } from 'react';
import { Plus, Search, Filter, Grid3x3, List, TrendingUp, Clock, Tag } from 'lucide-react';
import TemplateCard from '../components/templates/TemplateCard';
import TemplateViewer from '../components/templates/TemplateViewer';
import Badge from '../components/shared/Badge';
import { mockTemplates, getTemplatesByCategory, getPopularTemplates, type AuditTemplate, type TemplateCategory, type TemplateType } from '../data/templatesMockData';

const Templates: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TemplateCategory | 'all'>('all');
  const [selectedType, setSelectedType] = useState<TemplateType | 'all'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedTemplate, setSelectedTemplate] = useState<AuditTemplate | null>(null);
  const [viewerMode, setViewerMode] = useState<'view' | 'use'>('view');

  // Filter templates
  const filteredTemplates = useMemo(() => {
    let templates = [...mockTemplates];

    // Filter by category
    if (selectedCategory !== 'all') {
      templates = getTemplatesByCategory(templates, selectedCategory);
    }

    // Filter by type
    if (selectedType !== 'all') {
      templates = templates.filter((t: AuditTemplate) => t.type === selectedType);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      templates = templates.filter(
        (t: AuditTemplate) =>
          t.name.toLowerCase().includes(query) ||
          t.description.toLowerCase().includes(query) ||
          t.tags.some((tag: string) => tag.toLowerCase().includes(query))
      );
    }

    return templates;
  }, [searchQuery, selectedCategory, selectedType]);

  const popularTemplates = getPopularTemplates(mockTemplates, 5);
  const totalUsage = mockTemplates.reduce((sum: number, t: AuditTemplate) => sum + t.usageCount, 0);

  const handleUseTemplate = (template: AuditTemplate) => {
    setSelectedTemplate(template);
    setViewerMode('use');
  };

  const handleViewTemplate = (template: AuditTemplate) => {
    setSelectedTemplate(template);
    setViewerMode('view');
  };

  const handleSaveTemplate = (template: AuditTemplate) => {
    // In a real app, this would save to the backend
    console.log('Saving template progress:', template);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Audit Templates</h1>
          <p className="text-gray-600 mt-1">
            Standardized templates for consistent audit procedures
          </p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-5 h-5" />
          <span>Create Template</span>
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Templates</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {mockTemplates.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Grid3x3 className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Usage</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{totalUsage}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Standard Templates</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {mockTemplates.filter((t: AuditTemplate) => t.isStandard).length}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Tag className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg Duration</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {Math.round(
                  mockTemplates
                    .filter((t: AuditTemplate) => t.estimatedDuration)
                    .reduce((sum: number, t: AuditTemplate) => sum + (t.estimatedDuration || 0), 0) /
                    mockTemplates.filter((t: AuditTemplate) => t.estimatedDuration).length
                )}h
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Popular Templates */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Most Popular Templates
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {popularTemplates.map(template => (
            <div
              key={template.id}
              onClick={() => handleViewTemplate(template)}
              className="border border-gray-200 rounded-lg p-3 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
            >
              <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2">
                {template.name}
              </h3>
              <div className="flex items-center space-x-2 text-xs text-gray-600">
                <TrendingUp className="w-3 h-3" />
                <span>{template.usageCount} uses</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <div className="flex flex-col md:flex-row md:items-center space-y-3 md:space-y-0 md:space-x-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search templates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as TemplateCategory | 'all')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Categories</option>
            <option value="planning">Planning</option>
            <option value="risk-assessment">Risk Assessment</option>
            <option value="internal-controls">Internal Controls</option>
            <option value="substantive-testing">Substantive Testing</option>
            <option value="reporting">Reporting</option>
            <option value="compliance">Compliance</option>
            <option value="other">Other</option>
          </select>

          {/* Type Filter */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value as TemplateType | 'all')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Types</option>
            <option value="checklist">Checklist</option>
            <option value="procedure">Procedure</option>
            <option value="workpaper">Workpaper</option>
            <option value="memo">Memo</option>
          </select>

          {/* View Mode Toggle */}
          <div className="flex items-center space-x-2 border border-gray-300 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${
                viewMode === 'grid'
                  ? 'bg-blue-100 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Grid3x3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${
                viewMode === 'list'
                  ? 'bg-blue-100 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Active Filters */}
        {(selectedCategory !== 'all' || selectedType !== 'all' || searchQuery) && (
          <div className="flex items-center space-x-2 mt-3">
            <span className="text-sm text-gray-600">Active filters:</span>
            {selectedCategory !== 'all' && (
              <Badge variant="neutral" size="sm">
                Category: {selectedCategory}
              </Badge>
            )}
            {selectedType !== 'all' && (
              <Badge variant="neutral" size="sm">
                Type: {selectedType}
              </Badge>
            )}
            {searchQuery && (
              <Badge variant="neutral" size="sm">
                Search: "{searchQuery}"
              </Badge>
            )}
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedType('all');
              }}
              className="text-sm text-blue-600 hover:text-blue-700"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Templates Grid/List */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            {filteredTemplates.length} Template{filteredTemplates.length !== 1 ? 's' : ''}
          </h2>
        </div>

        {filteredTemplates.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
            <Filter className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No templates found
            </h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your filters or search query
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedType('all');
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
                : 'space-y-4'
            }
          >
            {filteredTemplates.map(template => (
              <TemplateCard
                key={template.id}
                template={template}
                onUse={handleUseTemplate}
                onView={handleViewTemplate}
              />
            ))}
          </div>
        )}
      </div>

      {/* Template Viewer Modal */}
      {selectedTemplate && (
        <TemplateViewer
          template={selectedTemplate}
          mode={viewerMode}
          onClose={() => setSelectedTemplate(null)}
          onSave={handleSaveTemplate}
        />
      )}
    </div>
  );
};

export default Templates;
