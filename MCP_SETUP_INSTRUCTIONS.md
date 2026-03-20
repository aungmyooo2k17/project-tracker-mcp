# 🤖 MCP Server Setup Instructions

Your Project Tracker MCP server is installed and configured. Follow these steps to activate it in Claude Code.

---

## ✅ What's Already Done

- ✅ MCP server code installed at `/Users/techfreshcars/personal-project/project-tracker/mcp-server/`
- ✅ Configuration added to `~/.claude/mcp.json`
- ✅ MCP server running in background
- ✅ Backend API (port 5010) running
- ✅ Frontend UI (port 5011) running

---

## 🚀 Activate in Claude Code

### Option 1: Reload MCP Servers (Quick)

1. **In Claude Code**, press **Cmd+Shift+P** (Mac) or **Ctrl+Shift+P** (Windows/Linux)
2. Type: `Claude: Reload MCP Servers`
3. Press **Enter**
4. Wait a few seconds for reload to complete

### Option 2: Restart Claude Code (Reliable)

1. **Exit Claude Code completely**
2. **Restart Claude Code**
3. Wait for it to load all MCP servers

---

## ✅ Verify It's Connected

Once loaded, you should see in MCP Servers list:
- ✅ `project-tracker` · connected

Try using these commands:
```
@project-tracker list_projects()
@project-tracker get_pm_system_prompt()
@project-tracker get_team_profile(role="Product_Manager")
```

---

## 🎯 Available MCP Tools

### Project Management
```
@project-tracker list_projects()
@project-tracker create_project(name="Project Name", description="...")
@project-tracker list_sprints(projectId=1)
@project-tracker create_sprint(projectId=1, name="Sprint 1", ...)
@project-tracker list_epics(projectId=1)
@project-tracker create_epic(projectId=1, title="Epic Title", ...)
@project-tracker list_tasks(projectId=1)
@project-tracker create_task(projectId=1, title="Task Title", ...)
@project-tracker create_bug(projectId=1, title="Bug Title", ...)
```

### AI Team Guidance
```
@project-tracker get_pm_system_prompt()
@project-tracker get_team_profile(role="Product_Manager")
@project-tracker get_team_profile(role="Tech_Lead")
@project-tracker get_team_profile(role="Frontend_Developer")
@project-tracker get_team_profile(role="Backend_Developer")
@project-tracker get_team_profile(role="QA_Engineer")
@project-tracker get_team_profile(role="DevOps_Engineer")
@project-tracker list_team_profiles()
```

### Analytics
```
@project-tracker get_project_stats(projectId=1)
@project-tracker get_sprint_summary(sprintId=1)
@project-tracker get_epic_breakdown(epicId=1)
```

---

## 🔧 If It Doesn't Connect

### Check MCP Server is Running

```bash
ps aux | grep "mcp-server" | grep -v grep
```

If not running, start it:
```bash
cd /Users/techfreshcars/personal-project/project-tracker/mcp-server
nohup node server.js > ~/.project-tracker/mcp-server.log 2>&1 &
```

### Check Configuration

Your MCP server is configured in `~/.claude/mcp.json`:
```json
{
  "mcpServers": {
    "project-tracker": {
      "command": "node",
      "args": [
        "/Users/techfreshcars/personal-project/project-tracker/mcp-server/server.js"
      ]
    }
  }
}
```

### View Logs

```bash
tail -f ~/.project-tracker/mcp-server.log
```

---

## 💡 Usage Examples

### Get PM Guidance
```
I need to plan a sprint for building user authentication.
@project-tracker get_pm_system_prompt()
```

### Create Project & Sprint
```
@project-tracker create_project(name="Auth System")
@project-tracker create_sprint(projectId=1, name="Sprint 1", start_date="2024-03-20", end_date="2024-04-03", goal="Ship authentication MVP")
```

### Ask Team Members
```
What's the architecture approach?
@project-tracker get_team_profile(role="Tech_Lead")

How should we test this?
@project-tracker get_team_profile(role="QA_Engineer")

What about performance?
@project-tracker get_team_profile(role="Backend_Developer")
```

### Track Progress
```
@project-tracker get_sprint_summary(sprintId=1)
@project-tracker get_project_stats(projectId=1)
```

---

## 📊 System Status

| Component | Status | Details |
|-----------|--------|---------|
| Backend API | ✅ Running | Port 5010 |
| Frontend UI | ✅ Running | Port 5011 |
| MCP Server | ✅ Running | Configured in mcp.json |
| Claude Code | ⏳ Pending | Reload MCP servers to connect |

---

## 🎯 Next Steps

1. **Reload MCP Servers** in Claude Code (see above)
2. **Test with a simple command**: `@project-tracker list_projects()`
3. **Open the UI**: http://localhost:5011
4. **Create your first project**
5. **Use @project-tracker with AI guidance**

---

## 📚 Documentation

- [AI_PROJECT_MANAGEMENT_GUIDE.md](AI_PROJECT_MANAGEMENT_GUIDE.md) - PM techniques
- [ai-team/README.md](ai-team/README.md) - Team member profiles
- [SETUP_BY_OS.md](SETUP_BY_OS.md) - System setup

---

**Your Project Tracker MCP is ready to use! 🚀**
