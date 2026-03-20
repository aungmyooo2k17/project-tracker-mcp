# Task Detail Modal - Full Task Management

## Overview

Click on any task card in the Kanban board to open a **detailed task view** where you can see and edit all task information.

---

## What You Can See & Edit

### 📋 Task Information

**View Only:**
- Task ID (e.g., #1)
- Creation timestamp
- Last update timestamp

**View & Edit:**
- **Title** - Task name
- **Type** - Task/Subtask/Bug
- **Description** - Full task description
- **Status** - Pending/Doing/Done/Blocked
- **Priority** - Low/Medium/High/Critical
- **Story Points** - Effort estimate (0, 1, 2, 3, 5, 8, etc.)
- **Assigned To** - Team member name
- **Sprint** - Which sprint the task belongs to
- **Epic** - Which epic the task belongs to

---

## How to Use

### 1. **Open Task Details**
```
Click on any task card in the Kanban board
↓
Task detail modal opens
```

### 2. **View All Information**
The modal displays:
```
┌────────────────────────────────┐
│ Task Details              [✕]   │
├────────────────────────────────┤
│ Title:        Create HTML...   │
│ Task ID:      #16             │
│ Type:         Task            │
│ Description:  Build semantic  │
│               HTML with...     │
│ Status:       [Pending]        │
│ Priority:     [High]           │
│ Story Points: 2                │
│ Assigned To:  👤 John          │
│ Sprint:       Sprint 1...      │
│ Epic:         Core Engine      │
│ Created:      3/20/2026...     │
│ Updated:      3/20/2026...     │
├────────────────────────────────┤
│ [Edit Task]  [Close]           │
└────────────────────────────────┘
```

### 3. **Edit Task Information**

Click **"Edit Task"** button:
```
✓ All fields become editable
✓ Dropdowns appear for Status, Priority, Sprint, Epic, Type
✓ Text inputs for Title, Description, Story Points, Assigned To
```

Make your changes:
```
Title:        Create HTML structure    ✏️
Description:  Semantic markup with... ✏️
Status:       [Pending ▼]             (was: Pending)
Priority:     [High ▼]                (was: High)
Story Points: [2]                     ✏️
Assigned To:  [John Developer]        ✏️
Sprint:       [Sprint 1 ▼]
Epic:         [Core Engine ▼]
```

### 4. **Save or Cancel**

**Save changes:**
```
Click "Save Changes" button
↓
Modal updates task in database
↓
Board refreshes with new data
↓
Modal stays open showing updated info
```

**Discard changes:**
```
Click "Cancel" button
↓
All edits are discarded
↓
Form reverts to original values
```

### 5. **Close Modal**

Click "Close" button or click outside the modal
```
Modal closes
↓
Board shows updated task (if edited)
```

---

## Detailed Fields

### Title
- Max length: Unlimited
- Required: Yes
- Example: "Create HTML structure"

### Type
- Options: Task / Subtask / Bug
- Default: Task
- Use: Categorize work type

### Description
- Multi-line text
- Optional
- Markdown friendly (future support)
- Example: "Build semantic HTML with display, buttons, operators"

### Status
- **Pending** - Not started
- **Doing** - In progress
- **Done** - Completed
- **Blocked** - Waiting on something

### Priority
- **Low** - Can wait, nice to have
- **Medium** - Normal priority
- **High** - Important, should do soon
- **Critical** - Must do now

### Story Points
- Numeric value (0-infinity)
- Standard scale: 0, 1, 2, 3, 5, 8, 13, 21
- Leave blank if not estimated
- Used for sprint planning

### Assigned To
- Team member name
- Free text (not limited to existing team members)
- Examples: "John", "Sarah Developer", "DevOps Team"
- Leave blank if unassigned

### Sprint
- Links task to a sprint
- Dropdown shows all sprints for the project
- Optional (task can exist without sprint)
- Used for sprint planning

### Epic
- Links task to an epic
- Dropdown shows all epics for the project
- Optional
- Used for feature grouping

---

## Workflow Examples

### Example 1: Assign Task to Team Member

**Current state:**
```
Task: "Create HTML structure"
Assigned To: (empty)
```

**Steps:**
1. Click on the task card
2. Click "Edit Task" button
3. Click in "Assigned To" field
4. Type "John" or "Sarah Developer"
5. Click "Save Changes"
6. Task now shows assignment on the card

### Example 2: Move Task to Different Sprint

**Current state:**
```
Task: "Add CSS styling"
Sprint: (none)
```

**Steps:**
1. Click on the task card
2. Click "Edit Task" button
3. Click "Sprint" dropdown
4. Select "Sprint 1 - MVP Calculator"
5. Click "Save Changes"
6. Task now appears in that sprint's filter

### Example 3: Update Task After Progress

**Scenario:** Developer updated task mid-sprint

**Steps:**
1. Click on the task card
2. Click "Edit Task" button
3. Update Description: "HTML structure with form validation and error handling"
4. Update Story Points: 2 → 3 (realized more complex)
5. Update Status: Pending → Doing (just started)
6. Click "Save Changes"
7. Return to Kanban and drag task to "Doing" column

### Example 4: Complete and Review Task

**Current state:**
```
Task: "Create HTML structure"
Status: Doing
```

**Steps:**
1. Click on the task card
2. Click "Edit Task" button
3. Change Status: "Doing" → "Done"
4. Click "Save Changes"
5. Close modal
6. Task moves to "Done" column automatically

---

## Tips & Best Practices

### For Assignments
- Use consistent naming (e.g., always "John" or "John Developer")
- Keep it simple and readable
- Can assign to teams: "Frontend Team"

### For Story Points
- Use Fibonacci-like scale: 1, 2, 3, 5, 8, 13
- 0 = No effort, 1 = Trivial, 2 = Small, 3 = Medium
- Don't overthink precision
- Can leave blank initially, estimate later

### For Sprints
- Assign tasks to sprint at planning
- Don't change mid-sprint if possible
- Use Kanban view to filter by sprint

### For Status
- Update as you work (Pending → Doing → Done)
- Use "Blocked" if you're stuck
- Review Done regularly

---

## Keyboard Support

**Coming soon:**
- `Escape` - Close modal
- `Tab` - Navigate between fields
- `Enter` - Save changes (when in edit mode)
- `Ctrl+S` - Save changes

---

## Responsive Design

**Desktop (1200px+):**
- Full modal width (600px)
- All fields visible
- Smooth scrolling

**Tablet (768px+):**
- Modal adjusted to 90vw
- Readable layout
- Touch-friendly buttons

**Mobile (< 768px):**
- Full-width modal
- Single column fields
- Large touch targets
- Easy to scroll

---

## Troubleshooting

**Q: Modal won't open**
- A: Click directly on task title or card
- A: Avoid clicking on Delete button

**Q: Changes not saving**
- A: Click "Save Changes" button (not just "Close")
- A: Check browser console for errors
- A: Try refreshing page and reopening task

**Q: Dropdown options missing**
- A: Make sure sprints/epics exist for the project
- A: Create them in Sprint/Epic tabs first

**Q: Can't see assigned name**
- A: Scroll right in modal
- A: Or click Edit to see full details

---

## Feature Summary

| Feature | Status | Notes |
|---------|--------|-------|
| View task details | ✅ Done | All fields visible |
| Edit task info | ✅ Done | Click "Edit Task" |
| Change status | ✅ Done | Dropdown with 4 options |
| Assign team member | ✅ Done | Free text field |
| Change priority | ✅ Done | Dropdown with 4 levels |
| Update story points | ✅ Done | Numeric input |
| Link to sprint | ✅ Done | Dropdown selector |
| Link to epic | ✅ Done | Dropdown selector |
| View timestamps | ✅ Done | Created/Updated dates |
| Keyboard shortcuts | 🟠 Planned | Coming in next update |
| Markdown support | 🟠 Planned | Coming in next update |

---

**Status: ✅ Production Ready**

The task detail modal is fully functional and ready for managing all aspects of your tasks!
