# 📄 Document Management - Quick Reference

## 🎯 Quick Actions

| Action | How To |
|--------|--------|
| **Load Sample Data** | Click purple "Load Sample Data" button (only shown when no documents exist) |
| **Upload Files** | Click "Upload Files" OR drag & drop files into document area |
| **Create Folder** | Click "New Folder" in left sidebar |
| **View Document** | Click document name or eye icon |
| **Download Document** | Click download icon |
| **Delete Document** | Click trash icon → Confirm |
| **View Versions** | Click version number (e.g., "v2") in list view |
| **Upload New Version** | Open version history → "Upload New Version" |
| **Switch View** | Click grid/list icon (top right) |
| **Search Documents** | Type in search bar at top |

---

## 📁 Folder Organization

### Pre-loaded Folders (Sample Data)
```
📁 Cash & Bank
  └─ Bank Reconciliations
  └─ Bank Confirmations
📁 Receivables  
  └─ AR Aging
📁 Inventory
  └─ Physical Count
📁 Fixed Assets
📁 Payables
📁 Revenue
```

---

## 📄 File Types Supported

| Type | Extensions | Preview | Upload |
|------|-----------|---------|--------|
| **PDF** | .pdf | ✅ Full preview + zoom | ✅ |
| **Excel** | .xlsx, .xls, .csv | ℹ️ Info card (download to view) | ✅ |
| **Word** | .doc, .docx | ℹ️ Info card (download to view) | ✅ |
| **Images** | .jpg, .png, .gif, .webp | ✅ Full preview + zoom | ✅ |
| **Other** | All types | ℹ️ Download only | ✅ |

---

## 🔍 Search & Filter

- **Search**: Type filename in search bar
- **Filter by Folder**: Click folder in left sidebar
- **View All**: Click "All Documents"
- **Sort**: Click column headers in list view

---

## 📝 Version Control

**View History**: Click version number (e.g., "v2")  
**Upload New Version**: Version history → "Upload New Version"  
**Download Old Version**: Version history → Download icon next to version

**Version Info Shows**:
- Version number (v1, v2, v3...)
- File size
- Uploaded by
- Upload date/time
- Comments (optional)

---

## 💾 Storage Info

**Technology**: Browser localStorage  
**Limit**: ~5-10 MB total  
**Persistence**: Survives refresh, not browser data clear  
**Sharing**: Not shared across devices/browsers

---

## 🏷️ Document Tags

- Evidence
- Working Paper
- Report
- Client Document
- Checklist
- Memo
- Correspondence

---

## 🎨 View Modes

### List View (Default)
- Detailed table layout
- Columns: Name, Type, Size, Modified, Version, Actions
- Best for: Quick scanning, sorting

### Grid View
- Visual card layout
- Large file type icons
- Best for: Browsing, visual identification

Toggle: Click grid/list icon (top right)

---

## 🚀 Getting Started

1. **Navigate to Documents** (left sidebar)
2. **Click "Load Sample Data"** (purple button, top right)
3. **Explore!**
   - Browse folders
   - Click documents to preview
   - Try uploading test files
   - Check version history

---

## ⚠️ Important Notes

- **Test System**: Not for production use yet
- **File Size**: Keep under 1 MB for testing
- **Storage**: Limited to browser localStorage
- **Backup**: None - clear browser data loses everything
- **Sharing**: Not available in current version

---

## 🎯 Best Practices

### File Naming
```
✅ Bank Reconciliation - January 2024.pdf
✅ AR Aging - Q1 2024.xlsx
✅ Inventory Count - Warehouse A.pdf

❌ file1.pdf
❌ document.xlsx
❌ untitled.pdf
```

### Folder Structure
```
✅ By Audit Area (Cash, Receivables, etc.)
✅ By Client
✅ By Period (2024-Q1, 2024-Q2)

❌ Random folders
❌ Too many levels deep
```

### Version Comments
```
✅ "Initial draft"
✅ "Manager review complete"
✅ "Updated with client adjustments"

❌ No comment
❌ "v2"
```

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| **Sample data button missing** | Already have documents. Clear data to see button. |
| **Documents not showing** | Check folder selection, clear search |
| **Upload fails** | File too large or localStorage full |
| **Preview not working** | Try different file type, check browser |
| **Page slow** | Too many/large files, clear old data |

---

## 📚 Full Documentation

See [DOCUMENT_MANAGEMENT.md](DOCUMENT_MANAGEMENT.md) for complete guide including:
- Detailed workflows
- Security considerations  
- Future enhancements
- Troubleshooting guide
- FAQ

---

**Quick Start**: Documents → Load Sample Data → Explore! 🚀
