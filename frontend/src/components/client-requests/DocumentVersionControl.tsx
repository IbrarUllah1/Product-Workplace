import React, { useState } from 'react';
import { Clock, FileText, Download, Eye, RefreshCw, CheckCircle, AlertTriangle, User } from 'lucide-react';

export interface DocumentVersion {
  id: string;
  versionNumber: number;
  fileName: string;
  fileSize: number;
  uploadedBy: string;
  uploadedDate: string;
  status: 'current' | 'superseded' | 'rejected';
  changeNote?: string;
  reviewStatus?: 'pending' | 'approved' | 'rejected';
  reviewedBy?: string;
  reviewDate?: string;
  reviewNotes?: string;
}

interface DocumentVersionControlProps {
  documentId: string;
  versions: DocumentVersion[];
  onDownload: (versionId: string) => void;
  onRestore: (versionId: string) => void;
  onCompare?: (versionId1: string, versionId2: string) => void;
}

const DocumentVersionControl: React.FC<DocumentVersionControlProps> = ({
  documentId,
  versions,
  onDownload,
  onRestore,
  onCompare
}) => {
  const [selectedVersions, setSelectedVersions] = useState<string[]>([]);
  const [showCompareMode, setShowCompareMode] = useState(false);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const handleVersionSelect = (versionId: string) => {
    if (showCompareMode) {
      if (selectedVersions.includes(versionId)) {
        setSelectedVersions(selectedVersions.filter(id => id !== versionId));
      } else if (selectedVersions.length < 2) {
        setSelectedVersions([...selectedVersions, versionId]);
      }
    }
  };

  const handleCompare = () => {
    if (selectedVersions.length === 2 && onCompare) {
      onCompare(selectedVersions[0], selectedVersions[1]);
      setSelectedVersions([]);
      setShowCompareMode(false);
    }
  };

  const currentVersion = versions.find(v => v.status === 'current');

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="text-gray-600" size={20} />
            <h3 className="font-semibold text-gray-900">Version History</h3>
            <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
              {versions.length} versions
            </span>
          </div>
          {onCompare && (
            <button
              onClick={() => {
                setShowCompareMode(!showCompareMode);
                setSelectedVersions([]);
              }}
              className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                showCompareMode
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {showCompareMode ? 'Cancel Compare' : 'Compare Versions'}
            </button>
          )}
        </div>
        {showCompareMode && (
          <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-700">
              Select 2 versions to compare ({selectedVersions.length}/2 selected)
            </p>
            {selectedVersions.length === 2 && (
              <button
                onClick={handleCompare}
                className="mt-2 px-4 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
              >
                Compare Selected Versions
              </button>
            )}
          </div>
        )}
      </div>

      <div className="divide-y divide-gray-200">
        {versions.map((version, index) => (
          <div
            key={version.id}
            className={`p-4 hover:bg-gray-50 transition-colors ${
              showCompareMode && selectedVersions.includes(version.id) ? 'bg-blue-50' : ''
            } ${showCompareMode ? 'cursor-pointer' : ''}`}
            onClick={() => showCompareMode && handleVersionSelect(version.id)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                {/* Version Header */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold text-gray-900">
                    Version {version.versionNumber}
                  </span>
                  {version.status === 'current' && (
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-medium">
                      Current
                    </span>
                  )}
                  {version.status === 'rejected' && (
                    <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded-full font-medium">
                      Rejected
                    </span>
                  )}
                  {version.reviewStatus === 'approved' && (
                    <CheckCircle size={16} className="text-green-600" />
                  )}
                  {version.reviewStatus === 'pending' && (
                    <AlertTriangle size={16} className="text-yellow-600" />
                  )}
                </div>

                {/* File Info */}
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                  <div className="flex items-center gap-1">
                    <FileText size={14} />
                    <span>{version.fileName}</span>
                  </div>
                  <span>{formatFileSize(version.fileSize)}</span>
                </div>

                {/* Upload Info */}
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-2">
                  <div className="flex items-center gap-1">
                    <User size={12} />
                    <span>Uploaded by {version.uploadedBy}</span>
                  </div>
                  <span>{new Date(version.uploadedDate).toLocaleString()}</span>
                </div>

                {/* Change Note */}
                {version.changeNote && (
                  <div className="mt-2 p-2 bg-gray-100 rounded text-sm text-gray-700">
                    <span className="font-medium">Note: </span>
                    {version.changeNote}
                  </div>
                )}

                {/* Review Info */}
                {version.reviewStatus && version.reviewedBy && (
                  <div className="mt-2 p-2 bg-blue-50 border-l-4 border-blue-500 rounded text-sm">
                    <div className="flex items-center gap-1 text-blue-700 mb-1">
                      <CheckCircle size={14} />
                      <span className="font-medium">
                        {version.reviewStatus === 'approved' ? 'Approved' : 'Reviewed'} by {version.reviewedBy}
                      </span>
                    </div>
                    {version.reviewDate && (
                      <div className="text-blue-600 text-xs">
                        {new Date(version.reviewDate).toLocaleString()}
                      </div>
                    )}
                    {version.reviewNotes && (
                      <div className="mt-1 text-blue-700">{version.reviewNotes}</div>
                    )}
                  </div>
                )}
              </div>

              {/* Actions */}
              {!showCompareMode && (
                <div className="flex items-center gap-2 ml-4">
                  <button
                    onClick={() => onDownload(version.id)}
                    className="p-2 text-gray-600 hover:text-primary-600 hover:bg-gray-100 rounded-lg transition-colors"
                    title="Download"
                  >
                    <Download size={18} />
                  </button>
                  {version.status !== 'current' && (
                    <button
                      onClick={() => onRestore(version.id)}
                      className="p-2 text-gray-600 hover:text-green-600 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Restore this version"
                    >
                      <RefreshCw size={18} />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {versions.length === 0 && (
        <div className="p-8 text-center text-gray-500">
          <Clock size={48} className="mx-auto mb-3 text-gray-400" />
          <p className="font-medium">No version history available</p>
          <p className="text-sm mt-1">Upload a document to start tracking versions</p>
        </div>
      )}
    </div>
  );
};

export default DocumentVersionControl;
