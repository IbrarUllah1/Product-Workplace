import React from 'react';
import AIDocumentProcessor from '../components/ai/AIDocumentProcessor';
import { ProcessedDocument } from '../types/aiProcessor';

const AIProcessorPage: React.FC = () => {
  const handleDocumentProcessed = (document: ProcessedDocument) => {
    console.log('Document processed:', document.fileName);
    // TODO: Save to backend, update project folders
  };

  const handleFileUploaded = (file: File) => {
    console.log('File uploaded:', file.name);
    // TODO: Track upload analytics
  };

  return (
    <AIDocumentProcessor
      onDocumentProcessed={handleDocumentProcessed}
      onFileUploaded={handleFileUploaded}
    />
  );
};

export default AIProcessorPage;
