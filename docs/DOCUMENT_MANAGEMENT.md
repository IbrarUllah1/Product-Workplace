# Document Management System - User Guide

## 🎉 Overview

A professional document management system built specifically for auditors with:
- **Drag & Drop Upload** - Easy file upload for PDF, Excel, Word, and Images
- **Folder Organization** - Organize by audit areas (Cash, Receivables, Inventory, etc.)
- **Version Control** - Track document versions with history
- **Document Preview** - View PDFs, images, and Excel files in-browser
- **Search & Filter** - Quickly find documents by name or type
- **LocalStorage Based** - No backend required for testing

---

## 🚀 Getting Started

### Quick Start with Sample Data

1. **Navigate to Documents**
   - Click "Documents" in the left sidebar
   - You'll see the document management interface

2. **Load Sample Data**
   - Click the purple **"Load Sample Data"** button in the top right
   - This loads 13 sample audit documents across 6 audit areas
   - Includes 10 folders organized by audit categories

3. **Explore the Interface**
   - Browse folders in the left sidebar
   - View documents in grid or list view
   - Click any document to preview it

---

## 📁 Folder Structure

### Pre-loaded Audit Areas

When you load sample data, you get these folders:

```
📁 Cash & Bank
  └─ 📁 Bank Reconciliations (2 docs)
  └─ 📁 Bank Confirmations (1 doc)

📁 Receivables
  └─ 📁 AR Aging (1 doc)
  └─ Customer Confirmation Summary

📁 Inventory
  └─ 📁 Physical Count (2 docs)
  └─ Valuation Report

📁 Fixed Assets
  └─ Assets Register
  └─ Depreciation Schedule

📁 Payables
  └─ AP Aging Analysis

📁 Revenue
  └─ Revenue Recognition Memo
  └─ Sales Analytics Dashboard
```

---

## 📤 Uploading Documents

### Method 1: Drag & Drop

1. **Open Upload Area**
   - The entire document area accepts drag & drop
   - Look for the blue highlight when dragging files

2. **Drop Files**
   - Drag files from your computer
   - Drop them anywhere in the document area
   - Files automatically upload and appear in your selected folder

### Method 2: Upload Button

1. **Click "Upload Files"** button (top right)
2. **Choose Upload Method**:
   - Drag & drop into the modal
   - Or click "Choose Files" to browse
3. **Select Multiple Files** (Ctrl+Click or Shift+Click)
4. **Files Upload** to currently selected folder

### Supported File Types

- **PDF** (.pdf) - Full preview with annotation notes
- **Excel** (.xlsx, .xls, .csv) - Download to view in Excel
- **Word** (.doc, .docx) - Download to view in Word
- **Images** (.jpg, .png, .gif, .webp) - Zoomable preview
- **Other** - Any file type can be stored and downloaded

---

## 🗂️ Organizing Documents

### Creating Folders

1. **Click "New Folder"** (left sidebar)
2. **Enter Folder Name**
3. **Organize by**:
   - Audit Area (Cash, Receivables, etc.)
   - Client Name
   - Engagement Year
   - Document Type (Evidence, Working Papers, Reports)

### Moving Documents

Currently documents are uploaded to the selected folder. To organize:
1. Select a folder in the sidebar
2. Upload or create documents
3. They'll automatically be in that folder

### Folder Navigation

- **Click folder name** to view its documents
- **Click arrow icon** to expand/collapse subfolders
- **"All Documents"** shows everything regardless of folder

---

## 🔍 Finding Documents

### Basic Search

1. **Search Bar** at the top
2. **Type filename** or partial name
3. **Results filter instantly** as you type

### View Modes

- **List View** (default):
  - Detailed table with file info
  - Columns: Name, Type, Size, Modified, Version
  - Easy sorting and quick actions

- **Grid View**:
  - Visual card layout
  - Large file type icons
  - Hover for quick actions

### Quick Filters

