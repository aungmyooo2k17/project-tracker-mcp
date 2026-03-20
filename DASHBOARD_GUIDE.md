# Full Dashboard Guide

## Overview

The Project Tracker now features a **comprehensive full dashboard** with multiple integrated views for managing projects, sprints, epics, and tasks.

---

## Navigation Tabs

The dashboard includes 4 main views accessible via navigation tabs:

### 1. 📊 Dashboard (Default View)
**Your project command center** with real-time overview of everything:

- **Project Statistics**
  - Total tasks and completion rate
  - Story points progress
  - Task breakdown by status
  - Completion percentage

- **Active Sprint**
  - Current sprint name and dates
  - Sprint goal
  - Task progress
  - Total points in sprint
  - Visual progress bar

- **Upcoming Sprints**
  - Next scheduled sprints
  - Sprint dates
  - Status (planning, active, completed)

- **Epics Overview**
  - All project epics
  - Priority indicators
  - Epic descriptions

- **Team Workload**
  - Team member task assignments
  - Tasks per person
  - Completion status
  - Workload distribution

### 2. 🏃 Sprints
**Sprint management and tracking**:

- **Sprint List**
  - All sprints with detailed cards
  - Sprint dates and goals
  - Status indicators (planning, active, completed)
  - Task metrics per sprint
  - Story points summary
  - Completion percentage
  - Status breakdown (pending/doing/done)
  - Visual progress bars

- **Sprint Metrics**
  - Total tasks and completion count
  - Story points tracking
  - Percentage complete

### 3. 🎯 Epics
**Epic management and task breakdown**:

- **Epic Cards**
  - Epic title and description
  - Priority level (low, medium, high, critical)
  - Completion metrics
  - Task summary

- **Epic Details**
  - Tasks assigned to epic
  - Task status tracking
  - Story points per epic
  - Progress visualization
  - Completion percentage

- **Task List within Epic**
  - Task ID and title
  - Story points
  - Current status
  - Color-coded status indicators

### 4. 📋 Kanban
**Classic kanban board for quick task management**:

- **Three Columns**
  - Pending (not started)
  - Doing (in progress)
  - Done (completed)

- **Drag & Drop**
  - Move tasks between columns
  - Automatic status updates

- **Quick Actions**
  - Delete tasks
  - View task details

---

## Dashboard Features

### Project Statistics Overview
The dashboard provides at-a-glance metrics:

```
Total Tasks: 25
├─ Completed: 8
├─ In Progress: 12
└─ Pending: 5

Completion Rate: 32%

Story Points:
├─ Total: 89
└─ Completed: 28

By Status:
├─ Pending: 5 tasks
├─ Doing: 12 tasks
└─ Done: 8 tasks
```

### Active Sprint Tracking
See your current sprint at a glance:

```
🏃 Active Sprint: Sprint 1 - MVP Calculator
Goal: Build a fully functional, polished basic calculator
Dates: 2026-03-20 → 2026-04-03

Tasks: 8 / 8 total
Points: 29 total
Progress: ▓▓░░░░░░░ (25%)
```

### Epic Progress
Track epic completion:

```
🎯 Core Calculation Engine [HIGH]
├─ Tasks: 3/5 completed
├─ Points: 21 total
└─ Progress: ▓▓▓░░░░░░ (60%)

Task List:
  ✓ Create basic calculator logic
  ✓ Add operator precedence
  ○ Handle decimal numbers
  ○ Edge cases & validation
  ○ Error messages
```

### Team Workload
Monitor team capacity:

```
👥 Team Workload

Developer 1
├─ Tasks: 8 total
├─ Completed: 3
└─ Progress: 37.5%

Developer 2
├─ Tasks: 6 total
├─ Completed: 2
└─ Progress: 33%
```

---

## Color Coding System

### Task Status
- 🟠 **Pending** - Not started
- 🔵 **Doing** - In progress
- 🟢 **Done** - Completed

### Priority Levels
- 🔴 **Critical** - Red gradient
- 🟥 **High** - Red
- 🟨 **Medium** - Orange/Yellow
- 🟩 **Low** - Green

### Sprint Status
- 🟣 **Planning** - Purple (preparing)
- 🟡 **Active** - Yellow (in progress)
- 🟢 **Completed** - Green (finished)

---

## Workflow Examples

### Example: Tracking MVP Calculator Progress

1. **Start at Dashboard**
   - View overall project health
   - See active sprint "Sprint 1 - MVP Calculator"
   - Check team workload distribution

2. **Switch to Sprints Tab**
   - See detailed sprint breakdown
   - 8 tasks, 29 story points
   - Watch progress bar fill as tasks complete

3. **Switch to Epics Tab**
   - View 5 epics for calculator
   - See "Core Calculation Engine" is 60% done
   - View all tasks in each epic

4. **Use Kanban for Daily Work**
   - Drag tasks from Pending → Doing as you start
   - Move to Done when complete
   - See real-time status updates

5. **Return to Dashboard**
   - Statistics update automatically
   - See progress bar advance
   - Team workload shows completed tasks

---

## API Endpoints (New)

The dashboard uses these endpoints:

```
GET  /api/projects/:projectId/stats
     → Project statistics and metrics

GET  /api/projects/:projectId/sprints
     → All sprints for project

GET  /api/sprints/:sprintId
     → Sprint details with task breakdown

POST /api/projects/:projectId/sprints
     → Create new sprint

GET  /api/projects/:projectId/epics
     → All epics for project

GET  /api/epics/:epicId
     → Epic details with task breakdown

POST /api/projects/:projectId/epics
     → Create new epic
```

---

## Performance

- **Dashboard loads in:** <1 second
- **Statistics update:** Real-time
- **Pagination:** Auto-loads all data
- **Responsive:** Works on mobile and desktop

---

## Tips & Best Practices

### For Project Managers
1. Start with **Dashboard** for overview
2. Check **Sprints** for iteration status
3. Review **Epics** for feature progress
4. Use data to plan next sprint

### For Team Members
1. Use **Kanban** board for daily work
2. Check **Dashboard** for sprint health
3. Review **Epics** to understand context
4. See **Team Workload** to balance assignments

### For Stakeholders
1. View **Dashboard** for project health
2. Check **Sprints** for timeline status
3. Review **Epics** for feature delivery
4. Track completion percentage

---

## Responsive Design

- **Desktop (1400px+):** Full grid layout
- **Tablet (768px+):** Adjusted grid columns
- **Mobile:** Single column, scrollable
- **All views optimized** for touch and mouse

---

## Related Documentation

- [MCP Server Guide](./MCP_SERVER_IMPROVEMENTS.md) - API integration
- [Quick Start](./QUICK_START.md) - Setup instructions
- [Architecture Overview](./CLAUDE.md) - Technical details

---

**Dashboard Status: ✅ Production Ready**

The full dashboard is now live and provides comprehensive project visibility across sprints, epics, and tasks.
