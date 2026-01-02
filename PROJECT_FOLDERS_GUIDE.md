# 📁 Project Folder System - Quick Reference

## Overview
The Project Folder System provides a hierarchical document management structure for organizing audit workpapers, assignments, and review processes. It features a tree-based interface with expand/collapse functionality, status tracking, team assignments, and completion monitoring.

## ✅ Components Created

### 1. **types/folder.ts** (150+ LOC)
Complete type system for folder hierarchy and documents.

**Key Types:**
- `FolderType`: 7 variants (project-root, admin, planning, fieldwork, reporting, archive, audit-area, workpaper)
- `DocumentStatus`: 6 variants (draft, in-progress, submitted, under-review, approved, locked)
- `Document`: 15 properties including version, status, assignments, review notes, tags, lock status
- `Folder`: 13 properties including type, icon, assignee, children array (recursive), documents array, completion %
- `AuditProject`: Root container with client, period, team, dates

**Constants:**
- `WORKPAPER_CODES`: 11 audit area codes (C, AR, I, FA, AP, AC, D, E, R, EX, T)
- `FOLDER_TEMPLATES`: 5 predefined folder structures matching standard audit workflow

### 2. **components/folders/ProjectFolderView.tsx** (400+ LOC)
Main UI component with tree rendering and document management.

**Features:**
- ✅ Recursive tree structure with expand/collapse
- ✅ Depth-based indentation (20px per level)
- ✅ Status icons with color coding (green approved, yellow under-review, blue submitted, gray locked)
- ✅ Assignee avatars with initials in colored circles
- ✅ Completion percentage badges (green 100%, yellow >50%, red <50%)
- ✅ Document count badges per folder
- ✅ Upload button per folder (creates dynamic file input)
- ✅ Search bar with filter (ready for implementation)
- ✅ Tree/List view toggle
- ✅ Stats footer (Total Documents, Folders, Pending Review, Approved)
- ✅ Lock indicator on locked folders
- ✅ File size formatting (B, KB, MB)

**Props:**
```typescript
{
  projectId: string;
  projectName: string;
  rootFolder: Folder;
  currentUser?: TeamMember;
  onFolderSelect?: (folder: Folder) => void;
  onDocumentClick?: (document: Document) => void;
  onUpload?: (folderId: string, files: FileList) => void;
  onCreateFolder?: (parentId: string, folderName: string) => void;
  onAssignTeamMember?: (folderId: string, member: TeamMember) => void;
  onLockFolder?: (folderId: string, isLocked: boolean) => void;
}
```

### 3. **utils/mockProjectStructure.ts** (180+ LOC)
Mock data generator creating realistic audit project structure.

**Creates:**
- ABC Corp - Q4 2025 Audit project
- 5 main folders with proper icons and colors
- 3 audit area subfolders (Cash & Bank, Accounts Receivable, Inventory)
- 9 workpapers with proper numbering (C-1, C-2, AR-1, AR-2, I-1, I-2)
- Review notes documents
- Realistic assignments (Sarah → Cash, Mike → AR, Emily → Inventory, John → Manager reviews)
- Completion percentages (Planning 95%, Cash 85%, AR 65%, Inventory 40%, Reporting 10%)
- Mixed document statuses (draft, in-progress, submitted, under-review, approved)
- Random file sizes (100KB - 5MB)
- Dates in December 2025

### 4. **pages/ProjectFolders.tsx** (60 LOC)
Page wrapper with handlers for folder operations.

**Handlers:**
- `handleFolderSelect`: Logs selected folder
- `handleDocumentClick`: Logs document click (ready for document viewer integration)
- `handleUpload`: Logs file upload (ready for API integration)
- `handleCreateFolder`: Logs folder creation
- `handleAssignTeamMember`: Logs team assignment
- `handleLockFolder`: Logs lock/unlock

### 5. **Integration**
- ✅ Route added to App.tsx: `/project-folders`
- ✅ Navigation icon added to Sidebar: FolderTree
- ✅ View entry added to mockData.ts: 📁 Project Folders
- ✅ Component export created: components/folders/index.ts

## 📊 Folder Structure Example

