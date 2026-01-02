import { useState } from 'react';
import { Document } from '../types/document';
import { X, ZoomIn, ZoomOut, Download, MessageSquare, Highlighter } from 'lucide-react';

interface DocumentViewerModalProps {
  document: Document;
  onClose: () => void;
}

export default function DocumentViewerModal({ document, onClose }: DocumentViewerModalProps) {
  const [zoom, setZoom] = useState(100);
  const currentVersion = document.versions[document.versions.length - 1];

  const handleDownload = () => {
    const link = window.document.createElement('a');
    link.href = currentVersion.fileData;
    link.download = currentVersion.fileName;
    link.click();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex flex-col z-50">
      {/* Header */}
      <div className="bg-gray-900 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-lg font-semibold">{document.name}</h2>
          <span className="text-sm text-gray-400">v{document.currentVersion}</span>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Zoom Controls */}
          {(document.type === 'pdf' || document.type === 'image') && (
            <div className="flex items-center gap-2 mr-4">
              <button
                onClick={() => setZoom(Math.max(25, zoom - 25))}
                className="p-2 hover:bg-gray-700 rounded"
                title="Zoom Out"
              >
                <ZoomOut className="w-5 h-5" />
              </button>
              <span className="text-sm w-16 text-center">{zoom}%</span>
              <button
                onClick={() => setZoom(Math.min(200, zoom + 25))}
                className="p-2 hover:bg-gray-700 rounded"
                title="Zoom In"
              >
                <ZoomIn className="w-5 h-5" />
              </button>
            </div>
          )}

          <button
            onClick={handleDownload}
            className="p-2 hover:bg-gray-700 rounded"
            title="Download"
          >
            <Download className="w-5 h-5" />
          </button>
          
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700 rounded"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto bg-gray-800 flex items-center justify-center p-8">
        {document.type === 'pdf' && (
          <PDFViewer fileData={currentVersion.fileData} zoom={zoom} />
        )}
        {document.type === 'image' && (
          <ImageViewer fileData={currentVersion.fileData} zoom={zoom} fileName={document.name} />
        )}
        {document.type === 'excel' && (
          <ExcelPreview fileData={currentVersion.fileData} fileName={document.name} />
        )}
        {document.type === 'word' && (
          <WordPreview fileName={document.name} />
        )}
        {document.type === 'other' && (
          <UnsupportedFile document={document} onDownload={handleDownload} />
        )}
      </div>
    </div>
  );
}

// PDF Viewer Component
interface PDFViewerProps {
  fileData: string;
  zoom: number;
}

function PDFViewer({ fileData, zoom }: PDFViewerProps) {
  return (
    <div className="w-full max-w-5xl">
      <div className="bg-white rounded-lg shadow-2xl overflow-hidden" style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top center' }}>
        <iframe
          src={fileData}
          className="w-full h-[800px]"
          title="PDF Viewer"
        />
      </div>
      <div className="mt-4 p-4 bg-gray-700 rounded-lg text-white text-sm">
        <p className="flex items-center gap-2 mb-2">
          <Highlighter className="w-4 h-4" />
          <strong>Note:</strong> PDF annotation features require a full PDF library (e.g., PDF.js or react-pdf)
        </p>
        <p className="text-gray-300">For now, you can view PDFs. Full annotation support coming soon!</p>
      </div>
    </div>
  );
}

// Image Viewer Component
interface ImageViewerProps {
  fileData: string;
  zoom: number;
  fileName: string;
}

function ImageViewer({ fileData, zoom, fileName }: ImageViewerProps) {
  return (
    <div className="flex items-center justify-center">
      <img
        src={fileData}
        alt={fileName}
        style={{ maxWidth: `${zoom}%`, maxHeight: `${zoom}%` }}
        className="rounded-lg shadow-2xl"
      />
    </div>
  );
}

// Excel Preview Component
interface ExcelPreviewProps {
  fileData: string;
  fileName: string;
}

function ExcelPreview({ fileData, fileName }: ExcelPreviewProps) {
  return (
    <div className="w-full max-w-5xl">
      <div className="bg-white rounded-lg shadow-2xl p-8">
        <div className="text-center mb-6">
          <div className="inline-block p-4 bg-green-100 rounded-full mb-4">
            <svg className="w-16 h-16 text-green-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/>
              <path d="M14 2v6h6"/>
              <path d="M8 13h8M8 17h8M8 9h2"/>
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Excel File Preview</h3>
          <p className="text-gray-600 mb-4">{fileName}</p>
          <p className="text-sm text-gray-500 mb-6">
            Full Excel preview requires a library like SheetJS (xlsx). For now, download the file to view in Excel.
          </p>
          <a
            href={fileData}
            download={fileName}
            className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            <Download className="w-5 h-5" />
            Download Excel File
          </a>
        </div>
        
        <div className="border-t border-gray-200 pt-6">
          <h4 className="font-semibold text-gray-900 mb-3">Coming Soon:</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Sheet preview with cell data
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Multiple sheet support
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Formula display
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Read-only grid view
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

// Word Preview Component
interface WordPreviewProps {
  fileName: string;
}

function WordPreview({ fileName }: WordPreviewProps) {
  return (
    <div className="w-full max-w-5xl">
      <div className="bg-white rounded-lg shadow-2xl p-8">
        <div className="text-center mb-6">
          <div className="inline-block p-4 bg-blue-100 rounded-full mb-4">
            <svg className="w-16 h-16 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"/>
              <path d="M14 2v6h6"/>
              <path d="M10 9h4M10 13h4M10 17h4"/>
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Word Document</h3>
          <p className="text-gray-600 mb-4">{fileName}</p>
          <p className="text-sm text-gray-500 mb-6">
            Word document preview requires a library like Mammoth.js. Download to view in Word.
          </p>
        </div>
      </div>
    </div>
  );
}

// Unsupported File Component
interface UnsupportedFileProps {
  document: Document;
  onDownload: () => void;
}

function UnsupportedFile({ document, onDownload }: UnsupportedFileProps) {
  return (
    <div className="w-full max-w-2xl">
      <div className="bg-white rounded-lg shadow-2xl p-8 text-center">
        <div className="inline-block p-4 bg-gray-100 rounded-full mb-4">
          <svg className="w-16 h-16 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Preview Not Available</h3>
        <p className="text-gray-600 mb-2">{document.name}</p>
        <p className="text-sm text-gray-500 mb-6">
          This file type cannot be previewed in the browser. Download it to view.
        </p>
        <button
          onClick={onDownload}
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Download className="w-5 h-5" />
          Download File
        </button>
      </div>
    </div>
  );
}
