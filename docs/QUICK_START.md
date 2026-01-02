# 🚀 Quick Start Guide - AI Audit Workspace

## Prerequisites Check

Before starting, ensure you have:

- [ ] **Node.js 18+** installed → [Download](https://nodejs.org/)
- [ ] **Python 3.10+** installed → [Download](https://www.python.org/)
- [ ] **Docker Desktop** installed → [Download](https://www.docker.com/products/docker-desktop/)
- [ ] **Git** installed → [Download](https://git-scm.com/)

---

## Installation (15 minutes)

### Step 1: Install Node.js (if not installed)

1. Download Node.js LTS from https://nodejs.org/
2. Run installer and follow prompts
3. Verify installation:
   ```powershell
   node --version   # Should show v18.x.x or higher
   npm --version    # Should show 9.x.x or higher
   ```

### Step 2: Install Python (if not installed)

1. Download Python 3.10+ from https://www.python.org/
2. **Important**: Check "Add Python to PATH" during installation
3. Verify installation:
   ```powershell
   python --version  # Should show Python 3.10.x or higher
   pip --version     # Should show pip version
   ```

### Step 3: Install Docker Desktop (if not installed)

1. Download from https://www.docker.com/products/docker-desktop/
2. Install and restart computer
3. Start Docker Desktop application
4. Verify:
   ```powershell
   docker --version  # Should show Docker version
   ```

---

## Running the Application

### Option A: Quick Start (Frontend Only - Recommended for UI Testing)

**This option lets you see the ClickUp-style UI with mock data immediately!**

1. **Open PowerShell** and navigate to project:
   ```powershell
   cd "c:\Users\TECH ZONE\OneDrive\Desktop\My Projects\AI  Audit Workspace\2nd V1.1"
   ```

2. **Install frontend dependencies**:
   ```powershell
   cd frontend
   npm install
   ```

3. **Start development server**:
   ```powershell
   npm run dev
   ```

4. **Open browser**:
   - Go to: http://localhost:5173
   - You'll see the login page
   - Login with any credentials (mock authentication)
   - Explore the ClickUp-style interface!

**What you'll see:**
- ✅ Three-column ClickUp-style layout
- ✅ Task board with Kanban columns
- ✅ Document viewer with drag-drop
- ✅ Dashboard with metrics
- ✅ All features working with mock data

---

### Option B: Full Stack (All Services)

**Run this when you're ready to connect to real backend:**

1. **Navigate to project root**:
   ```powershell
   cd "c:\Users\TECH ZONE\OneDrive\Desktop\My Projects\AI  Audit Workspace\2nd V1.1"
   ```

2. **Install all dependencies** (one command):
   ```powershell
   npm run install:all
   ```

3. **Start database** (Docker):
   ```powershell
   npm run docker:up
   ```
   Wait 30 seconds for PostgreSQL to start

4. **Run database migration**:
   ```powershell
   npm run db:migrate
   ```

5. **Start all services**:
   ```powershell
   npm run dev
   ```

6. **Access the application**:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001
   - AI Service: http://localhost:8001

---

## First Time Login

### Default Credentials (Development)

Since we're using mock authentication for now:
- **Email**: any@email.com
- **Password**: anypassword

> ⚠️ **Note**: Real authentication will be connected once backend is running. For now, any credentials work!

---

## Exploring the Interface

### 1. Dashboard (`/dashboard`)
- View audit metrics and statistics
- See active projects with progress
- Check upcoming deadlines
- Recent team activity

### 2. Projects (`/projects`)
- Kanban board with task columns
- Drag tasks (feature ready for backend)
- Click task to view details in right panel
- Color-coded priorities

### 3. Documents (`/documents`)
- Drag and drop file upload area
- Document list with status badges
- Click document for full preview
- Approve/download actions

### 4. Right Panel (Click any task)
- **Details tab**: Task info, assignee, due date
- **Activity tab**: Timeline of changes
- **Comments tab**: Team conversations

---

## Troubleshooting

### Issue: "npm: command not found"
**Solution**: Node.js not installed or not in PATH
1. Install Node.js from https://nodejs.org/
2. Restart PowerShell
3. Try again

### Issue: "Cannot find module..."
**Solution**: Dependencies not installed
```powershell
cd frontend
npm install
```

### Issue: "Port 5173 already in use"
**Solution**: Another app using port
1. Stop the other application
2. Or change port in `frontend/vite.config.ts`:
   ```typescript
   server: { port: 5174 }
   ```

### Issue: Docker services won't start
**Solution**: Docker Desktop not running
1. Open Docker Desktop application
2. Wait for it to fully start (whale icon in system tray)
3. Try `npm run docker:up` again

### Issue: "Python not found" when starting AI service
**Solution**: Python not in PATH
1. Reinstall Python with "Add to PATH" checked
2. Or manually add Python to PATH in System Environment Variables

---

## Development Workflow

### Making Changes to UI

1. **Edit components** in `frontend/src/components/`
2. **Changes auto-reload** in browser (Hot Module Replacement)
3. **No restart needed** - just save files!

### Adding Mock Data

1. **Edit** `frontend/src/data/mockData.ts`
2. **Add new workspaces, tasks, documents**
3. **Changes reflect immediately**

### Styling

1. **Use Tailwind classes** in JSX
2. **Custom colors** defined in `tailwind.config.js`
3. **Primary theme**: `primary-600`, `primary-700`

---

## Next Steps

### Phase 1: Explore UI (Current)
- ✅ See ClickUp-style layout
- ✅ Test task board
- ✅ Try document viewer
- ✅ Check dashboard

### Phase 2: Connect Backend (Next)
1. Start PostgreSQL with Docker
2. Run Prisma migrations
3. Update API endpoints
4. Replace mock data with real data

### Phase 3: Add Features
- Drag-and-drop task reordering
- Real file upload
- WebSocket for real-time updates
- User authentication

---

## Keyboard Shortcuts

- **Tab**: Navigate between elements
- **Enter**: Click focused button
- **Esc**: Close panels/modals
- **Ctrl + K**: Quick search (planned)

---

## Performance Tips

### For Development
- **Frontend only** starts in ~5 seconds
- **Full stack** takes ~30 seconds (database startup)
- **Hot reload** works for instant changes

### For Production
- Run `npm run build` in frontend
- Deploy static files to CDN
- Use environment variables for API URLs

---

## Getting Help

### Documentation
- **UI Guide**: [docs/UI_GUIDE.md](UI_GUIDE.md)
- **Setup Guide**: [docs/SETUP.md](SETUP.md)
- **Architecture**: [docs/ARCHITECTURE.md](ARCHITECTURE.md)
- **Features**: [docs/FEATURES.md](FEATURES.md)

### Common Questions

**Q: Can I customize the theme?**
A: Yes! Edit colors in `tailwind.config.js`

**Q: How do I add new task statuses?**
A: Edit columns in `TaskBoard.tsx` component

**Q: Can I test without installing Docker?**
A: Yes! Use Option A (Frontend Only) with mock data

**Q: Is the data persistent?**
A: Not yet - mock data resets on refresh. Backend will add persistence.

---

## Success Checklist

After following this guide, you should have:

- ✅ Node.js and npm working
- ✅ Frontend running on http://localhost:5173
- ✅ ClickUp-style interface visible
- ✅ Task board with drag-drop upload
- ✅ Document viewer with previews
- ✅ Dashboard with metrics
- ✅ Right panel with task details

---

## What's Next?

1. **Explore the UI** - Click around, test features
2. **Review mock data** - See how data is structured
3. **Customize theme** - Try different colors
4. **Read UI_GUIDE.md** - Understand components
5. **Start backend** - When ready for real data

---

**Happy auditing! 🎉**

For issues or questions, refer to other documentation files or the comprehensive [PROJECT_STATUS.md](PROJECT_STATUS.md).
