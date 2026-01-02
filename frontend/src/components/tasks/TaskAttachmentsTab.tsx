import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { 
  Upload, FileText, Image as ImageIcon, FileSpreadsheet, File as FileIcon,
  Download, Trash2, Eye, ExternalLink, Clock
} from 'lucide-react';
import { Task, TaskAttachment } from '../../types/task';

interface TaskAttachmentsTabProps {
  task: Task;
  onUpdate: (task: Task) => void;
}

const TaskAttachmentsTab: React.FC<TaskAttachmentsTabProps> = ({ task, onUpdate }) => {
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});

  const getFileIcon = (mimeType: string) => {
    if (mimeType.includes('pdf')) return <FileText className="w-6 h-6 text-red-500" />;
    if (mimeType.includes('image')) return <ImageIcon className="w-6 h-6 text-blue-500" />;
    if (mimeType.includes('sheet') || mimeType.includes('excel')) return <FileSpreadsheet className="w-6 h-6 text-green-500" />;
    return <FileIcon className="w-6 h-6 text-gray-500" />;
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' at ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    // Simulate file upload with progress
    acceptedFiles.forEach((file) => {
      const fileId = Math.random().toString(36).substr(2, 9);
      
      // Simulate upload progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setUploadProgress(prev => ({ ...prev, [fileId]: progress }));
        
        if (progress >= 100) {
          clearInterval(interval);
          
          // Convert file to base64
          const reader = new FileReader();
          reader.onload = (e) => {
            const newAttachment: TaskAttachment = {
              id: fileId,
              taskId: task.id,
              fileName: file.name,
              fileSize: file.size,
              mimeType: file.type,
              fileData: e.target?.result as string,
              uploadedBy: task.assignee || task.createdBy,
              uploadedAt: new Date().toISOString(),
            };

            const updatedTask = {
              ...task,
              attachments: [...task.attachments, newAttachment],
            };
            onUpdate(updatedTask);
            
            // Remove progress indicator
            setTimeout(() => {
              setUploadProgress(prev => {
                const newProgress = { ...prev };
                delete newProgress[fileId];
                return newProgress;
              });
            }, 500);
          };
          reader.readAsDataURL(file);
        }
      }, 100);
    });
  }, [task, onUpdate]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: true,
  });

  const handleDelete = (attachmentId: string) => {
    if (confirm('Are you sure you want to delete this attachment?')) {
      const updatedTask = {
        ...task,
        attachments: task.attachments.filter(att => att.id !== attachmentId),
      };
      onUpdate(updatedTask);
    }
  };

  const handleDownload = (attachment: TaskAttachment) => {
    if (attachment.fileData) {
      const link = document.createElement('a');
      link.href = attachment.fileData;
      link.download = attachment.fileName;
      link.click();
    }
  };

  const handlePreview = (attachment: TaskAttachment) => {
    if (attachment.fileData) {
      window.open(attachment.fileData, '_blank');
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${
          isDragActive
            ? 'border-primary-500 bg-primary-50'
            : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
        }`}
      >
        <input {...getInputProps()} />
        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-700 font-medium mb-1">
          {isDragActive ? 'Drop files here...' : 'Drag & drop files here'}
        </p>
        <p className="text-sm text-gray-500">or click to browse</p>
        <p className="text-xs text-gray-400 mt-2">
          Supports: PDF, Excel, Word, Images (max 50MB each)
        </p>
      </div>

      {/* Upload Progress */}
      {Object.keys(uploadProgress).length > 0 && (
        <div className="space-y-2">
          {Object.entries(uploadProgress).map(([id, progress]) => (
            <div key={id} className="bg-blue-50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-700">Uploading...</span>
                <span className="text-sm font-medium text-blue-600">{progress}%</span>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Attachments List */}
      {task.attachments.length > 0 ? (
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-gray-700">
            Attached Files ({task.attachments.length})
          </h3>
          <div className="space-y-2">
            {task.attachments.map((attachment) => (
              <div
                key={attachment.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  {getFileIcon(attachment.mimeType)}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">
                      {attachment.fileName}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                      <span>{formatFileSize(attachment.fileSize)}</span>
                      <span>•</span>
                      <span>Uploaded by {attachment.uploadedBy.name}</span>
                      <span>•</span>
                      <Clock size={12} className="inline" />
                      <span>{formatDate(attachment.uploadedAt)}</span>
                    </div>
                    {attachment.documentId && (
                      <div className="flex items-center gap-1 mt-1">
                        <ExternalLink size={12} className="text-blue-500" />
                        <span className="text-xs text-blue-600">Linked to Document System</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 ml-4">
                  <button
                    onClick={() => handlePreview(attachment)}
                    className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Preview"
                  >
                    <Eye size={18} />
                  </button>
                  <button
                    onClick={() => handleDownload(attachment)}
                    className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                    title="Download"
                  >
                    <Download size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(attachment.id)}
                    className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          <FileIcon className="w-16 h-16 text-gray-300 mx-auto mb-3" />
          <p>No attachments yet</p>
          <p className="text-sm mt-1">Upload files to get started</p>
        </div>
      )}

      {/* Link Existing Document */}
      <div className="pt-4 border-t border-gray-200">
        <button className="w-full px-4 py-2 text-primary-600 border border-primary-600 rounded-lg hover:bg-primary-50 transition-colors flex items-center justify-center gap-2">
          <ExternalLink size={18} />
          <span>Link Existing Document</span>
        </button>
      </div>
    </div>
  );
};

export default TaskAttachmentsTab;
