import React, { useState } from 'react';
import { FileText, Image, FileSpreadsheet, Download, Eye, X, Link as LinkIcon } from 'lucide-react';
import { mockDocuments, type AuditDocument } from '../../data/documentMockData';
import Badge from '../shared/Badge';
import DocumentViewerModal from '../DocumentViewerModal';

interface FindingDocumentsProps {
  findingId: string;
  linkedDocuments: string[]; // Array of document IDs
  onLinkDocument?: (documentId: string) => void;
  onUnlinkDocument?: (documentId: string) => void;
}

const FindingDocuments: React.FC<FindingDocumentsProps> = ({
  findingId,
  linkedDocuments,
  onLinkDocument,
  onUnlinkDocument
}) => {
  const [showPreview, setShowPreview] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<AuditDocument | null>(null);
  const [showLinkModal, setShowLinkModal] = useState(false);

  // Get linked document objects
  const linkedDocs = mockDocuments.filter(doc => linkedDocuments.includes(doc.id));

  // Get available documents to link (not already linked)
  const availableDocs = mockDocuments.filter(doc => !linkedDocuments.includes(doc.id));

  const getDocIcon = (type: AuditDocument['type']) => {
    switch (type) {
      case 'pdf':
        return <FileText className="w-5 h-5 text-red-500" />;
      case 'excel':
      case 'csv':
        return <FileSpreadsheet className="w-5 h-5 text-green-500" />;
      case 'word':
        return <FileText className="w-5 h-5 text-blue-500" />;
      case 'image':
        return <Image className="w-5 h-5 text-purple-500" />;
      default:
        return <FileText className="w-5 h-5 text-gray-500" />;
    }
  };

  const handlePreview = (doc: AuditDocument) => {
    setSelectedDocument(doc);
    setShowPreview(true);
  };

  const handleLinkDocument = (documentId: string) => {
    if (onLinkDocument) {
      onLinkDocument(documentId);
    }
    setShowLinkModal(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-900">Evidence Documents</h3>
        <button
          onClick={() => setShowLinkModal(true)}
          className="flex items-center space-x-1 text-sm text-blue-600 hover:text-blue-700"
        >
          <LinkIcon className="w-4 h-4" />
          <span>Link Document</span>
        </button>
      </div>

      {linkedDocs.length === 0 ? (
        <div className="text-center py-6 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-600 mb-3">No documents linked to this finding</p>
          <button
            onClick={() => setShowLinkModal(true)}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Link a document
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {linkedDocs.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
            >
              {getDocIcon(doc.type)}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{doc.name}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge variant="neutral" size="sm">
                    {doc.type.toUpperCase()}
                  </Badge>
                  <span className="text-xs text-gray-500">
                    v{doc.currentVersion} • {doc.size}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handlePreview(doc)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                  title="Preview"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <a
                  href={doc.url}
                  download
                  className="p-2 text-green-600 hover:bg-green-50 rounded transition-colors"
                  title="Download"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Download className="w-4 h-4" />
                </a>
                {onUnlinkDocument && (
                  <button
                    onClick={() => onUnlinkDocument(doc.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                    title="Unlink"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Link Document Modal */}
      {showLinkModal && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowLinkModal(false)}
        >
          <div
            className="bg-white rounded-xl max-w-2xl w-full max-h-[80vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Link Document to Finding</h2>
                <button
                  onClick={() => setShowLinkModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {availableDocs.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">All documents are already linked</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {availableDocs.map((doc) => (
                    <button
                      key={doc.id}
                      onClick={() => handleLinkDocument(doc.id)}
                      className="w-full flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-blue-50 hover:border-blue-300 border-2 border-transparent transition-all text-left"
                    >
                      {getDocIcon(doc.type)}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{doc.name}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge variant="neutral" size="sm">
                            {doc.category}
                          </Badge>
                          <span className="text-xs text-gray-500">
                            {doc.size} • Uploaded {doc.uploadedAt}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Document Preview Modal */}
      {showPreview && selectedDocument && (
        <DocumentViewerModal
          document={selectedDocument}
          onClose={() => {
            setShowPreview(false);
            setSelectedDocument(null);
          }}
        />
      )}
    </div>
  );
};

export default FindingDocuments;
