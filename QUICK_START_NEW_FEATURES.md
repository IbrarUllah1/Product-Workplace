# Quick Start Guide - New Features

## 🚀 Getting Started

### 1. Start the Development Server
```bash
cd frontend
npm run dev
```

### 2. Navigate to Task Board
- Open the application
- Go to "Tasks" or "Task Board" view
- You'll see task cards with new icons

## 📎 Using Document Attachments

### Method 1: Via Task Card
1. **Click any task card** → Opens detail modal
2. **Click "Attachments" tab**
3. **Drag & drop files** into the upload area
   - OR click to browse and select files
4. Files upload with progress bar
5. **View attachments** - Click eye icon to preview
6. **Download** - Click download icon
7. **Delete** - Click trash icon

### Method 2: Quick Add (Coming Soon)
- Drag files directly onto task cards on the board

### Supported File Types
- 📄 **PDFs** - Financial statements, reports
- 📊 **Excel** - Trial balances, schedules
- 📝 **Word** - Memos, documentation
- 🖼️ **Images** - Photos, scanned documents

## ⏱️ Using Time Tracking

### Start/Stop Timer
1. **Open task detail modal**
2. **Go to "Time Log" tab**
3. **Click "Start Timer"** → Timer begins counting
4. Work on your task
5. **Click "Stop"** → Time is logged automatically

### Manual Time Entry
1. In "Time Log" tab, **click "Add Manual Time Entry"**
2. Fill in the form:
   - **Date**: When did you work?
   - **Hours & Minutes**: How long?
   - **Description**: What did you do?
   - **Billable**: Check if billable to client
   - **Rate**: Set hourly rate (if billable)
3. **Click "Add Entry"**

### View Time Summary
On the Time Log tab, you'll see:
- 📊 **Total Hours** logged
- 💰 **Billable Hours** and amount
- 📝 **All time entries** with details

## 📅 Using the Timesheet

### Access Timesheet
- Navigate to "Time Tracking" or "Timesheet" in the menu

### Navigate Weeks
- **Previous** / **Next** buttons to change weeks
- **Today** button to jump to current week
- Week range displayed at top

### Filter Entries
- **Team Member dropdown**: View specific person or "All"
- **Billable Only checkbox**: Show only billable time
- View updates automatically

### Export to CSV
1. **Click "Export CSV"** button
2. File downloads automatically
3. Open in Excel for reporting/billing

### Understanding the View
- **Summary Cards**: Total, billable, and amount for the week
- **Daily Columns**: See time entries by day
- **Entry Details**: User, task, duration, rate, amount

## 💬 Using Comments

### Add Comment
1. **Open task detail modal**
2. **Go to "Comments" tab**
3. **Type your comment** in the text area
4. **Use @name** to mention someone (e.g., @Sarah)
5. **Click "Send Comment"**

### View Comments
- All comments shown in chronological order
- Mentions are highlighted in blue
- Timestamps show how long ago (e.g., "2h ago")

## 🎯 Task Details Tab

### What You Can See/Edit
- ✏️ **Description**: Full task description
- 🏷️ **Tags**: Task categories/labels
- ☑️ **Checklist Items**: Sub-tasks (if any)
- 📊 **Audit Area**: Which audit area this belongs to
- 📅 **Due Date & Assignee**: In the header

### Making Changes
1. Edit fields directly in the modal
2. Changes save when you **click "Save Changes"**
3. Or **click "Cancel"** to discard

## 🔔 Visual Indicators on Task Cards

### Icons You'll See
- 📎 **Paperclip + Number**: Shows attachment count
- 💬 **Speech Bubble + Number**: Shows comment count
- ⏰ **Clock + Hours**: Shows total time logged

### Priority Border Colors
- 🔴 **Red border**: Urgent priority
- 🟠 **Orange border**: High priority
- 🟡 **Yellow border**: Medium priority
- ⚪ **Gray border**: Low priority

## 💡 Pro Tips

### For Maximum Efficiency
1. **Start timer immediately** when beginning work
2. **Attach evidence as you find it** - Don't wait
3. **Use comments for questions** - Mention team members
4. **Review timesheet weekly** - Ensure accuracy before export
5. **Tag billable time correctly** - Critical for client billing

### Keyboard Shortcuts (Coming Soon)
- `N` - New task
- `Space` - Start/stop timer
- `/` - Focus search
- `Esc` - Close modal

### Best Practices
- 📎 **Name files clearly** before uploading
- ⏱️ **Stop timer** if you take a break
- 💬 **Comment frequently** for team visibility
- 🏷️ **Use consistent tags** across tasks

## 🆘 Troubleshooting

### File Won't Upload
- Check file size (limit: 50MB)
- Ensure supported file type
- Try refreshing the page

### Timer Not Stopping
- Click stop button again
- Refresh page if needed
- Time is saved when stopped

### Can't See Attachments
- Make sure you're on "Attachments" tab
- Try closing and reopening modal
- Check browser console for errors

### Export Not Working
- Ensure you have time entries for selected week
- Check browser popup blocker
- Try different week/filter

## 📞 Need Help?

### Common Questions
**Q: Can I upload multiple files at once?**
A: Yes! Drag & drop multiple files or select multiple when browsing.

**Q: Is my time data saved?**
A: Currently saved in browser. Backend integration coming soon for persistence.

**Q: Can I edit a time entry after creation?**
A: Delete and re-add for now. Edit functionality coming soon.

**Q: How do I notify someone about a comment?**
A: Use @username in your comment to mention them.

**Q: Can I attach files to comments?**
A: Structure is ready, full implementation coming in next update.

## 🎉 You're Ready!

Start using these features right away:
1. ✅ Upload documents to tasks
2. ✅ Track time with timer
3. ✅ Log manual time entries
4. ✅ View weekly timesheet
5. ✅ Comment and collaborate
6. ✅ Export for billing

**Happy Auditing! 🎊**
