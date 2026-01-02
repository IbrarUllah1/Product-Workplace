import React from 'react';
import { ClientTaskList, getMockClientData } from '../components/client/ClientTaskList';

const ClientPortal: React.FC = () => {
  const { documents, responses, meetings } = getMockClientData();

  const handleDocumentUpload = (documentId: string, files: FileList) => {
    console.log(`Uploading ${files.length} file(s) for document ${documentId}`);
    // TODO: Implement actual file upload to backend
    // For now, just log the files
    Array.from(files).forEach(file => {
      console.log(`- ${file.name} (${(file.size / 1024).toFixed(1)} KB)`);
    });
  };

  const handleResponseSubmit = (responseId: string, text: string) => {
    console.log(`Submitting response for ${responseId}:`, text);
    // TODO: Implement actual response submission to backend
  };

  const handleJoinMeeting = (meetingId: string) => {
    console.log(`Joining meeting ${meetingId}`);
    // TODO: Open meeting link in new window
    // window.open(meetingLink, '_blank');
  };

  return (
    <ClientTaskList
      clientName="ABC CORPORATION"
      documents={documents}
      responses={responses}
      meetings={meetings}
      onDocumentUpload={handleDocumentUpload}
      onResponseSubmit={handleResponseSubmit}
      onJoinMeeting={handleJoinMeeting}
    />
  );
};

export default ClientPortal;
