import React, { useState } from 'react';
import {
  File,
  ChevronRight,
  ChevronDown,
  Upload,
  Lock,
  Download,
  Eye,
  Clock,
  CheckCircle,
  AlertCircle,
  MoreVertical,
  Plus,
  Search
} from 'lucide-react';
import { Folder, Document, TeamMember, DocumentStatus } from '../../types/folder';

interface ProjectFolderViewProps {
  projectId: string;
  projectName: string;
  rootFolder: Folder;
  currentUser?: TeamMember;
  onFolderSelect?: (folder: Folder) => void;
  onDocumentClick?: (document: Document) => void;
  onUpload?: (folderId: string, files: FileList) => void;
  onCreateFolder?: (parentId: string, name: string) => void;
  onAssignTeamMember?: (folderId: string, memberId: string) => void;
  onLockFolder?: (folderId: string) => void;
}

export const ProjectFolderView: React.FC<ProjectFolderViewProps> = ({
  projectId,
  projectName,
  rootFolder,
  currentUser,
  onFolderSelect,
  onDocumentClick,
  onUpload,
  onCreateFolder,
  onAssignTeamMember,
  onLockFolder,
}) => {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set([rootFolder.id]));
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'tree' | 'list'>('tree');

  const toggleFolder = (folderId: string) => {
    setExpandedFolders(prev => {
      const newSet = new Set(prev);
      if (newSet.has(folderId)) {
        newSet.delete(folderId);
      } else {
        newSet.add(folderId);
      }
      return newSet;
    });
  };

  const handleFolderClick = (folder: Folder) => {
    setSelectedFolderId(folder.id);
    toggleFolder(folder.id);
    onFolderSelect?.(folder);
  };

  const handleUploadClick = (folderId: string) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.onchange = (e) => {
      const files = (e.target as HTMLInputElement).files;
      if (files) {
        onUpload?.(folderId, files);
      }
    };
    input.click();
  };

  const getStatusIcon = (status: DocumentStatus) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'under-review':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'submitted':
        return <AlertCircle className="w-4 h-4 text-blue-600" />;
      case 'locked':
        return <Lock className="w-4 h-4 text-gray-600" />;
      default:
        return <File className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: DocumentStatus) => {
    switch (status) {
      case 'approved': return 'bg-green-50 text-green-700 border-green-200';
      case 'under-review': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'submitted': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'locked': return 'bg-gray-50 text-gray-700 border-gray-200';
      default: return 'bg-gray-50 text-gray-600 border-gray-200';
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const FolderTreeItem: React.FC<{ folder: Folder; depth: number }> = ({ folder, depth }) => {
    const isExpanded = expandedFolders.has(folder.id);
    const isSelected = selectedFolderId === folder.id;
    const hasChildren = (folder.children?.length || 0) > 0;
    const documentCount = folder.documents?.length || 0;

    return (
      <div className="select-none">
        {/* Folder Row */}
        <div
          className={`flex items-center gap-2 px-3 py-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors ${
            isSelected ? 'bg-blue-50 border-l-4 border-blue-600' : ''
          }`}
          style={{ paddingLeft: `${depth * 20 + 12}px` }}
          onClick={() => handleFolderClick(folder)}
        >
          {/* Expand/Collapse Icon */}
          {hasChildren ? (
            isExpanded ? (
              <ChevronDown className="w-4 h-4 text-gray-500 flex-shrink-0" />
            ) : (
              <ChevronRight className="w-4 h-4 text-gray-500 flex-shrink-0" />
            )
          ) : (
            <div className="w-4" />
          )}

          {/* Folder Icon */}
          <span className="text-xl flex-shrink-0">{folder.icon}</span>

          {/* Folder Name */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-900 truncate">{folder.name}</span>
              {folder.isLocked && <Lock className="w-3 h-3 text-gray-500" />}
            </div>
            {folder.description && (
              <p className="text-xs text-gray-500 truncate">{folder.description}</p>
            )}
          </div>

          {/* Metadata */}
          <div className="flex items-center gap-3 text-xs text-gray-500">
            {folder.assignedTo && (
              <div className="flex items-center gap-1">
                <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">
                  {folder.assignedTo.name.split(' ').map(n => n[0]).join('')}
                </div>
              </div>
            )}
            {documentCount > 0 && (
              <span className="px-2 py-0.5 bg-gray-100 rounded">
                {documentCount} {documentCount === 1 ? 'file' : 'files'}
              </span>
            )}
            {folder.completionPercentage !== undefined && (
              <span className={`px-2 py-0.5 rounded ${
                folder.completionPercentage === 100 ? 'bg-green-100 text-green-700' :
                folder.completionPercentage > 50 ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                {folder.completionPercentage}%
              </span>
            )}
          </div>

          {/* Actions */}
          {!folder.isLocked && (
            <div className="flex items-center gap-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleUploadClick(folder.id);
                }}
                className="p-1 hover:bg-blue-100 rounded transition-colors"
                title="Upload files"
              >
                <Upload className="w-4 h-4 text-blue-600" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                }}
                className="p-1 hover:bg-gray-200 rounded transition-colors"
              >
                <MoreVertical className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          )}
        </div>

        {/* Documents in this folder */}
        {isExpanded && folder.documents && folder.documents.length > 0 && (
          <div className="ml-6">
            {folder.documents.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center gap-2 px-3 py-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                style={{ paddingLeft: `${(depth + 1) * 20 + 12}px` }}
                onClick={() => onDocumentClick?.(doc)}
              >
                {getStatusIcon(doc.status)}
                <span className="flex-1 text-sm text-gray-900 truncate">{doc.name}</span>
                <span className="text-xs text-gray-500">{formatFileSize(doc.size)}</span>
                <span className={`px-2 py-0.5 text-xs rounded border ${getStatusColor(doc.status)}`}>
                  {doc.status}
                </span>
                {doc.assignedTo && (
                  <div
                    className="w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center text-xs"
                    title={doc.assignedTo.name}
                  >
                    {doc.assignedTo.name.split(' ').map(n => n[0]).join('')}
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    className="p-1 hover:bg-blue-100 rounded transition-colors"
                    title="View"
                  >
                    <Eye className="w-3 h-3 text-blue-600" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    className="p-1 hover:bg-green-100 rounded transition-colors"
                    title="Download"
                  >
                    <Download className="w-3 h-3 text-green-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Child Folders */}
        {isExpanded && folder.children?.map((child) => (
          <FolderTreeItem key={child.id} folder={child} depth={depth + 1} />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm mb-6 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{projectName}</h1>
            <p className="text-gray-600 mt-1">Project Folder Structure</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleUploadClick(rootFolder.id)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Upload className="w-4 h-4" />
              Upload Files
            </button>
            <button
              onClick={() => {}}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Plus className="w-4 h-4" />
              New Folder
            </button>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search files and folders..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('tree')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                viewMode === 'tree'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Tree View
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              List View
            </button>
          </div>
        </div>
      </div>

      {/* Folder Tree */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <FolderTreeItem folder={rootFolder} depth={0} />
      </div>

      {/* Stats Footer */}
      <div className="grid grid-cols-4 gap-4 mt-6">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-sm text-gray-600 mb-1">Total Documents</p>
          <p className="text-2xl font-bold text-gray-900">
            {rootFolder.documents?.length || 0}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-sm text-gray-600 mb-1">Folders</p>
          <p className="text-2xl font-bold text-gray-900">
            {(rootFolder.children?.length || 0)}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-sm text-gray-600 mb-1">Pending Review</p>
          <p className="text-2xl font-bold text-yellow-600">
            {rootFolder.documents?.filter(d => d.status === 'under-review').length || 0}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-sm text-gray-600 mb-1">Approved</p>
          <p className="text-2xl font-bold text-green-600">
            {rootFolder.documents?.filter(d => d.status === 'approved').length || 0}
          </p>
        </div>
      </div>
    </div>
  );
};
