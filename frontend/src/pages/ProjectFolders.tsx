import React, { useState } from 'react';
import { ProjectFolderView } from '../components/folders/ProjectFolderView';
import { createMockProjectStructure } from '../utils/mockProjectStructure';
import { Folder, Document } from '../types/folder';

const ProjectFolders: React.FC = () => {
  const [project] = useState(createMockProjectStructure());
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);

  const handleFolderSelect = (folder: Folder) => {
    console.log('Folder selected:', folder.name);
    setSelectedFolderId(folder.id);
  };

  const handleDocumentClick = (document: Document) => {
    console.log('Document clicked:', document.name);
    // TODO: Open document viewer/download
  };

  const handleUpload = (folderId: string, files: FileList) => {
    console.log('Upload to folder:', folderId);
    console.log('Files:', Array.from(files).map(f => f.name));
    // TODO: Implement file upload to backend
  };

  const handleCreateFolder = (parentId: string, folderName: string) => {
    console.log('Create folder:', folderName, 'in parent:', parentId);
    // TODO: Implement folder creation
  };

  const handleAssignTeamMember = (folderId: string, memberId: string) => {
    console.log('Assign member:', memberId, 'to folder:', folderId);
    // TODO: Implement team member assignment
  };

  const handleLockFolder = (folderId: string) => {
    console.log('Toggle lock for folder:', folderId);
    // TODO: Implement folder lock/unlock
  };

  return (
    <div className="h-full overflow-auto bg-gray-50">
      <ProjectFolderView
        projectId={project.id}
        projectName={project.name}
        rootFolder={project.rootFolder}
        currentUser={project.team[3]} // Manager John for testing
        onFolderSelect={handleFolderSelect}
        onDocumentClick={handleDocumentClick}
        onUpload={handleUpload}
        onCreateFolder={handleCreateFolder}
        onAssignTeamMember={handleAssignTeamMember}
        onLockFolder={handleLockFolder}
      />
    </div>
  );
};

export default ProjectFolders;