Click column headers in list view to sort by:
- **Name** (A-Z or Z-A)
- **Date** (Newest or Oldest)
- **Size** (Largest or Smallest)
- **Type** (File extension)

---

## 👁️ Viewing Documents

### Preview Documents

1. **Click document name** or **eye icon**
2. **Document Viewer Opens** with:
   - Full-screen preview
   - Zoom controls (for PDFs and images)
   - Download button
   - Close button

### Preview Features by Type

#### PDF Documents
- ✅ Full document preview in browser
- ✅ Zoom in/out (25% to 200%)
- ✅ Download original
- ⏳ Annotations coming soon (highlight, comments)

#### Images
- ✅ High-quality preview
- ✅ Zoom controls
- ✅ Download original
- ✅ Supports: JPG, PNG, GIF, WebP, SVG

#### Excel Files
- ℹ️ Shows file info card
- ℹ️ Download to view in Excel
- ⏳ In-browser preview coming soon
- ⏳ Sheet navigation coming soon

#### Word Documents
- ℹ️ Shows file info card
- ℹ️ Download to view in Word
- ⏳ In-browser preview coming soon

---

## 📝 Version Control

### Why Version Control?

In audit work, documents evolve:
- Initial draft → Manager review → Partner review → Final
- Client submits v1 → Client updates v2 → v3 with your adjustments

### Viewing Version History

1. **Click version number** (e.g., "v2") in list view
2. **Version History Modal Opens** showing:
   - All versions (newest first)
   - Version number
   - File size
   - Who uploaded it
   - When it was uploaded
   - Comments (if any)

### Uploading New Version

1. **Open Version History** for a document
2. **Click "Upload New Version"**
3. **Choose updated file**
4. **Version increments automatically** (v1 → v2 → v3)
5. **Original versions preserved** for audit trail

### Downloading Old Versions

- Click **download icon** next to any version
- Downloads that specific version
- Current version also downloadable from main list

### Version Features

- ✅ Unlimited versions per document
- ✅ Complete version history
- ✅ Download any previous version
- ✅ Automatic version numbering
- ✅ Timestamp and user tracking
- ✅ Optional comments per version

---

## 🗑️ Managing Documents

### Deleting Documents

1. **Click trash icon** next to document
2. **Confirm deletion**
3. **All versions deleted** (be careful!)

**Note**: There's no undo, so confirm before deleting.

### Deleting Folders

Currently folders are permanent. To remove:
1. Delete all documents in the folder
2. Refresh the page (folder disappears if empty)

### Downloading Documents

**Quick Download**:
- Click **download icon** in list/grid view
- Downloads current version immediately

**Version Download**:
- Open version history
- Click download for specific version

---

## 💾 Data Storage

### How It Works

**LocalStorage Based**:
- Documents stored in browser localStorage
- Files converted to base64 encoding
- No server or database required
- Perfect for testing and demos

### Storage Limits

**Browser Limits**:
- Most browsers: ~5-10 MB total
- Chrome/Edge: ~10 MB
- Firefox/Safari: ~5 MB

**Recommendations**:
- Test with small files (< 1 MB each)
- Don't upload hundreds of large files
- For production, backend storage needed

### Data Persistence

- ✅ **Survives page refresh**
- ✅ **Survives browser restart**
- ❌ **Deleted if you clear browser data**
- ❌ **Not shared across devices**
- ❌ **Not shared across browsers**

### Clearing Data

**To reset everything**:
1. Open browser DevTools (F12)
2. Go to Application → Local Storage
3. Find `audit_documents` and `audit_folders`
4. Right-click → Delete
5. Refresh page

**Or**: Clear browser data (Settings → Privacy → Clear browsing data)

---

## 🏷️ Document Tags

### Available Tags

