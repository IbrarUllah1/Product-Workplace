import React, { useState } from 'react';
import {
  X, Download, Share2, Trash2, Star, Clock, User, Tag,
  ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCw,
  MessageSquare, History
} from 'lucide-react';
import { AuditDocument, DocumentVersion } from '../../data/documentMockData';

interface EnhancedDocumentPreviewProps {
  document: AuditDocument;
  onClose: () => void;
  onDownload: (doc: AuditDocument) => void;
  onShare: (doc: AuditDocument) => void;
  onDelete: (doc: AuditDocument) => void;
  onToggleStar: (doc: AuditDocument) => void;
}

const EnhancedDocumentPreview: React.FC<EnhancedDocumentPreviewProps> = ({
  document,
  onClose,
  onDownload,
  onShare,
  onDelete,
  onToggleStar
}) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'details' | 'activity' | 'versions'>('preview');
  const [zoom, setZoom] = useState(100);
  const [rotation, setRotation] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 5; // Mock value

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const renderPreview = () => {
    if (document.type === 'image') {
      return (
        <div className="flex items-center justify-center h-full bg-gray-900">
          <img
            src={document.fileUrl || document.thumbnailUrl}
            alt={document.name}
            style={{
              transform: `scale(${zoom / 100}) rotate(${rotation}deg)`,
              transition: 'transform 0.2s'
            }}
            className="max-w-full max-h-full object-contain"
          />
        </div>
      );
    }

    if (document.type === 'pdf') {
      return (
        <div className="flex items-center justify-center h-full bg-gray-900 text-white">
          <div className="text-center">
            <div className="mb-4 text-6xl">📄</div>
            <p className="text-lg mb-2">PDF Preview</p>
            <p className="text-sm text-gray-400">
              Page {currentPage} of {totalPages}
            </p>
            <p className="text-xs text-gray-500 mt-4">
              Full PDF viewer integration required
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className="flex items-center justify-center h-full bg-gray-100">
        <div className="text-center text-gray-500">
          <div className="text-6xl mb-4">📄</div>
          <p className="text-lg font-medium mb-2">Preview not available</p>
          <p className="text-sm">Download to view this file</p>
          <button
            onClick={() => onDownload(document)}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="w-4 h-4 inline mr-2" />
            Download File
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-white w-full h-full flex flex-col">
        {/* Header */}
        <div className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4 flex-1 min-w-0">
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-semibold truncate">{document.name}</h2>
              <p className="text-sm text-gray-400">
                {formatFileSize(document.fileSize)} • Uploaded {document.uploadedAt}
              </p>
            </div>
          </div>

          {/* Header Actions */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onToggleStar(document)}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              title="Star"
            >
              <Star className={`w-5 h-5 ${document.isStarred ? 'fill-yellow-400 text-yellow-400' : ''}`} />
            </button>
            <button
              onClick={() => onDownload(document)}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              title="Download"
            >
              <Download className="w-5 h-5" />
            </button>
            <button
              onClick={() => onShare(document)}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              title="Share"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button
              onClick={() => onDelete(document)}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-red-400"
              title="Delete"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Main Preview Area */}
          <div className="flex-1 flex flex-col">
            {/* Preview Controls */}
            {(document.type === 'pdf' || document.type === 'image') && (
              <div className="bg-gray-800 text-white px-6 py-3 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setZoom(Math.max(25, zoom - 25))}
                    className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-medium w-16 text-center">{zoom}%</span>
                  <button
                    onClick={() => setZoom(Math.min(200, zoom + 25))}
                    className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <div className="w-px h-6 bg-gray-600 mx-2" />
                  <button
                    onClick={() => setRotation((rotation + 90) % 360)}
                    className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                    title="Rotate"
                  >
                    <RotateCw className="w-4 h-4" />
                  </button>
                </div>

                {document.type === 'pdf' && (
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="p-2 hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-sm">
                      Page {currentPage} of {totalPages}
                    </span>
                    <button
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="p-2 hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Preview Content */}
            <div className="flex-1 overflow-auto">
              {renderPreview()}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="w-96 border-l border-gray-200 bg-white flex flex-col">
            {/* Tabs */}
            <div className="flex border-b border-gray-200">
              {[
                { id: 'details', label: 'Details', icon: Tag },
                { id: 'versions', label: 'Versions', icon: History },
                { id: 'activity', label: 'Activity', icon: Clock },
                { id: 'comments', label: 'Comments', icon: MessageSquare }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`
                    flex-1 flex items-center justify-center space-x-2 px-4 py-3 text-sm font-medium
                    transition-colors border-b-2
                    ${activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                    }
                  `}
                >
                  <tab.icon className="w-4 h-4" />
                  <span className="hidden lg:inline">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === 'details' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Document Information</h3>
                    <dl className="space-y-3">
                      <div>
                        <dt className="text-xs text-gray-500">Type</dt>
                        <dd className="text-sm text-gray-900 uppercase">{document.type}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-gray-500">Size</dt>
                        <dd className="text-sm text-gray-900">{formatFileSize(document.fileSize)}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-gray-500">Category</dt>
                        <dd className="text-sm text-gray-900 capitalize">{document.category.replace('-', ' ')}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-gray-500">Status</dt>
                        <dd className="text-sm">
                          <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                            {document.status}
                          </span>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-gray-500">Uploaded By</dt>
                        <dd className="flex items-center space-x-2 mt-1">
                          <User className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-900">{document.uploadedBy.name}</span>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-gray-500">Upload Date</dt>
                        <dd className="text-sm text-gray-900">{document.uploadedAt}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-gray-500">Last Modified</dt>
                        <dd className="text-sm text-gray-900">{document.lastModified}</dd>
                      </div>
                    </dl>
                  </div>

                  {document.description && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 mb-2">Description</h3>
                      <p className="text-sm text-gray-600">{document.description}</p>
                    </div>
                  )}

                  {document.tags.length > 0 && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 mb-2">Tags</h3>
                      <div className="flex flex-wrap gap-2">
                        {document.tags.map(tag => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'versions' && (
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Version History</h3>
                  {document.versions.map((version: DocumentVersion, index: number) => (
                    <div
                      key={index}
                      className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            Version {version.version}
                            {index === 0 && (
                              <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">
                                Current
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">{version.uploadedAt}</p>
                        </div>
                        <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                          Restore
                        </button>
                      </div>
                      <p className="text-xs text-gray-600">
                        By {version.uploadedBy.name}
                      </p>
                      {version.changes && (
                        <p className="text-xs text-gray-500 mt-2 italic">{version.changes}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'activity' && (
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Recent Activity</h3>
                  <div className="space-y-3">
                    {[
                      { action: 'Approved', user: 'Michael Chen', time: '2 hours ago' },
                      { action: 'Viewed', user: 'Sarah Johnson', time: '5 hours ago' },
                      { action: 'Uploaded', user: document.uploadedBy.name, time: document.uploadedAt }
                    ].map((activity, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <Clock className="w-4 h-4 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-900">
                            <span className="font-medium">{activity.user}</span> {activity.action.toLowerCase()}
                          </p>
                          <p className="text-xs text-gray-500">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedDocumentPreview;
