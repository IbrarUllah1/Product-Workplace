import { useState, useEffect } from 'react';
import { Document, Folder, DocumentVersion, getDocumentType, formatFileSize, getFileExtension } from '../types/document';
import DocumentViewerModal from './DocumentViewerModal';
import { loadMockDocumentData } from '../data/mockDocuments';
import { 
  Upload, FolderPlus, Search, Filter, Grid, List, File, FileText, 
  FileSpreadsheet, FileImage, Download, Trash2, Clock, Tag,
  ChevronRight, ChevronDown, Plus, X, Eye, MoreVertical, Database
} from 'lucide-react';

const STORAGE_KEY = 'audit_documents';
const FOLDERS_KEY = 'audit_folders';

export default function DocumentManager() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [folders, setFolders] = useState<Folder[]>([]);
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showNewFolderModal, setShowNewFolderModal] = useState(false);
  const [showVersionHistory, setShowVersionHistory] = useState(false);
  const [showViewerModal, setShowViewerModal] = useState(false);
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());
  const [isDragging, setIsDragging] = useState(false);

  // Load data from localStorage
  useEffect(() => {
    const savedDocs = localStorage.getItem(STORAGE_KEY);
    const savedFolders = localStorage.getItem(FOLDERS_KEY);
    
    if (savedDocs) setDocuments(JSON.parse(savedDocs));
    if (savedFolders) setFolders(JSON.parse(savedFolders));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    localStorage.setItem(FOLDERS_KEY, JSON.stringify(folders));
  }, [folders]);

  // File upload handler
  const handleFileUpload = async (files: FileList) => {
    const fileArray = Array.from(files);
    
    for (const file of fileArray) {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        const fileData = e.target?.result as string;
        const docType = getDocumentType(file.name, file.type);
        
        const newVersion: DocumentVersion = {
          id: `v-${Date.now()}-${Math.random()}`,
          versionNumber: 1,
          fileData,
          fileName: file.name,
          fileSize: file.size,
          uploadedBy: 'Current User',
          uploadedAt: new Date().toISOString(),
        };

        const newDocument: Document = {
          id: `doc-${Date.now()}-${Math.random()}`,
          name: file.name,
          type: docType,
          mimeType: file.type,
          folderId: selectedFolder,
          tags: [],
          currentVersion: 1,
          versions: [newVersion],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          createdBy: 'Current User',
          size: file.size,
        };

        setDocuments(prev => [...prev, newDocument]);
      };

      reader.readAsDataURL(file);
    }
    
    setShowUploadModal(false);
  };

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  // Folder management
  const createFolder = (name: string, parentId: string | null = null) => {
    const newFolder: Folder = {
      id: `folder-${Date.now()}`,
      name,
      parentId,
      createdAt: new Date().toISOString(),
    };
    setFolders(prev => [...prev, newFolder]);
    setShowNewFolderModal(false);
  };

  const toggleFolder = (folderId: string) => {
    setExpandedFolders(prev => {
      const next = new Set(prev);
      if (next.has(folderId)) {
        next.delete(folderId);
      } else {
        next.add(folderId);
      }
      return next;
    });
  };

  // Document actions
  const deleteDocument = (docId: string) => {
    if (confirm('Are you sure you want to delete this document?')) {
      setDocuments(prev => prev.filter(d => d.id !== docId));
      if (selectedDocument?.id === docId) {
        setSelectedDocument(null);
      }
    }
  };

  const downloadDocument = (doc: Document, versionNumber?: number) => {
    const version = versionNumber 
      ? doc.versions.find(v => v.versionNumber === versionNumber)
      : doc.versions[doc.versions.length - 1];
    
    if (!version) return;

    const link = document.createElement('a');
    link.href = version.fileData;
    link.download = version.fileName;
    link.click();
  };

  const uploadNewVersion = (doc: Document, file: File) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const fileData = e.target?.result as string;
      const newVersionNumber = doc.currentVersion + 1;
      
      const newVersion: DocumentVersion = {
        id: `v-${Date.now()}-${Math.random()}`,
        versionNumber: newVersionNumber,
        fileData,
        fileName: file.name,
        fileSize: file.size,
        uploadedBy: 'Current User',
        uploadedAt: new Date().toISOString(),
      };

      setDocuments(prev => prev.map(d => 
        d.id === doc.id 
          ? {
              ...d,
              currentVersion: newVersionNumber,
              versions: [...d.versions, newVersion],
              size: file.size,
              updatedAt: new Date().toISOString(),
            }
          : d
      ));
    };

    reader.readAsDataURL(file);
  };

  // Filter documents
  const filteredDocuments = documents.filter(doc => {
    if (selectedFolder && doc.folderId !== selectedFolder) return false;
    if (searchQuery && !doc.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  // Get folder tree
  const getFolderTree = (parentId: string | null = null): Folder[] => {
    return folders.filter(f => f.parentId === parentId);
  };

  // Load mock data
  const handleLoadMockData = () => {
    loadMockDocumentData();
    // Reload from localStorage
    const savedDocs = localStorage.getItem(STORAGE_KEY);
    const savedFolders = localStorage.getItem(FOLDERS_KEY);
    if (savedDocs) setDocuments(JSON.parse(savedDocs));
    if (savedFolders) setFolders(JSON.parse(savedFolders));
  };

  // View document
  const viewDocument = (doc: Document) => {
    setSelectedDocument(doc);
    setShowViewerModal(true);
  };

  // Get document icon
  const getDocumentIcon = (type: string) => {
    switch (type) {
      case 'pdf': return <FileText className="w-8 h-8 text-red-500" />;
      case 'excel': return <FileSpreadsheet className="w-8 h-8 text-green-500" />;
      case 'word': return <FileText className="w-8 h-8 text-blue-500" />;
      case 'image': return <FileImage className="w-8 h-8 text-purple-500" />;
      default: return <File className="w-8 h-8 text-gray-500" />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left Sidebar - Folder Tree */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <button
            onClick={() => setShowNewFolderModal(true)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <FolderPlus className="w-4 h-4" />
            New Folder
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div
            className={`cursor-pointer p-2 rounded-lg hover:bg-gray-100 ${
              selectedFolder === null ? 'bg-blue-50 text-blue-600' : ''
            }`}
            onClick={() => setSelectedFolder(null)}
          >
            All Documents
          </div>

          {/* Folder Tree */}
          <FolderTree
            folders={folders}
            parentId={null}
            level={0}
            selectedFolder={selectedFolder}
            expandedFolders={expandedFolders}
            onSelectFolder={setSelectedFolder}
            onToggleFolder={toggleFolder}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">Document Management</h1>
            <div className="flex items-center gap-2">
              {documents.length === 0 && (
                <button
                  onClick={handleLoadMockData}
                  className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                  title="Load sample audit documents"
                >
                  <Database className="w-4 h-4" />
                  Load Sample Data
                </button>
              )}
              <button
                onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                {viewMode === 'grid' ? <List className="w-5 h-5" /> : <Grid className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setShowUploadModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <Upload className="w-4 h-4" />
                Upload Files
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Documents Area */}
        <div
          className={`flex-1 overflow-y-auto p-6 ${isDragging ? 'bg-blue-50 border-4 border-dashed border-blue-400' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {isDragging ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <Upload className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                <p className="text-xl text-blue-600 font-semibold">Drop files here to upload</p>
              </div>
            </div>
          ) : filteredDocuments.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 mb-2">No documents yet</p>
                <button
                  onClick={() => setShowUploadModal(true)}
                  className="text-blue-600 hover:text-blue-700"
                >
                  Upload your first document
                </button>
              </div>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filteredDocuments.map(doc => (
                <DocumentCard
                  key={doc.id}
                  document={doc}
                  onSelect={viewDocument}
                  onDelete={deleteDocument}
                  onDownload={downloadDocument}
                />
              ))}
            </div>
          ) : (
            <DocumentList
              documents={filteredDocuments}
              onSelect={viewDocument}
              onDelete={deleteDocument}
              onDownload={downloadDocument}
              onShowVersions={(doc) => {
                setSelectedDocument(doc);
                setShowVersionHistory(true);
              }}
            />
          )}
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <Modal onClose={() => setShowUploadModal(false)} title="Upload Documents">
          <UploadModal onUpload={handleFileUpload} onClose={() => setShowUploadModal(false)} />
        </Modal>
      )}

      {/* New Folder Modal */}
      {showNewFolderModal && (
        <Modal onClose={() => setShowNewFolderModal(false)} title="Create New Folder">
          <NewFolderModal onCreate={createFolder} onClose={() => setShowNewFolderModal(false)} />
        </Modal>
      )}

      {/* Version History Modal */}
      {showVersionHistory && selectedDocument && (
        <Modal onClose={() => setShowVersionHistory(false)} title="Version History">
          <VersionHistory
            document={selectedDocument}
            onDownload={downloadDocument}
            onUploadNew={(file) => {
              uploadNewVersion(selectedDocument, file);
              setShowVersionHistory(false);
            }}
            onClose={() => setShowVersionHistory(false)}
          />
        </Modal>
      )}

      {/* Document Viewer Modal */}
      {showViewerModal && selectedDocument && (
        <DocumentViewerModal
          document={selectedDocument}
          onClose={() => {
            setShowViewerModal(false);
            setSelectedDocument(null);
          }}
        />
      )}
    </div>
  );
}

// Supporting Components
interface FolderTreeProps {
  folders: Folder[];
  parentId: string | null;
  level: number;
  selectedFolder: string | null;
  expandedFolders: Set<string>;
  onSelectFolder: (id: string) => void;
  onToggleFolder: (id: string) => void;
}

function FolderTree({
  folders,
  parentId,
  level,
  selectedFolder,
  expandedFolders,
  onSelectFolder,
  onToggleFolder,
}: FolderTreeProps) {
  const childFolders = folders.filter(f => f.parentId === parentId);

  return (
    <>
      {childFolders.map(folder => {
        const hasChildren = folders.some(f => f.parentId === folder.id);
        const isExpanded = expandedFolders.has(folder.id);
        const isSelected = selectedFolder === folder.id;

        return (
          <div key={folder.id} style={{ marginLeft: `${level * 16}px` }}>
            <div
              className={`flex items-center gap-1 p-2 rounded-lg cursor-pointer hover:bg-gray-100 ${
                isSelected ? 'bg-blue-50 text-blue-600' : ''
              }`}
              onClick={() => onSelectFolder(folder.id)}
            >
              {hasChildren && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFolder(folder.id);
                  }}
                  className="p-1 hover:bg-gray-200 rounded"
                >
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
              )}
              <span className="text-sm">{folder.name}</span>
            </div>
            {isExpanded && (
              <FolderTree
                folders={folders}
                parentId={folder.id}
                level={level + 1}
                selectedFolder={selectedFolder}
                expandedFolders={expandedFolders}
                onSelectFolder={onSelectFolder}
                onToggleFolder={onToggleFolder}
              />
            )}
          </div>
        );
      })}
    </>
  );
}

interface DocumentCardProps {
  document: Document;
  onSelect: (doc: Document) => void;
  onDelete: (id: string) => void;
  onDownload: (doc: Document) => void;
}

function DocumentCard({ document, onSelect, onDelete, onDownload }: DocumentCardProps) {
  const getIcon = () => {
    switch (document.type) {
      case 'pdf': return <FileText className="w-12 h-12 text-red-500" />;
      case 'excel': return <FileSpreadsheet className="w-12 h-12 text-green-500" />;
      case 'word': return <FileText className="w-12 h-12 text-blue-500" />;
      case 'image': return <FileImage className="w-12 h-12 text-purple-500" />;
      default: return <File className="w-12 h-12 text-gray-500" />;
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-lg transition-shadow cursor-pointer group">
      <div className="flex flex-col items-center">
        <div className="mb-3">{getIcon()}</div>
        <p className="text-sm font-medium text-gray-900 text-center mb-1 truncate w-full">
          {document.name}
        </p>
        <p className="text-xs text-gray-500">{formatFileSize(document.size)}</p>
        <div className="flex gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelect(document);
            }}
            className="p-1 hover:bg-gray-100 rounded"
            title="View"
          >
            <Eye className="w-4 h-4 text-gray-600" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDownload(document);
            }}
            className="p-1 hover:bg-gray-100 rounded"
            title="Download"
          >
            <Download className="w-4 h-4 text-gray-600" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(document.id);
            }}
            className="p-1 hover:bg-red-100 rounded"
            title="Delete"
          >
            <Trash2 className="w-4 h-4 text-red-600" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface DocumentListProps {
  documents: Document[];
  onSelect: (doc: Document) => void;
  onDelete: (id: string) => void;
  onDownload: (doc: Document) => void;
  onShowVersions: (doc: Document) => void;
}

function DocumentList({ documents, onSelect, onDelete, onDownload, onShowVersions }: DocumentListProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'pdf': return <FileText className="w-5 h-5 text-red-500" />;
      case 'excel': return <FileSpreadsheet className="w-5 h-5 text-green-500" />;
      case 'word': return <FileText className="w-5 h-5 text-blue-500" />;
      case 'image': return <FileImage className="w-5 h-5 text-purple-500" />;
      default: return <File className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Name</th>
            <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Type</th>
            <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Size</th>
            <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Modified</th>
            <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase">Version</th>
            <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {documents.map(doc => (
            <tr key={doc.id} className="hover:bg-gray-50 cursor-pointer">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  {getIcon(doc.type)}
                  <span className="text-sm font-medium text-gray-900">{doc.name}</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <span className="text-sm text-gray-600">{getFileExtension(doc.name)}</span>
              </td>
              <td className="px-6 py-4">
                <span className="text-sm text-gray-600">{formatFileSize(doc.size)}</span>
              </td>
              <td className="px-6 py-4">
                <span className="text-sm text-gray-600">
                  {new Date(doc.updatedAt).toLocaleDateString()}
                </span>
              </td>
              <td className="px-6 py-4">
                <button
                  onClick={() => onShowVersions(doc)}
                  className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  <Clock className="w-4 h-4" />
                  v{doc.currentVersion}
                </button>
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => onSelect(doc)}
                    className="p-1 hover:bg-gray-100 rounded"
                    title="View"
                  >
                    <Eye className="w-4 h-4 text-gray-600" />
                  </button>
                  <button
                    onClick={() => onDownload(doc)}
                    className="p-1 hover:bg-gray-100 rounded"
                    title="Download"
                  >
                    <Download className="w-4 h-4 text-gray-600" />
                  </button>
                  <button
                    onClick={() => onDelete(doc.id)}
                    className="p-1 hover:bg-red-100 rounded"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface ModalProps {
  children: React.ReactNode;
  onClose: () => void;
  title: string;
}

function Modal({ children, onClose, title }: ModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">{title}</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

interface UploadModalProps {
  onUpload: (files: FileList) => void;
  onClose: () => void;
}

function UploadModal({ onUpload, onClose }: UploadModalProps) {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useState<HTMLInputElement | null>(null)[0];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onUpload(e.dataTransfer.files);
    }
  };

  return (
    <div>
      <div
        className={`border-2 border-dashed rounded-lg p-12 text-center ${
          dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-600 mb-2">Drag and drop files here, or click to browse</p>
        <p className="text-sm text-gray-500 mb-4">Supports PDF, Excel, Word, Images</p>
        <input
          type="file"
          multiple
          onChange={(e) => e.target.files && onUpload(e.target.files)}
          className="hidden"
          id="file-upload"
        />
        <label
          htmlFor="file-upload"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Choose Files
        </label>
      </div>
    </div>
  );
}

interface NewFolderModalProps {
  onCreate: (name: string) => void;
  onClose: () => void;
}

function NewFolderModal({ onCreate, onClose }: NewFolderModalProps) {
  const [folderName, setFolderName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (folderName.trim()) {
      onCreate(folderName.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Folder Name
        </label>
        <input
          type="text"
          value={folderName}
          onChange={(e) => setFolderName(e.target.value)}
          placeholder="Enter folder name"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          autoFocus
        />
      </div>
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!folderName.trim()}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Create Folder
        </button>
      </div>
    </form>
  );
}

interface VersionHistoryProps {
  document: Document;
  onDownload: (doc: Document, version: number) => void;
  onUploadNew: (file: File) => void;
  onClose: () => void;
}

function VersionHistory({ document, onDownload, onUploadNew, onClose }: VersionHistoryProps) {
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onUploadNew(e.target.files[0]);
    }
  };

  return (
    <div>
      <div className="mb-4">
        <label
          htmlFor="version-upload"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
        >
          <Upload className="w-4 h-4" />
          Upload New Version
        </label>
        <input
          type="file"
          id="version-upload"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      <div className="space-y-2">
        {document.versions
          .slice()
          .reverse()
          .map((version) => (
            <div
              key={version.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-gray-900">
                    Version {version.versionNumber}
                  </span>
                  {version.versionNumber === document.currentVersion && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600">
                  {formatFileSize(version.fileSize)} • {version.uploadedBy} •{' '}
                  {new Date(version.uploadedAt).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => onDownload(document, version.versionNumber)}
                className="p-2 hover:bg-gray-200 rounded-lg"
                title="Download"
              >
                <Download className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}
