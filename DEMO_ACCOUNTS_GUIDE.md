# 🎯 Demo Accounts & Testing Guide

## Quick Access - Pre-configured Demo Accounts

Your AI Audit Workspace now has **demo account credentials displayed on the login page** for easy testing!

---

## 📋 Demo Accounts Available

### 1. 👔 Audit Manager
```
Role: Manager
Employee ID: MGR-001
Email: manager@audit.com
Password: any password (mock auth)
```
**Access**: Full project management, team oversight, review capabilities

### 2. 🏢 Audit Firm Partner
```
Role: Partner
Firm ID: FIRM001
Email: partner@audit.com
Password: any password (mock auth)
```
**Access**: Firm-wide dashboard, all projects, partner-level features

### 3. 👨‍💼 Audit Team Member
```
Role: Team Member
Employee ID: EMP-001
Email: team@audit.com
Password: any password (mock auth)
```
**Access**: Assigned tasks, documents, basic features

### 4. 🏛️ Client Representative
```
Role: Client
Client Code: ABC123
Secure Token: any token (mock auth)
Email: client@company.com
```
**Access**: Document upload, progress view, limited access

### 5. 👩‍💼 Job Incharge
```
Role: Job Incharge
Employee ID: JIC-001
Email: incharge@audit.com
Password: any password (mock auth)
```
**Access**: Team supervision, review work, task assignment

### 6. 🔍 Internal Auditor
```
Role: Internal Auditor
Employee ID: INT-001
Email: internal@company.com
Password: any password (mock auth)
```
**Access**: Internal audit functions, risk assessment

### 7. 👥 External Reviewer
```
Role: External Reviewer
Employee ID: EXT-001
Email: reviewer@audit.com
Password: any password (mock auth)
```
**Access**: Quality review, peer audit, external oversight

### 8. 🎓 Trainee/Intern
```
Role: Trainee
Employee ID: TRN-001
Email: trainee@audit.com
Password: any password (mock auth)
```
**Access**: Learning mode, training materials, limited features

---

## 🚀 How to Test

### Option 1: Use Pre-filled Credentials (Easiest)

1. **Go to Login Page** (`/login`)
2. **See Demo Accounts Box** at the top (blue/purple gradient box)
3. **Select a Role** (Manager, Partner, Team Member, or Client)
4. **Copy Credentials** from the demo box
5. **Paste into Form** fields
6. **Click "Sign In"**
7. **Redirected** to role-specific dashboard

### Option 2: Create New Account

1. **Go to Register Page** (`/register`)
2. **See Demo Info Banner** (blue box at top)
3. **Fill in Any Credentials**:
   - Name: `John Auditor`
   - Email: `john@audit.com`
   - Password: `password123` (6+ chars)
4. **Click "Sign Up"**
5. **Redirected** to dashboard

### Option 3: Custom Credentials

**Mock authentication accepts ANY credentials!**

Just enter:
- Valid email format
- Password 6+ characters
- Any employee/firm/client codes

---

## 🎨 Role-Specific Dashboards

### Partner Dashboard
- **Route**: `/partner-dashboard`
- **Features**: 
  - Firm-wide overview
  - All engagement summary
  - Revenue tracking
  - Partner-level controls
  - Team performance metrics

### Manager Dashboard
- **Route**: `/dashboard` (default)
- **Features**:
  - Active projects overview
  - Team management
  - Task assignment
  - Progress tracking
  - Document management

### Team Member View
- **Route**: `/dashboard`
- **Features**:
  - Assigned tasks
  - My documents
  - Time tracking
  - Basic collaboration

### Client Portal
- **Route**: `/dashboard`
- **Features**:
  - Upload documents
  - View audit progress
  - Communication with auditors
  - Limited access

---

## 📄 Access Document Management

**All roles can access documents!**

1. **Login with any demo account**
2. **Click "Documents"** in left sidebar
3. **Click "Load Sample Data"** (purple button)
4. **Explore**:
   - 13 audit documents
   - 10 organized folders
   - PDF/Excel/Image previews
   - Version control
   - Search & filter

---

## ✨ New Features to Test

### ✅ Authentication
- [x] Mock login (no backend needed)
- [x] Mock registration
- [x] Role-based access
- [x] Auto-redirect to dashboards

### ✅ Document Management
- [x] Drag & drop upload
- [x] Folder organization
- [x] PDF/Image preview with zoom
- [x] Version control
- [x] Search & filter
- [x] Sample data (13 documents)

### ✅ UI Components
- [x] ClickUp-style layout
- [x] Task board (Kanban)
- [x] Dashboard metrics
- [x] Right panel details
- [x] Responsive design

---

