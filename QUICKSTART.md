# Quick Start Guide — Grant Thornton L&D Platform

## 🚀 Start Development Server (2 minutes)

```bash
cd c:\Users\NISHKA\Downloads\Grant-Thornton-prototype
npm run dev
```

Then open your browser to the URL shown (usually http://localhost:5173)

## 🌐 Deploy to Netlify (1 minute)

### Method 1: Drag & Drop (Easiest)

```bash
npm run build
```

Then go to [Netlify.com](https://app.netlify.com/drop) and drag the `dist` folder onto the page. Done!

### Method 2: Git Auto-Deploy

1. Push code to GitHub
2. Log in to [Netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your GitHub repo
5. Netlify auto-detects Vite and deploys automatically

## 🔄 Role Switching (Top-Right Corner)

Click the role dropdown to test as:
- **Admin** — Full access to all features
- **Manager** — Projects, CRM, Reports  
- **Trainer** — Dashboard & Calendar (read-only)
- **Viewer** — Dashboard & Calendar (read-only)

## 📋 Available Pages

| Page | Role Access | Features |
|------|-------------|----------|
| Dashboard | All | KPIs, calendar, Gantt, revenue, activity |
| Projects | Admin, Manager | Create, edit, view projects |
| Project Detail | Admin, Manager | Phase Gantt, sessions, modules, timeline |
| Trainer Hub | Admin, Manager | Assignments, utilization, availability |
| CRM Pipeline | Admin, Manager | Kanban leads, move stages |
| Calendar | All | Monthly calendar with sessions |
| MIS & Reports | Admin, Manager | Revenue, metrics, change log, export Excel |

## 📊 Test the App

### Try These:

1. **Add a Project** → Goes to Projects page → "Add Project" button
   - Appears in Dashboard Gantt chart
   - Shows in Trainer Hub assignments

2. **Add a Lead** → Goes to CRM page → "Add Lead" button
   - Starts in "Normal Lead" column
   - Click chevron to move to "Hot Lead"
   - Click again to move to "Closed Lead" (auto-creates a project)

3. **Add a Session** → Goes to Calendar page → "Add Session" button
   - Appears on calendar for that date
   - Updates dashboard KPI count

4. **Download MIS Report** → Goes to MIS page → "Download Excel" button
   - Creates a multi-sheet .xlsx file

5. **View Change Log** → Goes to MIS page → "Change Log" tab
   - Shows all changes with timestamps

## 🎨 Design Features

- ✅ **Professional Enterprise Design** — GT Purple branding throughout
- ✅ **Responsive Layout** — Works on desktop, tablet, mobile
- ✅ **Consistent Spacing** — Clean, organized layout
- ✅ **Proper Typography** — Inter font, clear hierarchy
- ✅ **Color Coding** — Status-based colors (blue planning, amber delivery, green completed, purple invoiced)
- ✅ **Smooth Interactions** — Hover effects, transitions

## 📱 Data Features

- ✅ **No Backend Required** — All data in memory
- ✅ **Pre-Seeded Data** — 6 trainers, 5 clients, 5 projects, 12 sessions, 8 leads
- ✅ **RBAC** — Role-based access control with role switcher
- ✅ **Change Log** — Complete audit trail of all changes
- ✅ **Excel Export** — Multi-sheet MIS reports
- ✅ **Gantt Charts** — 3 custom Gantt implementations

## 🔧 Environment

- **Node.js**: 18+ required
- **npm**: 8+ required
- **Browser**: Chrome, Firefox, Safari, Edge (latest versions)

## 📦 Project Structure

```
Grant-Thornton-prototype/
├── src/
│   ├── components/      # UI components (sidebar, topbar, buttons, etc)
│   ├── pages/           # 7 main pages (dashboard, projects, etc)
│   ├── context/         # Global state (AppContext)
│   ├── utils/           # Excel export utility
│   ├── assets/          # Logo image
│   ├── App.jsx          # Router setup
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── dist/                # Production build (after npm run build)
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite config
├── tailwind.config.js   # Tailwind CSS
└── README.md            # This file
```

## 🛠️ Available Commands

```bash
npm run dev       # Start development server (http://localhost:5173)
npm run build     # Build for production (creates dist/ folder)
npm run preview   # Preview production build locally
```

## 💡 Customization

To customize the app:

**Change Colors**: Edit `src/index.css` or component inline styles
**Change Logo**: Replace `src/assets/Grant-Thornton-Logo.jpg`
**Change Data**: Update `src/context/AppContext.jsx` (TRAINERS, CLIENTS, PROJECTS, etc.)
**Add Pages**: Create new file in `src/pages/` and add route in `src/App.jsx`

## 🐛 Troubleshooting

**Port 5173 in use?**
```bash
npm run dev -- --port 5175
```

**Dependencies not installing?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Build errors?**
```bash
npm cache clean --force
npm run build
```

## 📞 Support

For issues or questions:
1. Check DEPLOYMENT.md for deployment help
2. Check DESIGN_SUMMARY.md for design details
3. Check README.md for full documentation

## ✅ Ready to Deploy?

```bash
# 1. Build the app
npm run build

# 2. Upload dist/ folder to Netlify or Vercel
# That's it! Your app is live.
```

**Status**: ✅ Production Ready  
**Last Updated**: April 26, 2025
