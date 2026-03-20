# 🚀 Project Tracker - AI-Powered PM Tool

A powerful yet simple Trello/Jira-like project management tool with **built-in AI team members** and MCP integration for world-class project delivery.

## 🎯 Features

### Core Project Management
- ✅ Multiple projects with full hierarchy
- ✅ **Epics** (large features)
- ✅ **Sprints** (2-week planning cycles)
- ✅ **Tasks & Bugs** with story points and priorities
- ✅ **Subtasks** for complex work
- ✅ Team assignment and workload tracking
- ✅ Drag-and-drop workflow (Pending → Doing → Done)

### AI Team Integration
- ✅ **6 AI Team Members** with specialized expertise:
  - 🎯 Product Manager (Alice) - Strategic planning
  - 🏗️ Tech Lead (Bob) - Architecture & risk
  - 💻 Frontend Developer (Carol) - UI/UX
  - ⚙️ Backend Developer (David) - APIs & scaling
  - 🧪 QA Engineer (Emma) - Quality & testing
  - 🚀 DevOps Engineer (Frank) - Deployment & reliability

### MCP Server (AI Integration)
- ✅ 20+ tools for automated project management
- ✅ Create epics, sprints, tasks, bugs
- ✅ Auto-assign work to AI team members
- ✅ Get project statistics and analytics
- ✅ Sprint summaries and burndown tracking
- ✅ AI PM guidance and team profiles

### Local & Private
- ✅ No account needed - completely local
- ✅ SQLite database with full schema
- ✅ No cloud dependencies
- ✅ 100% private - your data, your control

## Setup

### 1. Install dependencies

```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install

# MCP Server
cd ../mcp-server
npm install
```

### 2. Run the application

#### Option A: Development (Manual - Hot Reload)

**Terminal 1 - Backend:**
```bash
npm run dev --prefix server
```
Backend runs on `http://localhost:5010`

**Terminal 2 - Frontend:**
```bash
npm run dev --prefix client
```
Frontend runs on `http://localhost:5011`

#### Option B: Production (SystemD - Auto-Start)

**One-time setup:**
```bash
# Build frontend
npm run build --prefix client

# Install services
cd systemd
sudo ./install.sh
```

**Then use:**
```bash
# Start both services
sudo systemctl start project-tracker-backend project-tracker-frontend

# View status
systemctl status project-tracker-backend project-tracker-frontend

# View logs
journalctl -u project-tracker-backend -f
journalctl -u project-tracker-frontend -f
```

**See [SYSTEMD_SETUP.md](SYSTEMD_SETUP.md) or [SYSTEMD_QUICK_REFERENCE.md](SYSTEMD_QUICK_REFERENCE.md) for full guide.**

---

## Ports

| Component | Port | URL |
|-----------|------|-----|
| Backend API | 5010 | `http://localhost:5010/api` |
| Frontend UI | 5011 | `http://localhost:5011` |

### 3. (Optional) Use with Claude Code MCP

To use the MCP server with Claude Code, add this to your `~/.claude/claude.json`:

```json
{
  "mcpServers": {
    "project-tracker": {
      "command": "node",
      "args": ["/path/to/project-tracker/mcp-server/server.js"]
    }
  }
}
```

Replace `/path/to/` with the actual path to your project-tracker directory.

Then use Claude Code to manage your project tasks:

```
@project-tracker create_task(project_id=1, title="Build UI", description="Create the dashboard")
@project-tracker update_task_status(task_id=5, new_status="doing")
@project-tracker get_project_tasks(project_id=1)
@project-tracker list_tasks_by_status(project_id=1, status="pending")
@project-tracker search_tasks(project_id=1, query="UI")
```

## 🤖 AI Team Members

Each team member has a detailed profile with expertise, communication style, and decision-making frameworks.

### Use AI Profiles During Planning

```bash
@project-tracker get_team_profile(role="Product_Manager")
@project-tracker get_team_profile(role="Tech_Lead")
@project-tracker get_team_profile(role="Frontend_Developer")
@project-tracker get_team_profile(role="Backend_Developer")
@project-tracker get_team_profile(role="QA_Engineer")
@project-tracker get_team_profile(role="DevOps_Engineer")
```

### Get PM Guidance
```bash
@project-tracker get_pm_system_prompt()
```

Returns the system prompt for optimal project management using AI.

---

## MCP Tools Reference

### Projects
```bash
@project-tracker list_projects()
@project-tracker create_project(name="Project Name", description="Optional")
```

### Sprints
```bash
@project-tracker list_sprints(projectId=1)
@project-tracker create_sprint(projectId=1, name="Sprint 1", description="Q1 Goals", start_date="2024-01-01", end_date="2024-01-14", goal="Ship auth")
@project-tracker get_sprint_summary(sprintId=1)
```

### Epics
```bash
@project-tracker list_epics(projectId=1)
@project-tracker create_epic(projectId=1, title="User Authentication", description="Login/signup system", priority="high")
@project-tracker get_epic_breakdown(epicId=1)
```

### Tasks & Bugs
```bash
@project-tracker list_tasks(projectId=1, sprintId=1, epicId=1, status="pending")
@project-tracker create_task(projectId=1, title="Build login UI", description="Create form component", priority="high", story_points=5, sprintId=1, epicId=1, assigned_to="Carol")
@project-tracker create_bug(projectId=1, title="Login form not responsive", description="Breaks on mobile", priority="high", sprintId=1, assigned_to="Carol")
@project-tracker get_task(taskId=5)
@project-tracker update_task(taskId=5, updates={"status":"doing", "priority":"critical"})
```