## 🔐 Security Note

**This is DEMO/TESTING mode:**

- ⚠️ Mock authentication (no validation)
- ⚠️ No encryption
- ⚠️ localStorage only
- ⚠️ Not for production
- ⚠️ Accepts any password

**For Production:**
- Real backend authentication
- Password hashing (bcrypt)
- JWT with expiry
- Database storage
- Role permissions
- 2FA support
- Audit trails

---

## 🐛 Troubleshooting

### "Demo Accounts not showing"
- Clear browser cache
- Hard refresh (Ctrl+Shift+R)
- Check you're on `/login` page

### "Can't login with demo account"
- Any password works (mock auth)
- Check email format is valid
- Minimum 6 characters for password
- Try different role selection

### "Redirected to wrong dashboard"
- Employee ID determines role
- Use correct ID prefix:
  - `MGR-001` for Manager
  - `PRT-xxx` for Partner
  - `EMP-001` for Team Member
  - `CLI-xxx` for Client

### "Documents not loading"
- Click "Load Sample Data" first
- Check browser console (F12)
- Clear localStorage if needed
- Refresh page

---

## 📱 Screen Shots

### Login Page Demo Box
```
┌─────────────────────────────────────┐
│  🎯 Demo / Test Accounts            │
│  ┌──────────────┬──────────────┐   │
│  │ 👔 Manager   │ 🏢 Partner   │   │
│  │ MGR-001      │ FIRM001      │   │
│  └──────────────┴──────────────┘   │
│  ┌──────────────┬──────────────┐   │
│  │ 👨‍💼 Team     │ 🏛️ Client    │   │
│  │ EMP-001      │ ABC123       │   │
│  └──────────────┴──────────────┘   │
│  ℹ️ Mock auth - any password works │
└─────────────────────────────────────┘
```

### Register Page Info Banner
```
┌─────────────────────────────────────┐
│  🎯 Quick Start - Demo Mode         │
│  This is a demo system with mock    │
│  authentication. Simply fill in     │
│  any credentials to test!           │
│                                     │
│  Try these:                         │
│  Name: John Auditor                 │
│  Email: john@audit.com              │
│  Password: password123              │
│                                     │
│  ✨ Or use pre-configured demo      │
│  accounts on the login page         │
└─────────────────────────────────────┘
```

---

## 🎓 Testing Workflow

### Complete Test Run:

1. **Start Development Server**
   ```bash
   cd frontend
   npm run dev
   ```

2. **Test Registration**
   - Go to `/register`
   - See demo info banner
   - Register with `test@audit.com`
   - Verify redirect to dashboard

3. **Test Login - Manager**
   - Logout (if logged in)
   - Go to `/login`
   - Select "Audit Manager" role
   - Use `MGR-001` and `manager@audit.com`
   - Enter any password
   - Verify redirect to manager dashboard

4. **Test Login - Partner**
   - Logout
   - Select "Partner" role
   - Use `FIRM001` and `partner@audit.com`
   - Verify redirect to partner dashboard

5. **Test Document Management**
   - Login with any account
   - Click "Documents" sidebar
   - Click "Load Sample Data"
   - Verify 13 documents loaded
   - Test folder navigation
   - Click document to preview
   - Test search functionality

6. **Test Different Roles**
   - Try all 8 demo accounts
   - Verify role-specific features
   - Check dashboard differences
   - Test access controls

---

## 💡 Tips

### Quick Testing
- Use Manager account (`MGR-001`) - full access
- Partner account shows enterprise dashboard
- Team Member shows simplified view
- Client shows limited portal

### Browser DevTools
- Open Console (F12) to see mock auth logs
- Check localStorage for saved data
- Monitor network tab (no API calls with mock)

### Reset Everything
```javascript
// In browser console:
localStorage.clear();
location.reload();
```

---

## 📚 Related Documentation

- [DOCUMENT_MANAGEMENT.md](DOCUMENT_MANAGEMENT.md) - Document system guide
- [DOCUMENT_QUICK_REFERENCE.md](DOCUMENT_QUICK_REFERENCE.md) - Quick commands
- [PROJECT_STATUS.md](PROJECT_STATUS.md) - Implementation status
- [WEB_ACCESS_GUIDE.md](WEB_ACCESS_GUIDE.md) - Web access instructions

---

## 🎉 Ready to Test!

1. **Navigate to** `http://localhost:5173`
2. **See demo accounts** on login page
3. **Pick any role** and sign in
4. **Explore features** and test workflows

**Everything works without backend!** 🚀

---

**Version**: 1.0  
**Last Updated**: December 26, 2024  
**Status**: ✅ Demo accounts visible on login/register pages