```
📁 ABC Corp - Q4 2025 Audit (68% complete)
├── 📋 00_Project Admin (100% complete)
│   ├── Engagement Letter (Signed).pdf [Approved]
│   ├── Client Information.docx [Approved]
│   ├── Team Assignments.xlsx [Approved]
│   └── Timeline & Budget.xlsx [Approved]
│
├── 📝 01_Planning (95% complete)
│   ├── Risk Assessment.docx [Approved] ✓ John
│   ├── Audit Strategy.docx [Approved] ✓ John
│   ├── Materiality Calculation.xlsx [Approved] ✓ John
│   └── Planning Memo.docx [Under Review] → Sarah, ⏱ John
│
├── 🔍 02_Fieldwork (63% complete)
│   ├── 💰 Cash & Bank (85% complete) → Sarah, ⏱ John
│   │   ├── Workpaper C-1: Bank Reconciliation.xlsx [Approved] → Sarah, ✓ John
│   │   ├── Workpaper C-2: Cash Count.xlsx [Under Review] → Sarah, ⏱ John
│   │   └── Review Notes (Manager John).docx [Approved] → John
│   │
│   ├── 📊 Accounts Receivable (65% complete) → Mike, ⏱ John
│   │   ├── Workpaper AR-1: Aging Analysis.xlsx [Submitted] → Mike
│   │   ├── Workpaper AR-2: Confirmations.xlsx [In Progress] → Mike
│   │   └── Review Notes (Manager John).docx [Draft] → John
│   │
│   └── 📦 Inventory (40% complete) → Emily, ⏱ John
│       ├── Workpaper I-1: Count Sheets.xlsx [In Progress] → Emily
│       ├── Workpaper I-2: Valuation.xlsx [Draft] → Emily
│       └── Review Notes (Manager John).docx [Draft] → John
│
├── 📄 03_Reporting (10% complete)
│   ├── Draft Financial Statements.xlsx [In Progress] → John
│   ├── Audit Opinion.docx [Draft] → Lisa
│   ├── Management Letter.docx [Draft] → John
│   └── Final Reports.pdf [Draft] → Lisa
│
└── 🗄️ 04_Archive (0% complete) 🔒
    └── (Completed & Locked Files)
```

## 🎯 Usage

### Navigate to Project Folders
Click the FolderTree icon (📁) in the sidebar or navigate to `/project-folders`

### Expand/Collapse Folders
Click the folder row or chevron icon to toggle expansion

### View Documents
Expanded folders show all contained documents with:
- Status icon (CheckCircle, Clock, AlertCircle, Lock, File)
- File name with extension
- File size (formatted)
- Status badge (color-coded)
- Assignee avatar (if assigned)
- Action buttons (Eye to view, Download)

### Upload Files
Click the "Upload Files" button in the header or the Upload icon on any folder row

### Folder Metadata
Each folder shows:
- Icon emoji (from FOLDER_TEMPLATES)
- Folder name with truncate
- Lock icon (if locked)
- Assignee avatar with initials
- Document count badge
- Completion percentage badge with color coding

### Search & Filter
Use the search bar to filter folders/documents (implementation ready)

### View Toggle
Switch between Tree and List views using the toggle buttons

### Stats Overview
Footer displays:
- Total Documents count
- Total Folders count
- Pending Review count (yellow)
- Approved count (green)

## 🔧 Customization

### Add New Folder Types
Edit `types/folder.ts` → `FolderType` enum

### Modify Templates
Edit `types/folder.ts` → `FOLDER_TEMPLATES` constant

### Add Audit Areas
Edit `types/folder.ts` → `WORKPAPER_CODES` constant

### Change Mock Data
Edit `utils/mockProjectStructure.ts` → modify folder structure, documents, assignments

### Customize Icons
Edit folder.icon property in mock data or FOLDER_TEMPLATES

### Adjust Colors
Edit folder.color property and status color functions in ProjectFolderView.tsx

## 🚀 Next Steps

### Immediate Enhancements
1. **Folder Actions Modal**: Create/delete/rename folders with UI
2. **Document Viewer**: Integrate existing DocumentViewer component
3. **Drag & Drop**: Move folders/documents between locations
4. **Bulk Operations**: Select multiple items for batch actions
5. **Workpaper Auto-Numbering**: Generate sequential codes (C-3, C-4, etc.)

### Backend Integration
1. **API Services**: Create folderAPI.ts and documentAPI.ts
2. **CRUD Operations**: Implement create, read, update, delete for folders/documents
3. **File Upload**: Connect to backend storage (S3, Azure Blob, etc.)
4. **Real-time Sync**: Use WebSockets or polling for multi-user collaboration
5. **Optimistic Updates**: Update UI immediately, rollback on error

