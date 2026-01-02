import React from 'react';
import { FileText, FileSpreadsheet, File as FileIcon } from 'lucide-react';

interface DocumentPreviewProps {
  fileName: string;
  mimeType: string;
  fileData?: string;
  thumbnailUrl?: string;
  size?: 'small' | 'medium' | 'large';
}

const DocumentPreview: React.FC<DocumentPreviewProps> = ({
  fileName,
  mimeType,
  fileData,
  thumbnailUrl,
  size = 'medium',
}) => {
  const sizeClasses = {
    small: 'w-12 h-12',
    medium: 'w-24 h-24',
    large: 'w-48 h-48',
  };

  const iconSizeClasses = {
    small: 'w-6 h-6',
    medium: 'w-12 h-12',
    large: 'w-24 h-24',
  };

  const getFileIcon = () => {
    const iconClass = iconSizeClasses[size];
    if (mimeType.includes('pdf')) return <FileText className={`${iconClass} text-red-500`} />;
    if (mimeType.includes('sheet') || mimeType.includes('excel'))
      return <FileSpreadsheet className={`${iconClass} text-green-500`} />;
    return <FileIcon className={`${iconClass} text-gray-500`} />;
  };

  // Show image preview for image files
  if (mimeType.includes('image') && (fileData || thumbnailUrl)) {
    return (
      <div className={`${sizeClasses[size]} relative rounded-lg overflow-hidden bg-gray-100`}>
        <img
          src={thumbnailUrl || fileData}
          alt={fileName}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  // Show PDF preview (first page thumbnail if available)
  if (mimeType.includes('pdf') && thumbnailUrl) {
    return (
      <div className={`${sizeClasses[size]} relative rounded-lg overflow-hidden bg-gray-100`}>
        <img
          src={thumbnailUrl}
          alt={fileName}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <FileText className="w-8 h-8 text-white" />
        </div>
      </div>
    );
  }

  // Default icon preview
  return (
    <div className={`${sizeClasses[size]} flex items-center justify-center bg-gray-100 rounded-lg`}>
      {getFileIcon()}
    </div>
  );
};

export default DocumentPreview;
