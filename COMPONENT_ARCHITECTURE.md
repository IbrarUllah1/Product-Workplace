# Component Architecture Diagram

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Task Board View                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │  To Do   │  │In Progress│  │  Review  │  │   Done   │       │
│  ├──────────┤  ├──────────┤  ├──────────┤  ├──────────┤       │
│  │ [Task 1] │  │ [Task 3] │  │ [Task 5] │  │ [Task 6] │       │
│  │ 📎 3 💬 5│  │ 📎 2 ⏰8h│  │ 📎 4 💬12│  │ ⏰ 6.5h  │       │
│  │ [Task 2] │  │ [Task 4] │  │          │  │          │       │
│  │ 💬 2     │  │ 📎 1 ⏰2h│  │          │  │          │       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ Click Task Card
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Task Detail Modal                             │
│  ┌───────────────────────────────────────────────────────┐     │
│  │ [High Priority] [In Progress]  Task Title       [X]   │     │
│  │ Due: Jan 20 | John Doe | 8.5h logged                  │     │
│  └───────────────────────────────────────────────────────┘     │
│  ┌───────────────────────────────────────────────────────┐     │
│  │ [Details] [Attachments📎3] [Comments💬5] [Time⏰8.5h] │     │
│  └───────────────────────────────────────────────────────┘     │
│  ┌───────────────────────────────────────────────────────┐     │
│  │                   Tab Content Area                     │     │
│  │                                                        │     │
│  │   ┌─────────────────────────────────────────────┐    │     │
│  │   │  Current Tab Component Renders Here         │    │     │
│  │   │  (Details/Attachments/Comments/Time)        │    │     │
│  │   └─────────────────────────────────────────────┘    │     │
│  │                                                        │     │
│  └───────────────────────────────────────────────────────┘     │
│  [Cancel]                              [Save Changes]          │
└─────────────────────────────────────────────────────────────────┘
```

## 📋 Details Tab

```
┌─────────────────────────────────────────────────────────────────┐
│  Description                                                     │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ Analyze Q4 financial statements for accuracy...           │ │
│  │                                                            │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                  │
│  Tags                                                            │
│  ┌──────────┐ ┌──────────┐                                     │
│  │Financial │ │ Priority │                                     │
│  └──────────┘ └──────────┘                                     │
│                                                                  │
│  Checklist                                                       │
│  ☑ Review balance sheet                                         │
│  ☑ Check income statement                                       │
│  ☐ Verify cash flow statement                                   │
│                                                                  │
│  Audit Area: Financial Reporting                                │
└─────────────────────────────────────────────────────────────────┘
```

## 📎 Attachments Tab

```
┌─────────────────────────────────────────────────────────────────┐
│  Drag & Drop Upload Area                                        │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                      ⬆                                     │ │
│  │           Drag & drop files here                          │ │
│  │              or click to browse                           │ │
│  │   Supports: PDF, Excel, Word, Images (max 50MB)          │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                  │
│  Attached Files (3)                                             │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ 📄 Financial_Statement_Q4.pdf                             │ │
│  │    2.4 MB • Uploaded by John Doe • 2h ago                 │ │
│  │    [👁 Preview] [⬇ Download] [🗑 Delete]                 │ │
│  ├───────────────────────────────────────────────────────────┤ │
│  │ 📊 Trial_Balance.xlsx                                     │ │
│  │    856 KB • Uploaded by Sarah Smith • 1d ago              │ │
│  │    [👁 Preview] [⬇ Download] [🗑 Delete]                 │ │
│  ├───────────────────────────────────────────────────────────┤ │
│  │ 🖼 Receipt_Scan.jpg                                       │ │
│  │    1.2 MB • Uploaded by John Doe • 3h ago                 │ │
│  │    [👁 Preview] [⬇ Download] [🗑 Delete]                 │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                  │
│  [🔗 Link Existing Document]                                    │
└─────────────────────────────────────────────────────────────────┘
```

## 💬 Comments Tab

```
┌─────────────────────────────────────────────────────────────────┐
│  New Comment                                                     │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ Write a comment... Use @ to mention someone              │ │
│  │                                                  @ 📎     │ │
│  └───────────────────────────────────────────────────────────┘ │
│  [Send Comment]                                                  │
│                                                                  │
│  Comments (5)                                                    │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ [JD] John Doe • Senior Auditor                  2h ago    │ │
│  │      Great progress! Can you also check the notes to      │ │
│  │      the financial statements?                            │ │
│  └───────────────────────────────────────────────────────────┘ │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ [SS] Sarah Smith • Audit Manager                1h ago    │ │
│  │      @JohnDoe Will do! I noticed some discrepancies      │ │
│  │      in Q3 that need clarification.                       │ │
│  │      Mentioned: JohnDoe                                   │ │
│  └───────────────────────────────────────────────────────────┘ │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ [MJ] Mike Johnson • Staff Auditor             30m ago    │ │
│  │      I've uploaded the control testing results.           │ │
│  └───────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

## ⏱️ Time Log Tab