### Advanced Features
1. **Version Control**: Track document versions with history viewer
2. **Review Workflow**: Formal review queue with approve/reject/comment
3. **Permissions**: Integrate with RBAC system (role-based folder access)
4. **Audit Trail**: Log all actions (who viewed/edited/uploaded/deleted when)
5. **Templates**: Auto-generate folder structure for new projects
6. **AI Suggestions**: Recommend missing documents or workpapers

## 📝 Code Examples

### Access Mock Project
```typescript
import { createMockProjectStructure } from '../utils/mockProjectStructure';

const project = createMockProjectStructure();
console.log(project.rootFolder); // ABC Corp - Q4 2025 Audit
console.log(project.team); // [Sarah, Mike, Emily, John, Lisa]
```

### Render Component
```typescript
import ProjectFolderView from '../components/folders/ProjectFolderView';
import { createMockProjectStructure } from '../utils/mockProjectStructure';

const project = createMockProjectStructure();

<ProjectFolderView
  projectId={project.id}
  projectName={project.name}
  rootFolder={project.rootFolder}
  currentUser={project.team[3]} // John (Manager)
  onDocumentClick={(doc) => console.log('Open:', doc.name)}
/>
```

### Find Specific Folder
```typescript
const findFolder = (folder: Folder, id: string): Folder | null => {
  if (folder.id === id) return folder;
  if (folder.children) {
    for (const child of folder.children) {
      const found = findFolder(child, id);
      if (found) return found;
    }
  }
  return null;
};

const cashFolder = findFolder(project.rootFolder, 'folder-cash');
console.log(cashFolder?.assignedTo?.name); // "Sarah Johnson"
```

### Calculate Totals
```typescript
const countDocuments = (folder: Folder): number => {
  let count = folder.documents?.length || 0;
  if (folder.children) {
    folder.children.forEach(child => {
      count += countDocuments(child);
    });
  }
  return count;
};

const totalDocs = countDocuments(project.rootFolder);
console.log(`Total documents: ${totalDocs}`); // 21
```

## 🎨 Visual Features

### Status Colors
- **Green** (approved): CheckCircle icon, green-50 bg, green-700 text
- **Yellow** (under-review): Clock icon, yellow-50 bg, yellow-700 text
- **Blue** (submitted): AlertCircle icon, blue-50 bg, blue-700 text
- **Gray** (draft/locked): File/Lock icon, gray-50 bg, gray-700 text

### Completion Badges
- **Green** (100%): bg-green-100 text-green-700
- **Yellow** (51-99%): bg-yellow-100 text-yellow-700
- **Red** (0-50%): bg-red-100 text-red-700

### Hover States
- Folder rows: hover:bg-gray-50
- Upload buttons: hover:bg-blue-100
- Action buttons: hover:bg-gray-200

### Selected State
- Blue-50 background
- Blue-600 left border (4px)
- Transition animations

## 🔐 Security Considerations

### Lock Mechanism
- Archive folder locked by default (isLocked: true)
- Upload button hidden on locked folders
- Lock icon displayed prominently
- Can be unlocked via handleLockFolder (requires permission)

### Role Integration (Future)
- Client: View only assigned documents
- Auditor: View/upload assigned audit areas
- Manager: Full access, review workflow
- Partner: Full access, lock/unlock archive

### Audit Trail (Future)
- Log all document views
- Track uploads with timestamp and user
- Record review decisions (approve/reject)
- Monitor lock/unlock actions

## 📦 File Information

| File | LOC | Purpose |
|------|-----|---------|
| types/folder.ts | 150+ | Type definitions and templates |
| components/folders/ProjectFolderView.tsx | 400+ | Main tree view component |
| utils/mockProjectStructure.ts | 180+ | Mock data generator |
| pages/ProjectFolders.tsx | 60 | Page wrapper with handlers |
| components/folders/index.ts | 2 | Component exports |

**Total: ~800 LOC** for complete folder system

## ✅ Status
- [x] Type system complete
- [x] Tree view component complete
- [x] Mock data generator complete
- [x] Page wrapper complete
- [x] Routing integrated
- [x] Navigation integrated
- [x] TypeScript compiles without errors
- [ ] Folder creation modal
- [ ] Document viewer integration
- [ ] Backend API integration
- [ ] Review workflow
- [ ] Permission system integration
