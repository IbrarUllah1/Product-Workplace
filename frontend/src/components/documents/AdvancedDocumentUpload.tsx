import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { 
  Upload, X, CheckCircle, AlertCircle, FileText, Image as ImageIcon,
  FileSpreadsheet, File, Loader2, FolderOpen
} from 'lucide-react';

interface UploadFile {
  id: string;
  file: File;
  preview?: string;
  progress: number;
  status: 'pending' | 'uploading' | 'completed' | 'error';
  error?: string;
  speed?: string;
}

interface AdvancedDocumentUploadProps {
  folderId?: string;
  onUploadComplete: (files: File[]) => void;
  onClose?: () => void;
}

const AdvancedDocumentUpload: React.FC<AdvancedDocumentUploadProps> = ({
  onUploadComplete,
  onClose
}) => {
  const [uploadFiles, setUploadFiles] = useState<UploadFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const getFileIcon = (file: File) => {
    const type = file.type;
    if (type.includes('pdf')) return <FileText className="w-8 h-8 text-red-500" />;
    if (type.includes('image')) return <ImageIcon className="w-8 h-8 text-blue-500" />;
    if (type.includes('sheet') || type.includes('excel')) return <FileSpreadsheet className="w-8 h-8 text-green-500" />;
    return <File className="w-8 h-8 text-gray-500" />;
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newFiles: UploadFile[] = acceptedFiles.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
      progress: 0,
      status: 'pending'
    }));

    setUploadFiles(prev => [...prev, ...newFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'image/*': ['.png', '.jpg', '.jpeg', '.gif'],
      'text/csv': ['.csv']
    },
    maxSize: 50 * 1024 * 1024, // 50MB
    multiple: true
  });

  const removeFile = (id: string) => {
    setUploadFiles(prev => prev.filter(f => f.id !== id));
  };

  const startUpload = async () => {
    setIsUploading(true);

    for (const uploadFile of uploadFiles) {
      if (uploadFile.status === 'completed') continue;

      setUploadFiles(prev =>
        prev.map(f =>
          f.id === uploadFile.id ? { ...f, status: 'uploading' as const } : f
        )
      );

      // Simulate upload with progress
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise(resolve => setTimeout(resolve, 150));
        
        const speed = `${(uploadFile.file.size / 1024 / 1024 / (progress / 100 + 0.1)).toFixed(1)} MB/s`;
        
        setUploadFiles(prev =>
          prev.map(f =>
            f.id === uploadFile.id ? { ...f, progress, speed } : f
          )
        );
      }

      setUploadFiles(prev =>
        prev.map(f =>
          f.id === uploadFile.id ? { ...f, status: 'completed' as const, progress: 100 } : f
        )
      );
    }

    setIsUploading(false);
    
    // Call completion handler
    const completedFiles = uploadFiles.map(uf => uf.file);
    setTimeout(() => {
      onUploadComplete(completedFiles);
      if (onClose) onClose();
    }, 1000);
  };

  const canStartUpload = uploadFiles.length > 0 && !isUploading;
  const completedCount = uploadFiles.filter(f => f.status === 'completed').length;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Upload className="w-6 h-6 text-blue-600" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Upload Documents</h2>
              <p className="text-sm text-gray-500">
                {uploadFiles.length > 0 
                  ? `${completedCount}/${uploadFiles.length} files uploaded`
                  : 'Drag and drop files or click to browse'
                }
              </p>
            </div>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          )}
        </div>

        {/* Drop Zone */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {uploadFiles.length === 0 ? (
            <div
              {...getRootProps()}
              className={`
                border-2 border-dashed rounded-xl p-12 text-center cursor-pointer
                transition-all duration-200
                ${isDragActive 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50/50'
                }
              `}
            >
              <input {...getInputProps()} />
              
              <Upload className={`w-20 h-20 mx-auto mb-4 ${isDragActive ? 'text-blue-600' : 'text-gray-400'}`} />
              
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {isDragActive ? 'Drop files here!' : 'Drop files or click to browse'}
              </h3>
              
              <p className="text-gray-600 mb-6">
                Supported: PDF, Word, Excel, Images, CSV • Max 50MB per file
              </p>

              <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <FileText className="w-5 h-5" />
                  <span>Documents</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FileSpreadsheet className="w-5 h-5" />
                  <span>Spreadsheets</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ImageIcon className="w-5 h-5" />
                  <span>Images</span>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Add more files zone */}
              <div
                {...getRootProps()}
                className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50/50 transition-colors"
              >
                <input {...getInputProps()} />
                <p className="text-sm text-gray-600">
                  <Upload className="w-4 h-4 inline mr-2" />
                  Click or drag to add more files
                </p>
              </div>

              {/* File List */}
              <div className="space-y-2">
                {uploadFiles.map(uploadFile => (
                  <div
                    key={uploadFile.id}
                    className="bg-white border border-gray-200 rounded-lg p-4 flex items-center space-x-4 hover:shadow-md transition-shadow"
                  >
                    {/* Preview/Icon */}
                    <div className="flex-shrink-0">
                      {uploadFile.preview ? (
                        <img
                          src={uploadFile.preview}
                          alt={uploadFile.file.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                      ) : (
                        getFileIcon(uploadFile.file)
                      )}
                    </div>

                    {/* File Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {uploadFile.file.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatFileSize(uploadFile.file.size)}
                        {uploadFile.speed && ` • ${uploadFile.speed}`}
                      </p>

                      {/* Progress Bar */}
                      {uploadFile.status !== 'pending' && (
                        <div className="mt-2">
                          <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                            <span>
                              {uploadFile.status === 'uploading' && 'Uploading...'}
                              {uploadFile.status === 'completed' && 'Completed'}
                              {uploadFile.status === 'error' && 'Failed'}
                            </span>
                            <span>{uploadFile.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-1.5">
                            <div
                              className={`h-1.5 rounded-full transition-all duration-300 ${
                                uploadFile.status === 'completed' ? 'bg-green-500' :
                                uploadFile.status === 'error' ? 'bg-red-500' :
                                'bg-blue-500'
                              }`}
                              style={{ width: `${uploadFile.progress}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Status Icon */}
                    <div className="flex-shrink-0">
                      {uploadFile.status === 'pending' && (
                        <button
                          onClick={() => removeFile(uploadFile.id)}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          <X className="w-4 h-4 text-gray-400" />
                        </button>
                      )}
                      {uploadFile.status === 'uploading' && (
                        <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
                      )}
                      {uploadFile.status === 'completed' && (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      )}
                      {uploadFile.status === 'error' && (
                        <AlertCircle className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {uploadFiles.length > 0 && (
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center justify-between">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <FolderOpen className="w-4 h-4" />
              <span>{uploadFiles.length} file{uploadFiles.length !== 1 ? 's' : ''} ready</span>
            </div>
            <div className="flex items-center space-x-3">
              {onClose && (
                <button
                  onClick={onClose}
                  className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
                  disabled={isUploading}
                >
                  Cancel
                </button>
              )}
              <button
                onClick={startUpload}
                disabled={!canStartUpload}
                className={`
                  px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2
                  ${canStartUpload
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }
                `}
              >
                {isUploading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Uploading...</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    <span>Upload Files</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdvancedDocumentUpload;