```
┌─────────────────────────────────────────────────────────────────┐
│  Active Timer                                                    │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ Track time in real-time        02:34:17   [⏸ Stop]      │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                  │
│  Summary                                                         │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐          │
│  │ ⏰ Total Time│ │💰 Billable   │ │💵 Amount     │          │
│  │    8.5h     │ │    7.0h      │ │   $1,050     │          │
│  └──────────────┘ └──────────────┘ └──────────────┘          │
│                                                                  │
│  [+ Add Manual Time Entry]                                      │
│                                                                  │
│  Time Log (12 entries)                                          │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ [JD] Financial statement review                           │ │
│  │      📅 Jan 15 • ⏰ 2h 30m • [Billable] $150/hr          │ │
│  │      2h 30m                              $375.00    [🗑] │ │
│  ├───────────────────────────────────────────────────────────┤ │
│  │ [JD] Notes verification                                   │ │
│  │      📅 Jan 15 • ⏰ 1h 45m • [Billable] $150/hr          │ │
│  │      1h 45m                              $262.50    [🗑] │ │
│  ├───────────────────────────────────────────────────────────┤ │
│  │ [JD] Team meeting                                         │ │
│  │      📅 Jan 14 • ⏰ 1h 0m • Non-billable                 │ │
│  │      1h 0m                                          [🗑] │ │
│  └───────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

## 📅 Timesheet View

```
┌─────────────────────────────────────────────────────────────────┐
│                          Timesheet                               │
│  Track and manage time entries                                  │
│                                                                  │
│  [← Previous] [📅 Dec 15 - Dec 21, 2025] [Next →] [Today]     │
│  [All Team Members ▼] [☑ Billable Only] [⬇ Export CSV]        │
│                                                                  │
│  Summary                                                         │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐          │
│  │ ⏰ Total     │ │💰 Billable   │ │💵 Amount     │          │
│  │   42.5h     │ │   38.0h      │ │  $5,700      │          │
│  │  24 entries │ │  89% of total│ │  $150/hr avg │          │
│  └──────────────┘ └──────────────┘ └──────────────┘          │
│                                                                  │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ Sun    Mon    Tue    Wed    Thu    Fri    Sat            │ │
│  │ 15     16     17     18     19     20     21             │ │
│  │ 0h     8h     9h     8.5h   8h     9h     0h             │ │
│  ├───────────────────────────────────────────────────────────┤ │
│  │ [JD] Review financial statements                          │ │
│  │      Financial statement analysis                         │ │
│  │      2h 30m                              $375.00         │ │
│  ├───────────────────────────────────────────────────────────┤ │
│  │ [SS] Verify revenue recognition                          │ │
│  │      IFRS compliance check                               │ │
│  │      3h 15m                              $487.50         │ │
│  ├───────────────────────────────────────────────────────────┤ │
│  │ [MJ] Test internal controls                              │ │
│  │      Control effectiveness evaluation                     │ │
│  │      2h 0m                               $200.00         │ │
│  └───────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

## 🔄 Component Relationships

```
TaskBoard
    │
    ├─> Task Cards (displays badges)
    │       │
    │       └─> onClick → Opens TaskDetailModal
    │
    └─> TaskDetailModal
            │
            ├─> Details Tab
            │       └─> Edit description, tags, checklist
            │
            ├─> Attachments Tab → TaskAttachmentsTab
            │       ├─> Drag & Drop (react-dropzone)
            │       ├─> File Upload with Progress
            │       ├─> File List with Actions
            │       └─> DocumentPreview
            │
            ├─> Comments Tab → TaskCommentsTab
            │       ├─> Comment Input
            │       ├─> @Mention Support
            │       └─> Comment List
            │
            └─> Time Log Tab → TaskTimeLogTab
                    ├─> Active Timer (start/stop)
                    ├─> Manual Entry Form
                    ├─> Summary Stats
                    └─> Time Entries List

Timesheet View (Separate Page)
    │
    ├─> Week Navigation
    ├─> Filters (User, Billable)
    ├─> Summary Cards
    ├─> Daily Grid
    └─> CSV Export
```

## 📦 Data Flow

```
User Action → Component State → Update Task → Parent Callback → Re-render

Example: Upload File
┌──────────┐    ┌──────────────┐    ┌──────────┐    ┌──────────┐
│ Drag File│ -> │ Upload with  │ -> │ Create   │ -> │ Update   │
│          │    │ Progress     │    │ Attachment│    │ Task     │
└──────────┘    └──────────────┘    └──────────┘    └──────────┘
                                                           │
                                                           ▼
                                                    ┌──────────┐
                                                    │ Re-render│
                                                    │ UI       │
                                                    └──────────┘

Example: Start Timer
┌──────────┐    ┌──────────────┐    ┌──────────┐    ┌──────────┐
│ Click    │ -> │ Start Timer  │ -> │ Update   │ -> │ Create   │
│ Start    │    │ State        │    │ Every    │    │ Time     │
│          │    │              │    │ Second   │    │ Entry    │
└──────────┘    └──────────────┘    └──────────┘    └──────────┘
```

## 🎯 Key Features per Component

### TaskBoard
- Display task cards in columns
- Visual badges (attachments, comments, time)
- Click to open detail modal

### TaskDetailModal
- Tab navigation
- Badge counters on tabs
- Save/Cancel actions
- Full task context

### TaskAttachmentsTab
- Drag & drop upload
- Progress tracking
- File preview/download/delete
- Link existing documents

### TaskCommentsTab
- Rich text comments
- @mention support
- Chronological display
- Edit indicators

### TaskTimeLogTab
- Real-time timer
- Manual entry form
- Billable tracking
- Summary statistics

### TimesheetView
- Weekly navigation
- Multi-user filtering
- Export to CSV
- Revenue calculations

## 🚀 Usage Flow

```
1. User opens Task Board
2. Sees tasks with visual indicators (📎 💬 ⏰)
3. Clicks task card
4. Modal opens with 4 tabs
5. Can:
   - Upload files (Attachments)
   - Add comments (Comments)
   - Track time (Time Log)
   - Edit details (Details)
6. Changes save on "Save Changes"
7. Modal closes, board updates
8. Navigate to Timesheet for weekly view
9. Filter, analyze, export
```

---

**Total Components**: 7 new + 2 updated = 9 components
**Total Lines**: ~2,500 lines of TypeScript/React
**Dependencies**: react-dropzone (already installed)
**Status**: ✅ Ready for testing
