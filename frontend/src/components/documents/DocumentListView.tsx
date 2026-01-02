import React from 'react';
import {
  FileText, Download, Eye, Share2, Trash2, Star, MoreVertical,
  File, FileSpreadsheet, Image as ImageIcon
} from 'lucide-react';
import { AuditDocument } from '../../data/documentMockData';

interface DocumentListViewProps {
  documents: AuditDocument[];
  selectedIds: string[];
  onSelectDocument: (id: string) => void;
  onPreview: (doc: AuditDocument) => void;
  onDownload: (doc: AuditDocument) => void;
  onShare: (doc: AuditDocument) => void;
  onDelete: (doc: AuditDocument) => void;
  onToggleStar: (doc: AuditDocument) => void;
}

const DocumentListView: React.FC<DocumentListViewProps> = ({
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
        return <FileText className="w-8 h-8 text-red-500" />;
      case 'excel':
        return <FileSpreadsheet className="w-8 h-8 text-green-500" />;
      case 'word':
        return <File className="w-8 h-8 text-blue-500" />;
      case 'image':
        return <ImageIcon className="w-8 h-8 text-purple-500" />;
      default:
        return <File className="w-8 h-8 text-gray-500" />;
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
      <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${styles[status as keyof typeof styles]}`}>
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
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Table Header */}
      <div className="bg-gray-50 border-b border-gray-200 px-6 py-3">
        <div className="grid grid-cols-12 gap-4 text-xs font-medium text-gray-600 uppercase tracking-wider">
          <div className="col-span-1 flex items-center">
            <input
              type="checkbox"
              checked={selectedIds.length === documents.length && documents.length > 0}
              onChange={() => {
                if (selectedIds.length === documents.length) {
                  documents.forEach(doc => onSelectDocument(doc.id));
                } else {
                  documents.forEach(doc => {
                    if (!selectedIds.includes(doc.id)) onSelectDocument(doc.id);
                  });
                }
              }}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
          </div>
          <div className="col-span-4">Name</div>
          <div className="col-span-1">Type</div>
          <div className="col-span-2">Uploaded By</div>
          <div className="col-span-1">Date</div>
          <div className="col-span-1">Size</div>
          <div className="col-span-1">Status</div>
          <div className="col-span-1 text-right">Actions</div>
        </div>
      </div>

      {/* Table Body */}
      <div className="divide-y divide-gray-200">
        {documents.map(doc => (
          <div
            key={doc.id}
            className={`
              px-6 py-4 hover:bg-gray-50 transition-colors cursor-pointer
              ${selectedIds.includes(doc.id) ? 'bg-blue-50' : ''}
            `}
          >
            <div className="grid grid-cols-12 gap-4 items-center">
              {/* Checkbox */}
              <div className="col-span-1">
                <input
                  type="checkbox"
                  checked={selectedIds.includes(doc.id)}
                  onChange={() => onSelectDocument(doc.id)}
                  onClick={(e) => e.stopPropagation()}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
              </div>

              {/* Name with Icon */}
              <div className="col-span-4 flex items-center space-x-3 min-w-0">
                <div className="flex-shrink-0">
                  {doc.thumbnailUrl ? (
                    <img 
                      src={doc.thumbnailUrl} 
                      alt={doc.name}
                      className="w-10 h-10 object-cover rounded"
                    />
                  ) : (
                    getFileIcon(doc.type)
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleStar(doc);
                      }}
                      className="flex-shrink-0"
                    >
                      <Star className={`w-4 h-4 ${doc.isStarred ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                    </button>
                    <p
                      onClick={() => onPreview(doc)}
                      className="text-sm font-medium text-gray-900 truncate hover:text-blue-600"
                      title={doc.name}
                    >
                      {doc.name}
                    </p>
                  </div>
                  {doc.description && (
                    <p className="text-xs text-gray-500 truncate mt-0.5">
                      {doc.description}
                    </p>
                  )}
                  {doc.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {doc.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="px-1.5 py-0.5 bg-blue-50 text-blue-700 rounded text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Type */}
              <div className="col-span-1">
                <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded uppercase">
                  {doc.type}
                </span>
              </div>

              {/* Uploaded By */}
              <div className="col-span-2">
                <p className="text-sm text-gray-900">{doc.uploadedBy.name}</p>
              </div>

              {/* Date */}
              <div className="col-span-1">
                <p className="text-sm text-gray-600">{doc.uploadedAt}</p>
              </div>

              {/* Size */}
              <div className="col-span-1">
                <p className="text-sm text-gray-600">{formatFileSize(doc.fileSize)}</p>
              </div>

              {/* Status */}
              <div className="col-span-1">
                {getStatusBadge(doc.status)}
              </div>

              {/* Actions */}
              <div className="col-span-1 flex items-center justify-end space-x-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onPreview(doc);
                  }}
                  className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                  title="Preview"
                >
                  <Eye className="w-4 h-4 text-gray-600" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDownload(doc);
                  }}
                  className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                  title="Download"
                >
                  <Download className="w-4 h-4 text-gray-600" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onShare(doc);
                  }}
                  className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                  title="Share"
                >
                  <Share2 className="w-4 h-4 text-gray-600" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(doc);
                  }}
                  className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4 text-gray-600" />
                </button>
                <button className="p-1.5 hover:bg-gray-200 rounded transition-colors">
                  <MoreVertical className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {documents.length === 0 && (
        <div className="py-12 text-center text-gray-500">
          <File className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p className="text-sm">No documents found</p>
        </div>
      )}
    </div>
  );
};

export default DocumentListView;
