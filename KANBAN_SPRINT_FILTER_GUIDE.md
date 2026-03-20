# Kanban Board with Sprint Filter & Task Assignment

## New Features Added

### 1. 📋 Sprint Filter Dropdown
The Kanban board now includes a **sprint dropdown** at the top:

```
Filter by Sprint: [Sprint 1 - MVP Calculator ▼] 🟡 2026-03-20 → 2026-04-03
```

**Functionality:**
- **View all sprints** - Select "All Sprints" to see all tasks across all sprints
- **Filter by sprint** - Select a specific sprint to see only tasks in that sprint
- **Status indicators** - Shows sprint status (planning, active, completed)
- **Date range** - Displays sprint start and end dates
- **Auto-loads active sprint** - Automatically selects the active sprint on load

### 2. 👤 Task Assignments
Tasks now display **who is assigned** to them:

```
┌─────────────────────┐
│ Create HTML struct  │ 2pts
│                     │
│ Description here... │
│                     │
│ 👤 John Developer   │
│    [High]           │
│ [Delete]            │
└─────────────────────┘
```

**Displayed Information:**
- ✅ Task title
- ✅ Story points (if set)
- ✅ Task description
- ✅ Assigned team member name
- ✅ Priority level (Low/Medium/High/Critical)

---

## How to Use

### Filtering by Sprint

1. **Open Kanban Board** - Click the "📋 Kanban" tab
2. **See Sprint Dropdown** - At the top right of the board
3. **Select Sprint** - Click dropdown to choose a sprint
4. **View Tasks** - Board filters to show only that sprint's tasks
5. **Switch Sprints** - Change dropdown to view different sprint

### Assigning Tasks (via MCP)

Use the `update_task` tool to assign team members:

```bash
@project-tracker update_task(taskId: 16, updates: {"assigned_to": "John"})
```

**Update multiple fields at once:**
```bash
@project-tracker update_task(taskId: 16, updates: {
  "assigned_to": "Sarah Developer",
  "sprint_id": 3,
  "priority": "high"
})
```

### View All Tasks vs. Sprint Tasks

**All Sprints (Default if no active sprint)**
```
Filter by Sprint: [All Sprints ▼]
Shows: All 25+ tasks from all sprints
```

**Sprint 1 - MVP Calculator**
```
Filter by Sprint: [Sprint 1 - MVP Calculator ▼] 🟡
Shows: Only 8 tasks assigned to this sprint
```

---

## Workflow Example: Calculate MVP Progress

### Step 1: Start at Dashboard
- See overall project health
- Note: 8 tasks in "Sprint 1 - MVP Calculator"

### Step 2: Switch to Kanban
- Sprint filter auto-selects active sprint
- See columns: Pending (5) | Doing (2) | Done (1)

### Step 3: Review Assignments
- **Pending Tasks:**
  - "Create HTML structure" → 👤 John
  - "Add CSS styling" → 👤 Sarah
  - "Implement logic" → 👤 John
  - "Handle edge cases" → 👤 Sarah
  - "Testing" → 👤 Mike

- **Doing Tasks:**
  - "Create HTML structure" → 👤 John (50% done)
  - "Add CSS styling" → 👤 Sarah (started)

- **Done Tasks:**
  - "Project setup" → 👤 John ✓

### Step 4: Update Task
Drag "Create HTML structure" from Doing → Done

### Step 5: Check Progress
- Kanban updates in real-time
- Sprint filter shows new breakdown

---

## API Integration

The Kanban board uses these API endpoints:

```
GET /api/projects/:projectId/sprints
    ↓ Gets list of all sprints

GET /api/projects/:projectId/tasks
    ↓ Gets all tasks

GET /api/projects/:projectId/tasks?sprintId=3
    ↓ Gets tasks filtered by sprint

PATCH /api/tasks/:id
    ↓ Updates task (including assigned_to)
```

---

## Color Coding

### Task Priority
- 🔴 **Critical** - Red gradient
- 🟥 **High** - Red
- 🟨 **Medium** - Orange/Yellow
- 🟩 **Low** - Green

### Sprint Status
- 🟣 **Planning** - Purple (not started)
- 🟡 **Active** - Yellow (currently running)
- 🟢 **Completed** - Green (finished)

### Task Status
- 🟠 **Pending** - Orange column (not started)
- 🔵 **Doing** - Blue column (in progress)
- 🟢 **Done** - Green column (completed)

---

## Responsive Design

- **Desktop:** Sprint filter and tasks side by side
- **Tablet:** Sprint filter stacks above board
- **Mobile:** Single column Kanban, vertical scroll

---

## Feature Comparison

| Feature | Before | After |
|---------|--------|-------|
| View all tasks | ✅ Yes | ✅ Yes |
| Filter by sprint | ❌ No | ✅ Yes |
| See assignee | ❌ No | ✅ Yes |
| Show story points | ❌ No | ✅ Yes |
| Show priority | ❌ No | ✅ Yes |
| Sprint status badge | ❌ No | ✅ Yes |
| Assign team members | ❌ No | ✅ Yes (MCP) |

---

## Tips

### For Managers
1. Use sprint filter to track individual sprints
2. Check assignees to see team workload
3. Monitor Doing column for blockers
4. Review Done column for velocity

### For Developers
1. Filter to your current sprint
2. See who's assigned to each task
3. Drag tasks to update status
4. Know priority of your tasks

### For Team Leads
1. View full board (All Sprints)
2. Identify over-assigned team members
3. Balance workload across team
4. Plan next sprint assignments

---

## Keyboard Shortcuts (Future)

Coming soon:
- `F` - Focus sprint filter
- `A` - View all sprints
- `D` - Drag task (already enabled)
- `Delete` - Remove task (already enabled)

---

## Troubleshooting

**Q: Sprint filter not showing?**
- A: Make sure you've created sprints in the Sprints tab
- A: Refresh the page if no sprints appear

**Q: Assignment not showing after update?**
- A: Drag a task to another column to refresh data
- A: Or click a different sprint and back

**Q: Want to assign to multiple sprints?**
- A: Create subtasks in different sprints
- A: Or copy task and assign separately

---

**Status: ✅ Production Ready**

The Kanban board now supports sprint filtering and displays all task assignments for better team coordination.
