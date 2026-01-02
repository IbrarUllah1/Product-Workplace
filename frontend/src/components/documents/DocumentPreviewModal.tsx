import React, { useState } from 'react';
import {
  X, Download, Share2, Clock, Tag, Link as LinkIcon,
  MessageSquare, User, FileText, CheckCircle2, Edit
} from 'lucide-react';
import type { AuditDocument } from '../../data/documentMockData';
import { formatFileSize } from '../../data/documentMockData';
import Badge from '../shared/Badge';

interface DocumentPreviewModalProps {
  document: AuditDocument;
  onClose: () => void;
}

const DocumentPreviewModal: React.FC<DocumentPreviewModalProps> = ({
  document,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'versions' | 'comments'>('preview');
  const [newComment, setNewComment] = useState('');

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

  const handleAddComment = () => {
    if (newComment.trim()) {
      console.log('Adding comment:', newComment);
      setNewComment('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={onClose}
        />

        {/* Modal */}
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-7xl w-full max-h-[90vh] overflow-hidden flex">
          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  <span className="text-3xl">{getFileIcon()}</span>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-xl font-bold text-gray-900 truncate">
                      {document.name}
                    </h2>
                    <div className="flex items-center space-x-3 text-sm text-gray-600 mt-1">
                      <span>{formatFileSize(document.fileSize)}</span>
                      <span>•</span>
                      <span>Version {document.currentVersion}</span>
                      <span>•</span>
                      <span>Uploaded by {document.uploadedBy.name}</span>
                    </div>
                  </div>
                  <Badge variant={getStatusColor()}>
                    {document.status.replace('-', ' ')}
                  </Badge>
                </div>

                <div className="flex items-center space-x-2 ml-4">
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <Download className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={onClose}
                    className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex space-x-6 mt-4 border-b border-gray-200">
                <button
                  onClick={() => setActiveTab('preview')}
                  className={`pb-2 px-1 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'preview'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Preview
                </button>
                <button
                  onClick={() => setActiveTab('versions')}
                  className={`pb-2 px-1 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'versions'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Versions ({document.versions.length})
                </button>
                <button
                  onClick={() => setActiveTab('comments')}
                  className={`pb-2 px-1 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'comments'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Comments ({document.comments.length})
                </button>
              </div>
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === 'preview' && (
                <div className="bg-gray-50 rounded-xl p-12 min-h-[500px] flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-4">{getFileIcon()}</div>
                    <p className="text-gray-600 mb-4">
                      Document preview will be available here
                    </p>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                      <Download className="w-4 h-4 inline mr-2" />
                      Download to View
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'versions' && (
                <div className="space-y-3">
                  {document.versions.map((version) => (
                    <div
                      key={version.version}
                      className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold">
                            v{version.version}
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <h4 className="text-sm font-semibold text-gray-900">
                                Version {version.version}
                              </h4>
                              {version.version === document.currentVersion && (
                                <Badge variant="success" size="sm">Current</Badge>
                              )}
                            </div>
                            <div className="flex items-center space-x-3 text-xs text-gray-600 mt-1">
                              <span>{version.uploadedBy.name}</span>
                              <span>•</span>
                              <span>{new Date(version.uploadedAt).toLocaleString()}</span>
                              <span>•</span>
                              <span>{formatFileSize(version.fileSize)}</span>
                            </div>
                            {version.changes && (
                              <p className="text-xs text-gray-600 mt-2">{version.changes}</p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                            View
                          </button>
                          <button className="px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                            <Download className="w-4 h-4" />
                          </button>
                          {version.version !== document.currentVersion && (
                            <button className="px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                              Restore
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'comments' && (
                <div className="space-y-4">
                  {/* Add Comment */}
                  <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Add a comment... Use @ to mention teammates"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      rows={3}
                    />
                    <div className="flex items-center justify-between mt-3">
                      <p className="text-xs text-gray-500">
                        Tip: Use @name to mention teammates
                      </p>
                      <button
                        onClick={handleAddComment}
                        className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                        disabled={!newComment.trim()}
                      >
                        Post Comment
                      </button>
                    </div>
                  </div>

                  {/* Comments List */}
                  {document.comments.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                      <MessageSquare className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                      <p>No comments yet. Be the first to comment!</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {document.comments.map((comment) => (
                        <div
                          key={comment.id}
                          className="bg-white border border-gray-200 rounded-lg p-4"
                        >
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
                              {comment.author.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center space-x-2">
                                <span className="text-sm font-semibold text-gray-900">
                                  {comment.author.name}
                                </span>
                                <span className="text-xs text-gray-500">
                                  {new Date(comment.createdAt).toLocaleString()}
                                </span>
                                {comment.isResolved && (
                                  <Badge variant="success" size="sm">
                                    <CheckCircle2 className="w-3 h-3 inline mr-1" />
                                    Resolved
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-gray-700 mt-2">{comment.text}</p>
                              <div className="flex items-center space-x-4 mt-3 text-xs">
                                <button className="text-gray-600 hover:text-blue-600">Reply</button>
                                {!comment.isResolved && (
                                  <button className="text-gray-600 hover:text-green-600">
                                    Mark as Resolved
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="w-80 border-l border-gray-200 bg-gray-50 overflow-y-auto">
            <div className="p-6 space-y-6">
              {/* Document Details */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Details</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <User className="w-4 h-4" />
                    <span>Uploaded by {document.uploadedBy.name}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{new Date(document.uploadedAt).toLocaleString()}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <FileText className="w-4 h-4" />
                    <span>{document.type.toUpperCase()} • {formatFileSize(document.fileSize)}</span>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {document.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                  <button className="px-2 py-1 border border-dashed border-gray-300 text-gray-600 text-xs rounded-md hover:border-blue-400 hover:text-blue-600">
                    + Add Tag
                  </button>
                </div>
              </div>

              {/* Linked Tasks */}
              {document.linkedToTasks.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">
                    Linked Tasks ({document.linkedToTasks.length})
                  </h3>
                  <div className="space-y-2">
                    {document.linkedToTasks.map((taskId) => (
                      <div
                        key={taskId}
                        className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm hover:shadow-sm transition-shadow cursor-pointer"
                      >
                        <div className="flex items-center space-x-2">
                          <LinkIcon className="w-3 h-3 text-gray-400" />
                          <span className="text-gray-700">Task {taskId}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Linked Findings */}
              {document.linkedToFindings.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">
                    Linked Findings ({document.linkedToFindings.length})
                  </h3>
                  <div className="space-y-2">
                    {document.linkedToFindings.map((findingId) => (
                      <div
                        key={findingId}
                        className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm hover:shadow-sm transition-shadow cursor-pointer"
                      >
                        <div className="flex items-center space-x-2">
                          <LinkIcon className="w-3 h-3 text-gray-400" />
                          <span className="text-gray-700">Finding {findingId}</span>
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

export default DocumentPreviewModal;
