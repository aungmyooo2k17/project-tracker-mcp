# 🚀 Quick Start

Get your AI-powered project tracker running in 3 minutes.

## 1. Install Dependencies

```bash
# From project-tracker root
npm install --prefix server
npm install --prefix client
npm install --prefix mcp-server
```

## 2. Start the Backend

```bash
npm run dev --prefix server
```

You should see:
```
Server running on http://localhost:5010
```

## 3. Start the Frontend (New Terminal)

```bash
npm run dev --prefix client
```

You should see:
```
➜  Local:   http://localhost:5011/
```

## 4. Open in Browser

Navigate to `http://localhost:5011` and you're ready to go!

## Create Your First Project

1. Click on the input field that says "New project..."
2. Type a project name (e.g., "My Project")
3. Click "+ Add" or press Enter
4. Click the new project button to select it
5. Start adding tasks!

## Drag & Drop

- Drag tasks between columns to change status
- Pending → Doing → Done

## Using with Claude Code (Recommended!)

Your project tracker comes with **6 AI team members** that help you plan and execute like a world-class PM.

### Setup MCP Integration

1. Find your `~/.claude/claude.json` file
2. Add the project-tracker server:

```json
{
  "mcpServers": {
    "project-tracker": {
      "command": "node",
      "args": ["/absolute/path/to/project-tracker/mcp-server/server.js"]
    }
  }
}
```

3. Restart Claude Code
4. Now use your AI team:

```bash
# Get help from specific team members
@project-tracker get_team_profile(role="Product_Manager")
@project-tracker get_team_profile(role="Tech_Lead")
@project-tracker get_team_profile(role="Frontend_Developer")

# Get PM guidance
@project-tracker get_pm_system_prompt()

# Create and manage work
@project-tracker create_epic(projectId=1, title="Feature Name", priority="high")
@project-tracker create_sprint(projectId=1, name="Sprint 1", start_date="2024-03-20", end_date="2024-04-03", goal="Deliver X")
@project-tracker create_task(projectId=1, title="Build component", priority="high", story_points=5, sprintId=1, assigned_to="Carol")

# Track progress
@project-tracker get_sprint_summary(sprintId=1)
@project-tracker get_project_stats(projectId=1)
```

### AI Team Members

Your tracker includes:
- 🎯 **Product Manager** (Alice) - Strategic planning
- 🏗️ **Tech Lead** (Bob) - Architecture & risk assessment
- 💻 **Frontend Developer** (Carol) - UI/UX guidance
- ⚙️ **Backend Developer** (David) - API & scaling advice
- 🧪 **QA Engineer** (Emma) - Testing strategies
- 🚀 **DevOps Engineer** (Frank) - Deployment & reliability

Each has detailed expertise on their role. See `ai-team/` directory for full profiles.

## Features at a Glance

| Feature | Details |
|---------|---------|
| **Multi-Project** | Manage multiple projects simultaneously |
| **Epics & Sprints** | Break work into epics, plan 2-week sprints |
| **Story Points** | Estimate work 1-21 points (Fibonacci) |
| **Priorities** | Critical, High, Medium, Low |
| **Team Assignment** | Assign tasks to team members |
| **Types** | Tasks, Bugs, Subtasks |
| **Drag & Drop** | Simple workflow between Pending/Doing/Done |
| **Sprint Tracking** | See sprint progress and burndown |
| **AI Team Members** | 6 AI specialists for guidance (Product, Tech Lead, Frontend, Backend, QA, DevOps) |
| **Analytics** | Project stats, team workload, velocity |
| **Local Storage** | No cloud, all data in SQLite |
| **MCP Integration** | Full control via Claude Code |

## Production Setup with SystemD

Want to run as a system service that auto-starts on boot?

```bash
# One-time setup
npm run build --prefix client
cd systemd
sudo ./install.sh

# Then use
sudo systemctl start project-tracker-backend project-tracker-frontend
sudo systemctl status project-tracker-backend project-tracker-frontend
```

See [SYSTEMD_QUICK_REFERENCE.md](SYSTEMD_QUICK_REFERENCE.md) for all commands.

---

## Troubleshooting

### Port Already in Use

If port 5010 or 5011 is in use:
- Find: `lsof -i :5010` or `lsof -i :5011`
- Kill: `kill -9 <PID>`
- Or change port in `server/server.js` or `client/vite.config.js`

### Database Issues

Delete `server/tracker.db` to reset the database (will lose all data).

### MCP Not Connecting

Ensure you have the correct full path in the MCP config, and restart Claude Code.

### SystemD Service Not Starting

Check logs:
```bash
journalctl -u project-tracker-backend -n 20
journalctl -u project-tracker-frontend -n 20
```

## Next Steps

- Add more projects for different areas
- Use with Claude Code to auto-create tasks
- Integrate into your daily workflow