### Team Management
```bash
@project-tracker list_team(projectId=1)
@project-tracker add_team_member(projectId=1, name="Carol", role="Frontend_Developer", personality_type="detail-oriented")
```

### Analytics
```bash
@project-tracker get_project_stats(projectId=1)
```

Returns:
- Task completion metrics
- Tasks by status
- Tasks by priority
- Team workload
- Story points summary

## API Reference

The backend exposes RESTful APIs:

### Projects

- `GET /api/projects` - List all projects
- `POST /api/projects` - Create a project
- `DELETE /api/projects/:id` - Delete a project

### Tasks

- `GET /api/projects/:projectId/tasks` - List tasks
- `POST /api/projects/:projectId/tasks` - Create a task
- `PATCH /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

## Architecture

```
project-tracker/
├── server/          # Express backend + SQLite
├── client/          # React frontend
├── mcp-server/      # MCP protocol implementation
└── README.md
```

## Database

Uses SQLite for local storage. Database file is automatically created in `server/tracker.db`.

Schema:
- **projects**: id, name, created_at
- **tasks**: id, project_id, title, description, status, created_at, updated_at

## 📚 Documentation

### Core Guides
- **[AI_PROJECT_MANAGEMENT_GUIDE.md](AI_PROJECT_MANAGEMENT_GUIDE.md)** - Complete guide to AI-powered PM
  - Sprint planning framework
  - Estimation techniques
  - Risk management
  - Common scenarios and solutions
  - AI prompts for every situation

- **[ai-team/README.md](ai-team/README.md)** - How to work with AI team members
  - Team member profiles and expertise
  - Communication styles
  - Decision-making frameworks
  - Collaboration protocols

### Individual Team Profiles
- [ai-team/Product_Manager.md](ai-team/Product_Manager.md) - Strategic product leadership
- [ai-team/Tech_Lead.md](ai-team/Tech_Lead.md) - Technical architecture & mentoring
- [ai-team/Frontend_Developer.md](ai-team/Frontend_Developer.md) - UI/UX implementation
- [ai-team/Backend_Developer.md](ai-team/Backend_Developer.md) - APIs & scaling
- [ai-team/QA_Engineer.md](ai-team/QA_Engineer.md) - Quality & testing
- [ai-team/DevOps_Engineer.md](ai-team/DevOps_Engineer.md) - Infrastructure & reliability

---

## 🎓 Quick Start Guide for AI PM

### 1. Define Your Epic (with AI)
```bash
@project-tracker create_epic(projectId=1, title="User Authentication", description="Secure login/signup system", priority="high")
@project-tracker get_team_profile(role="Product_Manager")
```

### 2. Plan Your Sprint (with AI team)
```bash
@project-tracker create_sprint(projectId=1, name="Sprint 1", start_date="2024-03-20", end_date="2024-04-03", goal="Deliver authentication MVP")
@project-tracker get_pm_system_prompt()  # Get planning guidance
```

### 3. Break Down Into Tasks
```bash
@project-tracker create_task(projectId=1, title="Design login flow", priority="high", story_points=3, epicId=1, sprintId=1, assigned_to="Carol")
@project-tracker create_task(projectId=1, title="Build auth API", priority="high", story_points=8, epicId=1, sprintId=1, assigned_to="David")
@project-tracker create_task(projectId=1, title="Test login scenarios", priority="high", story_points=5, epicId=1, sprintId=1, assigned_to="Emma")
```

### 4. Track Progress
```bash
@project-tracker get_sprint_summary(sprintId=1)  # See how you're tracking
@project-tracker get_project_stats(projectId=1)  # Full project metrics
```

### 5. Get AI Guidance Anytime
```bash
# Stuck on something? Ask the relevant team member
@project-tracker get_team_profile(role="Tech_Lead")     # Architecture help
@project-tracker get_team_profile(role="QA_Engineer")   # Testing help
@project-tracker get_team_profile(role="DevOps_Engineer") # Deployment help
```

---

## 💡 Best Practices

### Sprint Planning
1. Start with **why** (user problem + business goal)
2. Define **success metrics** (how we measure)
3. Break into **features** (each shippable)
4. Estimate in **story points** (1-21 scale)
5. Identify **risks** (what could go wrong)
6. Assign to **team** (person, not group)

### During Sprint
1. **Daily standup** (15 min, blockers fixed same day)
2. **Mid-sprint check** (on track?)
3. **Code reviews** (<24hr turnaround)
4. **Testing early** (not last minute)

### Sprint Review
1. Demo **completed features**
2. Get **stakeholder feedback**
3. Review **metrics** (velocity, quality)
4. **Retrospective** (what to improve)

### AI-Assisted Decisions
- Planning → Use **Product Manager** (Alice)
- Architecture → Use **Tech Lead** (Bob)
- Frontend → Use **Frontend Developer** (Carol)
- Backend → Use **Backend Developer** (David)
- QA → Use **QA Engineer** (Emma)
- Deployment → Use **DevOps Engineer** (Frank)

---

## Notes

- All data is stored locally in SQLite (no cloud)
- No account needed - completely private
- Tasks can be dragged between columns in the UI
- MCP server uses stdio for AI integration
- AI team profiles are in `/ai-team` directory
- See `AI_PROJECT_MANAGEMENT_GUIDE.md` for comprehensive PM guide