Documents can be tagged with:
- **Evidence** - Audit evidence (confirmations, photos, etc.)
- **Working Paper** - Your analysis and testing
- **Report** - Final audit reports
- **Client Document** - Documents from client
- **Checklist** - Audit checklists and procedures
- **Memo** - Audit memos and notes
- **Correspondence** - Emails and letters

### Using Tags

**Current Version**:
- Tags are part of sample data
- Visible in document metadata
- Filter by tags (coming soon)

**Future Enhancement**:
- Add/remove tags from UI
- Filter documents by tags
- Tag-based workflows

---

## 🎨 Best Practices

### Folder Naming

**Good Examples**:
```
✅ Cash & Bank
✅ 2024-01 Bank Reconciliation
✅ AR - Top 20 Customers
✅ Inventory - Warehouse A
```

**Avoid**:
```
❌ Folder 1
❌ Misc
❌ stuff
```

### File Naming

**Audit-Friendly Names**:
```
✅ Bank Reconciliation - January 2024.pdf
✅ AR Aging - Q1 2024.xlsx
✅ Inventory Count - Warehouse A - 2024-01-15.pdf
✅ Fixed Assets Register 2024.xlsx
```

**Include**:
- Document type
- Period/date
- Version if outside version control
- Location if relevant

### Version Comments

When uploading new versions, add comments like:
- "Initial draft"
- "Manager review complete"
- "Updated with client adjustments"
- "Final version - partner approved"
- "Corrected calculation error in cell B15"

---

## 🔐 Security Notes

### Current Limitations

**This is a demo/testing system**:
- ⚠️ No encryption
- ⚠️ No access control
- ⚠️ Stored in browser only
- ⚠️ No audit trail logging
- ⚠️ No backup mechanism

### Production Requirements

When moving to production:
- ✅ Server-side storage
- ✅ Database persistence
- ✅ User authentication
- ✅ Role-based access control
- ✅ Document-level permissions
- ✅ Encryption at rest and in transit
- ✅ Comprehensive audit trails
- ✅ Backup and recovery
- ✅ ACCA/CA compliance

---

## 🐛 Troubleshooting

### "Load Sample Data" button missing
- Button only appears when you have zero documents
- If you already uploaded files, it won't show
- Clear data to see it again

### Documents not appearing
- Check if folder is selected (try "All Documents")
- Clear search box
- Refresh page
- Check browser localStorage isn't full

### Upload not working
- Check file size (keep under 1 MB for testing)
- Check browser console for errors (F12)
- Try different file type
- Check localStorage isn't full

### Preview not working
- **PDFs**: Browser must support PDF viewing
- **Images**: Check file format is supported
- **Excel/Word**: Download required (preview coming soon)

### Version history empty
- Documents need at least one version
- Sample data has multiple versions
- Upload new version to see history grow

### Page is slow
- Too many large files in localStorage
- Clear old documents
- Use smaller test files
- Close other browser tabs

---

## 🚀 Future Enhancements

### Coming Soon

**Document Features**:
- [ ] PDF annotation (highlight, comments, sticky notes)
- [ ] Excel preview with sheet navigation
- [ ] Word document preview
- [ ] Bulk upload (multiple files at once)
- [ ] Document sharing with team members
- [ ] Email documents as attachments

**Organization**:
- [ ] Drag & drop to move documents between folders
- [ ] Rename documents
- [ ] Copy/move operations
- [ ] Bulk operations (delete multiple, move multiple)
- [ ] Favorites/starred documents
- [ ] Recent documents list

**Search & Filter**:
- [ ] Advanced filters (by tag, audit area, date range)
- [ ] Filter combinations (e.g., all Excel files in Cash folder)
- [ ] Saved searches
- [ ] Full-text search (search inside documents)

**Collaboration**:
- [ ] Comments on documents
- [ ] @mentions in comments
- [ ] Document review workflow
- [ ] Approval process
- [ ] Activity feed ("John uploaded...", "Sarah commented...")

