# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Quick Start Commands

### Development Setup
```bash
# Install all dependencies
npm install --prefix server
npm install --prefix client
npm install --prefix mcp-server
```

### Running Locally (Hot Reload)
```bash
# Terminal 1: Backend API (port 5010)
npm run dev --prefix server

# Terminal 2: Frontend UI (port 5011)
npm run dev --prefix client
```

### Production Build
```bash
npm run build --prefix client
```

### Testing & Verification
```bash
# Check if backend is running
curl http://localhost:5010/api/projects

# Check if frontend is running
curl http://localhost:5011
```

---

## Architecture Overview

**Project Tracker** is an AI-powered project management tool with three main components:

### 1. **Backend (server/)**
- **Framework**: Express.js
- **Database**: SQLite (tracker.db)
- **Port**: 5010
- **Purpose**: REST API for project management
- **Key Tables**: projects, tasks, sprints, epics, team_members
- **No authentication required** - completely local

### 2. **Frontend (client/)**
- **Framework**: React 18 + Vite
- **Port**: 5011
- **Build Tool**: Vite (fast dev reload)
- **Key Component Structure**:
  - `App.jsx` - Root app, project selection logic
  - `Board.jsx` - Kanban board state and drag-drop logic
  - `Column.jsx` - Column rendering (Pending/Doing/Done)
  - `ProjectSelector.jsx` - Project switcher
  - `TaskCard.jsx` - Individual task display
- **Styling**: index.css (global styles for Kanban UI)

### 3. **MCP Server (mcp-server/)**
- **Protocol**: Model Context Protocol (stdio)
- **Purpose**: AI integration via Claude Code
- **Provides**: 20+ tools for automated project management
- **Key Tools**: create_project, create_task, get_team_profile, get_sprint_summary, etc.
- **Team Profiles**: 6 AI personas (Product Manager, Tech Lead, Frontend, Backend, QA, DevOps)

---

## Data Flow Architecture

```
Claude Code (MCP Client)
        ↓
mcp-server/server.js (MCP stdio transport)
        ↓
Shared SQLite Database (tracker.db)
        ↓
Frontend (React)  ← (REST API) → Backend (Express)
        ↓
Browser (localhost:5011)
```

**Key Design Pattern**: All three components share the same SQLite database, enabling:
- Frontend fetches tasks, updates via REST API
- MCP server creates/modifies data directly in DB
- Database triggers changes visible everywhere

---

## Common Development Tasks

### Adding a New API Endpoint
1. Define route in `server/server.js`
2. Use `db.run()` or `db.all()` for SQL queries
3. Return JSON response
4. Frontend calls with `fetch('/api/...')`

### Adding a New Frontend Component
1. Create `.jsx` file in `client/src/components/`
2. Use React hooks (useState, useEffect)
3. Fetch data from `/api/...` endpoints
4. Handle loading states and errors
5. Update `index.css` for styling

### Adding an MCP Tool
1. Add tool definition to `mcp-server/server.js`
2. Implement query/mutation against SQLite
3. Return structured JSON response
4. Test via `@project-tracker tool_name(...)`

---

## Project Structure Deep Dive

### Database Schema
```
projects
├── id (PRIMARY KEY)
├── name, description
├── created_at

sprints
├── id
├── project_id (FK)
├── name, description, goal
├── start_date, end_date, status

epics
├── id
├── project_id (FK)
├── title, description
├── status, priority

tasks
├── id
├── project_id (FK)
├── sprint_id (FK), epic_id (FK)
├── parent_task_id (FK - for subtasks)
├── title, description, type
├── status (pending/doing/done)
├── priority, story_points
├── assigned_to

team_members
├── id
├── project_id (FK)
├── name, role, personality_type
```

### API Endpoints (Built & Extendable)
```
Projects: GET/POST /api/projects, DELETE /api/projects/:id
Tasks: GET/POST /api/projects/:projectId/tasks, PATCH /api/tasks/:id, DELETE /api/tasks/:id
Sprints: GET/POST /api/sprints (if implemented)
Epics: GET/POST /api/epics (if implemented)
```

### Frontend Component Hierarchy
```
App
├── Header (ProjectSelector)
└── Board (when project selected)
    ├── Column (Pending)
    │   └── TaskCard[] (draggable)
    ├── Column (Doing)
    │   └── TaskCard[]
    └── Column (Done)
        └── TaskCard[]
```

---

## Key Implementation Details

### Drag & Drop Behavior
- Uses native HTML5 drag-drop in `Board.jsx`
- `handleDragStart()` sets dragged task state
- `handleDrop()` sends PATCH request to backend to update status
- Optimistic UI updates on fetch success

### Task Status Flow
- Tasks have three statuses: "pending" → "doing" → "done"
- Status is the primary way tasks move through the workflow
- Dragging a task card between columns triggers a PATCH request

### Data Persistence Pattern
- Frontend reads from REST API
- User action triggers API call (POST/PATCH/DELETE)
- API updates SQLite database
- Response updates React state
- UI re-renders automatically

---

## Important Notes

### No External Dependencies
- ✅ Completely local - no cloud APIs
- ✅ No authentication layer (local use only)
- ✅ SQLite database auto-creates on first run
- ✅ All data stays on machine

### Port Configuration
- Backend: hardcoded to 5010 in `server/server.js`
- Frontend: hardcoded to 5011 in `client/vite.config.js`
- Change by searching for `listen(5010)` and `port: 5011`

### Database Reset
- Delete `server/tracker.db` to reset data (destructive)
- Schema auto-recreates on next startup

### MCP Integration
- Add to `~/.claude/claude.json` (already configured)
- Provides AI team member profiles and project management tools
- See `MCP_SETUP_INSTRUCTIONS.md` for full setup

---

## Testing Checklist

When making changes:
1. **Backend**: Call API endpoint via curl or Postman
2. **Frontend**: Click buttons, drag cards, verify UI updates
3. **Data Consistency**: Check that data flows from MCP → DB → Frontend
4. **Error Handling**: Test with invalid inputs, offline state
5. **Performance**: Watch browser console for fetch errors

---

## Related Documentation

- `README.md` - Full feature overview
- `QUICK_START.md` - Setup walkthrough
- `AI_PROJECT_MANAGEMENT_GUIDE.md` - PM methodology with AI
- `ai-team/` - AI team member profiles
- `IMPLEMENTATION_GUIDE.md` - Detailed tech architecture
- `DEPLOYMENT_GUIDE.md` - Production deployment
- `SYSTEMD_SETUP.md` - Linux service setup
