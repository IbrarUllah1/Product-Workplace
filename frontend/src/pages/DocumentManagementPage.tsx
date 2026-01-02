import React, { useState, useMemo } from 'react';
import {
  Upload, Grid, List, Search, Filter, Download, Trash2, Share2,
  FolderPlus, Star, MoreVertical, X, ChevronRight, SortAsc, Folder
} from 'lucide-react';
import { mockDocuments, AuditDocument, documentCategories } from '../data/documentMockData';
import AdvancedDocumentUpload from '../components/documents/AdvancedDocumentUpload';
import DocumentGridView from '../components/documents/DocumentGridView';
import DocumentListView from '../components/documents/DocumentListView';
import EnhancedDocumentPreview from '../components/documents/EnhancedDocumentPreview';

type ViewMode = 'grid' | 'list';
type SortField = 'name' | 'date' | 'size' | 'status';

const DocumentManagementPage: React.FC = () => {
  const [documents, setDocuments] = useState<AuditDocument[]>(mockDocuments);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUpload, setShowUpload] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [previewDocument, setPreviewDocument] = useState<AuditDocument | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  
  // Filters
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [showStarredOnly, setShowStarredOnly] = useState(false);

  // Folder structure (mock)
  const folders = [
    { id: '1', name: '01_Planning', count: 12 },
    { id: '2', name: '02_Fieldwork', count: 45 },
    { id: '3', name: '03_Reporting', count: 8 },
    { id: '4', name: '04_Archived', count: 23 }
  ];

  // Filter and sort documents
  const filteredDocuments = useMemo(() => {
    let result = [...documents];

    // Search filter
    if (searchQuery) {
      result = result.filter(doc =>
        doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.tags.some((tag: string) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(doc => doc.category === selectedCategory);
    }

    // Type filter
    if (selectedType !== 'all') {
      result = result.filter(doc => doc.type === selectedType);
    }

    // Status filter
    if (selectedStatus !== 'all') {
      result = result.filter(doc => doc.status === selectedStatus);
    }

    // Starred filter
    if (showStarredOnly) {
      result = result.filter(doc => doc.isStarred);
    }

    // Sort
    result.sort((a, b) => {
      let compareA, compareB;

      switch (sortField) {
        case 'name':
          compareA = a.name.toLowerCase();
          compareB = b.name.toLowerCase();
          break;
        case 'date':
          compareA = new Date(a.uploadedAt).getTime();
          compareB = new Date(b.uploadedAt).getTime();
          break;
        case 'size':
          compareA = a.fileSize;
          compareB = b.fileSize;
          break;
        case 'status':
          compareA = a.status;
          compareB = b.status;
          break;
        default:
          return 0;
      }

      if (sortDirection === 'asc') {
        return compareA > compareB ? 1 : -1;
      } else {
        return compareA < compareB ? 1 : -1;
      }
    });

    return result;
  }, [documents, searchQuery, selectedCategory, selectedType, selectedStatus, showStarredOnly, sortField, sortDirection]);

  const handleSelectDocument = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handlePreview = (doc: AuditDocument) => {
    setPreviewDocument(doc);
    setShowPreview(true);
  };

  const handleDownload = (doc: AuditDocument) => {
    console.log('Downloading:', doc.name);
    alert(`Downloading: ${doc.name}`);
  };

  const handleShare = (doc: AuditDocument) => {
    console.log('Sharing:', doc.name);
    alert(`Share dialog would open for: ${doc.name}`);
  };

  const handleDelete = (doc: AuditDocument) => {
    if (confirm(`Are you sure you want to delete "${doc.name}"?`)) {
      setDocuments(prev => prev.filter(d => d.id !== doc.id));
      alert('Document deleted successfully');
    }
  };

  const handleToggleStar = (doc: AuditDocument) => {
    setDocuments(prev =>
      prev.map(d => d.id === doc.id ? { ...d, isStarred: !d.isStarred } : d)
    );
  };

  const handleUploadComplete = (files: File[]) => {
    console.log('Files uploaded:', files);
    // Here you would normally upload to server and add to documents list
    alert(`${files.length} file(s) uploaded successfully!`);
    setShowUpload(false);
  };

  const handleBulkDownload = () => {
    const selectedDocs = documents.filter(d => selectedIds.includes(d.id));
    alert(`Downloading ${selectedDocs.length} documents...`);
  };

  const handleBulkDelete = () => {
    if (confirm(`Delete ${selectedIds.length} selected documents?`)) {
      setDocuments(prev => prev.filter(d => !selectedIds.includes(d.id)));
      setSelectedIds([]);
      alert('Documents deleted successfully');
    }
  };

  const handleBulkShare = () => {
    alert(`Share dialog for ${selectedIds.length} documents would open`);
  };

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const stats = {
    total: documents.length,
    selected: selectedIds.length,
    starred: documents.filter(d => d.isStarred).length,
    approved: documents.filter(d => d.status === 'approved').length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Document Management</h1>
              <p className="text-sm text-gray-600 mt-1">
                {stats.total} documents • {stats.approved} approved • {stats.starred} starred
              </p>
            </div>
            <button
              onClick={() => setShowUpload(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Documents</span>
            </button>
          </div>

          {/* Breadcrumb */}
          <div className="flex items-center text-sm text-gray-600 mb-4">
            <span className="hover:text-gray-900 cursor-pointer">Q4 Financial Audit - ABC Corp</span>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-gray-900 font-medium">All Documents</span>
          </div>

          {/* Toolbar */}
          <div className="flex items-center justify-between gap-4">
            {/* Search */}
            <div className="flex-1 max-w-md relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                >
                  <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-2">
              {/* Filters */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  showFilters ? 'bg-blue-100 text-blue-700' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Filter className="w-4 h-4" />
                <span>Filters</span>
              </button>

              {/* Sort */}
              <div className="relative group">
                <button className="flex items-center space-x-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <SortAsc className="w-4 h-4" />
                  <span>Sort</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg hidden group-hover:block z-10">
                  {[
                    { field: 'date' as SortField, label: 'Date' },
                    { field: 'name' as SortField, label: 'Name' },
                    { field: 'size' as SortField, label: 'Size' },
                    { field: 'status' as SortField, label: 'Status' }
                  ].map(option => (
                    <button
                      key={option.field}
                      onClick={() => toggleSort(option.field)}
                      className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center justify-between"
                    >
                      <span>{option.label}</span>
                      {sortField === option.field && (
                        <span className="text-blue-600">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* View Toggle */}
              <div className="flex items-center bg-white border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 transition-colors ${
                    viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                  title="Grid View"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 transition-colors ${
                    viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              {/* Starred Filter */}
              <button
                onClick={() => setShowStarredOnly(!showStarredOnly)}
                className={`p-2 rounded-lg transition-colors ${
                  showStarredOnly ? 'bg-yellow-100 text-yellow-600' : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-50'
                }`}
                title="Show Starred Only"
              >
                <Star className={`w-4 h-4 ${showStarredOnly ? 'fill-current' : ''}`} />
              </button>

              {/* More Options */}
              <button className="p-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  >
                    <option value="all">All Categories</option>
                    {Object.entries(documentCategories).map(([key, value]) => (
                      <option key={key} value={key}>{String(value)}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">Type</label>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  >
                    <option value="all">All Types</option>
                    <option value="pdf">PDF</option>
                    <option value="excel">Excel</option>
                    <option value="word">Word</option>
                    <option value="image">Image</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  >
                    <option value="all">All Statuses</option>
                    <option value="draft">Draft</option>
                    <option value="pending-review">Pending Review</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedType('all');
                      setSelectedStatus('all');
                      setShowStarredOnly(false);
                    }}
                    className="w-full px-4 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Bulk Actions */}
          {selectedIds.length > 0 && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-between">
              <span className="text-sm font-medium text-blue-900">
                {selectedIds.length} document{selectedIds.length !== 1 ? 's' : ''} selected
              </span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleBulkDownload}
                  className="flex items-center space-x-1 px-3 py-1.5 text-sm bg-white border border-blue-300 text-blue-700 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
                <button
                  onClick={handleBulkShare}
                  className="flex items-center space-x-1 px-3 py-1.5 text-sm bg-white border border-blue-300 text-blue-700 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
                <button
                  onClick={handleBulkDelete}
                  className="flex items-center space-x-1 px-3 py-1.5 text-sm bg-white border border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
                <button
                  onClick={() => setSelectedIds([])}
                  className="p-1.5 hover:bg-white rounded transition-colors"
                >
                  <X className="w-4 h-4 text-blue-700" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex gap-6">
          {/* Left Sidebar - Folders */}
          <div className="w-64 flex-shrink-0">
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-900">Folders</h3>
                <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                  <FolderPlus className="w-4 h-4 text-gray-600" />
                </button>
              </div>
              <div className="space-y-1">
                {folders.map(folder => (
                  <button
                    key={folder.id}
                    className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <div className="flex items-center space-x-2">
                      <Folder className="w-4 h-4 text-blue-500" />
                      <span>{folder.name}</span>
                    </div>
                    <span className="text-xs text-gray-500">{folder.count}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Documents Area */}
          <div className="flex-1">
            {filteredDocuments.length === 0 ? (
              <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
                <div className="text-gray-400 mb-4">
                  <Search className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No documents found</h3>
                <p className="text-gray-600 mb-6">
                  {searchQuery || selectedCategory !== 'all' || selectedType !== 'all'
                    ? 'Try adjusting your filters or search query'
                    : 'Upload your first document to get started'}
                </p>
                <button
                  onClick={() => setShowUpload(true)}
                  className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  <span>Upload Documents</span>
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <DocumentGridView
                documents={filteredDocuments}
                selectedIds={selectedIds}
                onSelectDocument={handleSelectDocument}
                onPreview={handlePreview}
                onDownload={handleDownload}
                onShare={handleShare}
                onDelete={handleDelete}
                onToggleStar={handleToggleStar}
              />
            ) : (
              <DocumentListView
                documents={filteredDocuments}
                selectedIds={selectedIds}
                onSelectDocument={handleSelectDocument}
                onPreview={handlePreview}
                onDownload={handleDownload}
                onShare={handleShare}
                onDelete={handleDelete}
                onToggleStar={handleToggleStar}
              />
            )}
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {showUpload && (
        <AdvancedDocumentUpload
          onUploadComplete={handleUploadComplete}
          onClose={() => setShowUpload(false)}
        />
      )}

      {/* Preview Modal */}
      {showPreview && previewDocument && (
        <EnhancedDocumentPreview
          document={previewDocument}
          onClose={() => {
            setShowPreview(false);
            setPreviewDocument(null);
          }}
          onDownload={handleDownload}
          onShare={handleShare}
          onDelete={handleDelete}
          onToggleStar={handleToggleStar}
        />
      )}
    </div>
  );
};

export default DocumentManagementPage;