**Integration**:
- [ ] Connect to backend API
- [ ] PostgreSQL database storage
- [ ] Cloud storage integration (S3, Azure Blob)
- [ ] Email integration
- [ ] Microsoft Office integration

**Security & Compliance**:
- [ ] Document encryption
- [ ] Access control (who can view/edit)
- [ ] Audit trail (who did what when)
- [ ] Data retention policies
- [ ] ACCA/CA compliance features
- [ ] Digital signatures

---

## 📚 Sample Data Details

### What's Included

**13 Documents**:
- 5 PDFs (bank reconciliations, confirmations, memos)
- 6 Excel files (aging reports, registers, analytics)
- 1 Image (warehouse photo)
- 1 Checklist (audit planning)

**10 Folders**:
- 6 main audit areas
- 4 subfolders
- Organized by audit workflow

**Multiple Versions**:
- Some documents have 2-3 versions
- Shows version control in action
- Demonstrates audit trail

### Audit Areas Covered

1. **Cash & Bank** - Reconciliations and confirmations
2. **Receivables** - AR aging and customer confirmations  
3. **Inventory** - Physical counts, photos, valuations
4. **Fixed Assets** - Register and depreciation
5. **Payables** - AP aging analysis
6. **Revenue** - Recognition memos and analytics

---

## 💡 Tips & Tricks

### Keyboard Shortcuts

Currently none, but coming soon:
- `Ctrl+F` - Focus search
- `Ctrl+U` - Upload files
- `Esc` - Close modals
- `Space` - Quick preview

### Efficient Workflows

**For Auditors**:
1. Create folders by audit area first
2. Upload client documents as received
3. Add your working papers to same folders
4. Use version control for review cycles
5. Use tags to distinguish document types

**For Testing**:
1. Load sample data first
2. Explore different views
3. Try uploading small test files
4. Test version control with same file name
5. Clear data and start fresh anytime

### Performance Tips

- Keep files under 1 MB each
- Don't store hundreds of documents
- Use grid view for better performance with many docs
- Clear old test data regularly
- Close document viewer when done

---

## ❓ FAQ

**Q: Where are documents stored?**  
A: In your browser's localStorage. Not on a server.

**Q: Can I access documents from another computer?**  
A: No, localStorage is browser-specific. For multi-device, backend storage needed.

**Q: What happens if I clear my browser data?**  
A: All documents are deleted. No recovery possible.

**Q: Can I upload 100 MB files?**  
A: No, localStorage is limited to ~5-10 MB total. Use smaller test files.

**Q: Why can't I preview Excel files?**  
A: Excel preview requires additional libraries. Coming in future version.

**Q: Can other users see my documents?**  
A: No, only you (in your browser). No sharing in current version.

**Q: Is this ACCA/CA compliant?**  
A: Not yet. Compliance features will be added with backend integration.

**Q: Can I print documents?**  
A: Download and print from your OS. In-browser printing coming soon.

**Q: How do I back up my documents?**  
A: Currently no backup. Backend version will have backups.

---

## 🎓 Learning Resources

### Related Documentation

- [Project Status](PROJECT_STATUS.md) - Current development status
- [Features Guide](FEATURES.md) - Complete feature list
- [Architecture](ARCHITECTURE.md) - Technical architecture
- [API Documentation](API.md) - API endpoints (for backend)
- [Security Guide](SECURITY.md) - Security features and compliance

### Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **LocalStorage API** - Data persistence
- **FileReader API** - File upload and base64 conversion

---

## 📧 Support

Need help?
- Check this guide first
- Look at [QUICK_START.md](QUICK_START.md)
- Review [PROJECT_STATUS.md](PROJECT_STATUS.md) for known issues
- Open an issue on GitHub (when repository is public)

---

**Version**: 1.0  
**Last Updated**: December 2024  
**Author**: AI Audit Workspace Team

---

## 🎉 You're Ready!

Click "Documents" in the sidebar, load sample data, and start exploring! 🚀
