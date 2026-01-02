import React from 'react';
import {
  Download, Eye, Clock, Link as LinkIcon,
  MessageSquare, MoreVertical, Edit, Trash2, Copy, Share2
} from 'lucide-react';
import type { AuditDocument } from '../../data/documentMockData';
import { formatFileSize } from '../../data/documentMockData';
import Badge from '../shared/Badge';

interface DocumentCardProps {
  document: AuditDocument;
  view?: 'grid' | 'list';
  onView: (doc: AuditDocument) => void;
  onEdit?: (doc: AuditDocument) => void;
  onDelete?: (doc: AuditDocument) => void;
}

const DocumentCard: React.FC<DocumentCardProps> = ({
  document,
  view = 'grid',
  onView,
  onEdit,
  onDelete
}) => {
  const [showMenu, setShowMenu] = React.useState(false);

  const getFileIcon = () => {
    switch (document.type) {
      case 'pdf':
        return '📄';
      case 'excel':
        return '📊';
      case 'word':
        return '📝';
      case 'image':
        return '🖼️';
      case 'csv':
        return '📋';
      default:
        return '📁';
    }
  };

  const getStatusColor = (): 'success' | 'warning' | 'error' | 'info' | 'neutral' => {
    switch (document.status) {
      case 'approved':
        return 'success';
      case 'pending-review':
        return 'warning';
      case 'draft':
        return 'neutral';
      case 'rejected':
        return 'error';
      default:
        return 'neutral';
    }
  };

  if (view === 'list') {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 flex-1 min-w-0">
            {/* File Icon */}
            <div className="text-3xl flex-shrink-0">{getFileIcon()}</div>

            {/* Document Info */}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-gray-900 truncate">
                {document.name}
              </h3>
              <div className="flex items-center space-x-3 text-xs text-gray-600 mt-1">
                <span>v{document.currentVersion}</span>
                <span>•</span>
                <span>{formatFileSize(document.fileSize)}</span>
                <span>•</span>
                <span>{document.uploadedBy.name}</span>
                <span>•</span>
                <span>{new Date(document.uploadedAt).toLocaleDateString()}</span>
              </div>
            </div>

            {/* Category Badge */}
            <Badge variant={getStatusColor()} size="sm">
              {document.status.replace('-', ' ')}
            </Badge>

            {/* Tags */}
            <div className="flex items-center space-x-2">
              {document.tags.slice(0, 2).map((tag: string, idx: number) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md"
                >
                  {tag}
                </span>
              ))}
              {document.tags.length > 2 && (
                <span className="text-xs text-gray-500">+{document.tags.length - 2}</span>
              )}
            </div>

            {/* Linked Items */}
            <div className="flex items-center space-x-3 text-xs text-gray-600">
              {document.linkedToTasks.length > 0 && (
                <div className="flex items-center space-x-1">
                  <LinkIcon className="w-3 h-3" />
                  <span>{document.linkedToTasks.length}</span>
                </div>
              )}
              {document.comments.length > 0 && (
                <div className="flex items-center space-x-1">
                  <MessageSquare className="w-3 h-3" />
                  <span>{document.comments.length}</span>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => onView(document)}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                title="View"
              >
                <Eye className="w-4 h-4" />
              </button>
              <button
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                title="Download"
              >
                <Download className="w-4 h-4" />
              </button>
              
              <div className="relative">
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>
                
                {showMenu && (
                  <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
                    {onEdit && (
                      <button
                        onClick={() => {
                          onEdit(document);
                          setShowMenu(false);
                        }}
                        className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        <Edit className="w-4 h-4" />
                        <span>Edit</span>
                      </button>
                    )}
                    <button className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      <Copy className="w-4 h-4" />
                      <span>Duplicate</span>
                    </button>
                    <button className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      <Share2 className="w-4 h-4" />
                      <span>Share</span>
                    </button>
                    {onDelete && (
                      <button
                        onClick={() => {
                          onDelete(document);
                          setShowMenu(false);
                        }}
                        className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid View
  return (
    <div
      onClick={() => onView(document)}
      className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all cursor-pointer group"
    >
      {/* Document Preview */}
      <div className="aspect-[3/4] bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg mb-3 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform">
        {getFileIcon()}
      </div>

      {/* Document Info */}
      <div className="space-y-2">
        <div className="flex items-start justify-between">
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 flex-1">
            {document.name}
          </h3>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
            className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>

        {/* Meta Info */}
        <div className="flex items-center justify-between text-xs text-gray-600">
          <span>{formatFileSize(document.fileSize)}</span>
          <span>v{document.currentVersion}</span>
        </div>

        {/* Status Badge */}
        <Badge variant={getStatusColor()} size="sm">
          {document.status.replace('-', ' ')}
        </Badge>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {document.tags.slice(0, 3).map((tag: string, idx: number) => (
            <span
              key={idx}
              className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <div className="flex items-center space-x-2 text-xs text-gray-600">
            {document.linkedToTasks.length > 0 && (
              <div className="flex items-center space-x-1">
                <LinkIcon className="w-3 h-3" />
                <span>{document.linkedToTasks.length}</span>
              </div>
            )}
            {document.comments.length > 0 && (
              <div className="flex items-center space-x-1">
                <MessageSquare className="w-3 h-3" />
                <span>{document.comments.length}</span>
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-1">
            <Clock className="w-3 h-3 text-gray-400" />
            <span className="text-xs text-gray-600">
              {new Date(document.uploadedAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      {/* Context Menu */}
      {showMenu && (
        <div
          className="absolute right-4 top-12 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-20"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => onView(document)}
            className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          >
            <Eye className="w-4 h-4" />
            <span>View</span>
          </button>
          <button className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
            <Download className="w-4 h-4" />
            <span>Download</span>
          </button>
          {onEdit && (
            <button
              onClick={() => {
                onEdit(document);
                setShowMenu(false);
              }}
              className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              <Edit className="w-4 h-4" />
              <span>Edit</span>
            </button>
          )}
          <button className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
          {onDelete && (
            <button
              onClick={() => {
                onDelete(document);
                setShowMenu(false);
              }}
              className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default DocumentCard;
