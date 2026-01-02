import React from 'react';
import {
  FileText, Download, Eye, Share2, Trash2, Star, MoreVertical,
  File, FileSpreadsheet, Image as ImageIcon, Calendar, User
} from 'lucide-react';
import { AuditDocument } from '../../data/documentMockData';

interface DocumentGridViewProps {
  documents: AuditDocument[];
  selectedIds: string[];
  onSelectDocument: (id: string) => void;
  onPreview: (doc: AuditDocument) => void;
  onDownload: (doc: AuditDocument) => void;
  onShare: (doc: AuditDocument) => void;
  onDelete: (doc: AuditDocument) => void;
  onToggleStar: (doc: AuditDocument) => void;
}

const DocumentGridView: React.FC<DocumentGridViewProps> = ({
  documents,
  selectedIds,
  onSelectDocument,
  onPreview,
  onDownload,
  onShare,
  onDelete,
  onToggleStar
}) => {
  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return <FileText className="w-12 h-12 text-red-500" />;
      case 'excel':
        return <FileSpreadsheet className="w-12 h-12 text-green-500" />;
      case 'word':
        return <File className="w-12 h-12 text-blue-500" />;
      case 'image':
        return <ImageIcon className="w-12 h-12 text-purple-500" />;
      default:
        return <File className="w-12 h-12 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      'draft': 'bg-gray-100 text-gray-700',
      'pending-review': 'bg-yellow-100 text-yellow-700',
      'approved': 'bg-green-100 text-green-700',
      'rejected': 'bg-red-100 text-red-700'
    };

    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status as keyof typeof styles]}`}>
        {status.replace('-', ' ')}
      </span>
    );
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {documents.map(doc => (
        <div
          key={doc.id}
          className={`
            bg-white rounded-lg border-2 transition-all duration-200 hover:shadow-lg cursor-pointer
            ${selectedIds.includes(doc.id) ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200'}
          `}
        >
          {/* Card Header */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-start justify-between mb-3">
              <input
                type="checkbox"
                checked={selectedIds.includes(doc.id)}
                onChange={() => onSelectDocument(doc.id)}
                onClick={(e) => e.stopPropagation()}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <div className="flex items-center space-x-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleStar(doc);
                  }}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                >
                  <Star className={`w-4 h-4 ${doc.isStarred ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}`} />
                </button>
                <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                  <MoreVertical className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>

            {/* Thumbnail/Icon */}
            <div 
              onClick={() => onPreview(doc)}
              className="flex items-center justify-center h-32 bg-gray-50 rounded-lg mb-3"
            >
              {doc.thumbnailUrl ? (
                <img 
                  src={doc.thumbnailUrl} 
                  alt={doc.name}
                  className="max-h-full max-w-full object-contain"
                />
              ) : (
                getFileIcon(doc.type)
              )}
            </div>

            {/* File Name */}
            <h3 
              onClick={() => onPreview(doc)}
              className="text-sm font-semibold text-gray-900 truncate mb-1 hover:text-blue-600"
              title={doc.name}
            >
              {doc.name}
            </h3>

            {/* File Type Badge */}
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-700 rounded uppercase">
                {doc.type}
              </span>
              {getStatusBadge(doc.status)}
            </div>
          </div>

          {/* Card Body */}
          <div className="p-4 space-y-2 text-xs text-gray-600">
            <div className="flex items-center justify-between">
              <span className="flex items-center space-x-1">
                <Calendar className="w-3 h-3" />
                <span>{doc.uploadedAt}</span>
              </span>
              <span>{formatFileSize(doc.fileSize)}</span>
            </div>

            <div className="flex items-center space-x-1">
              <User className="w-3 h-3" />
              <span>{doc.uploadedBy.name}</span>
            </div>

            {doc.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {doc.tags.slice(0, 2).map(tag => (
                  <span key={tag} className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-xs">
                    {tag}
                  </span>
                ))}
                {doc.tags.length > 2 && (
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                    +{doc.tags.length - 2}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Card Footer - Quick Actions */}
          <div className="px-4 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPreview(doc);
              }}
              className="p-1.5 hover:bg-white rounded transition-colors"
              title="Preview"
            >
              <Eye className="w-4 h-4 text-gray-600" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDownload(doc);
              }}
              className="p-1.5 hover:bg-white rounded transition-colors"
              title="Download"
            >
              <Download className="w-4 h-4 text-gray-600" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onShare(doc);
              }}
              className="p-1.5 hover:bg-white rounded transition-colors"
              title="Share"
            >
              <Share2 className="w-4 h-4 text-gray-600" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(doc);
              }}
              className="p-1.5 hover:bg-white rounded transition-colors"
              title="Delete"
            >
              <Trash2 className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DocumentGridView;
