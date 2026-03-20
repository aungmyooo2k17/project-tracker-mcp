# 🎯 START HERE

Welcome to **AI-Powered Project Tracker** - a complete system for managing projects like a world-class engineering team.

## What You Have

### The System (3 Components)
1. **Frontend** (React) - Visual sprint board and project dashboard
2. **Backend** (Express + SQLite) - API and data storage
3. **MCP Server** - AI integration with Claude Code

### The AI Team (6 Members)
- 🎯 Product Manager (Alice) - Strategic planning
- 🏗️ Tech Lead (Bob) - Architecture & risk
- 💻 Frontend Developer (Carol) - UI/UX
- ⚙️ Backend Developer (David) - APIs & scaling
- 🧪 QA Engineer (Emma) - Testing & quality
- 🚀 DevOps Engineer (Frank) - Deployment & reliability

---

## Choose Your Path

### 🏃 Path 1: "Just Get It Running" (5 minutes)
Follow this if you want to see the app working first, then learn.

**Next**: Go to [QUICK_START.md](QUICK_START.md)
- Install dependencies
- Start backend and frontend
- Create your first project
- See the UI in action

---

### 🧠 Path 2: "Understand the AI System" (20 minutes)
Follow this if you want to understand how to leverage AI for PM.

**Next**: Go to [ai-team/README.md](ai-team/README.md)
- Meet your AI team members
- Understand each person's expertise
- Learn their communication styles
- See examples of how to work with them

**Then**: Read [AI_PROJECT_MANAGEMENT_GUIDE.md](AI_PROJECT_MANAGEMENT_GUIDE.md)
- Core principles of AI-assisted PM
- Sprint planning framework
- Estimation techniques
- Risk management
- AI prompts for every situation

---

### 📖 Path 3: "Full Implementation Guide" (30 minutes)
Follow this if you want to build something real using the system.

**Next**: Go to [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md)
- Complete workflow for building features
- How each AI team member contributes
- Real-world scenarios and solutions
- Deployment and monitoring
- Multi-team coordination

---

### 🔧 Path 4: "Set Up & Integrate with Claude Code"
Follow this if you want AI integration with Claude Code.

**Prerequisites**: Complete Path 1 first

**Next**:
1. Read [QUICK_START.md](QUICK_START.md) → "Using with Claude Code" section
2. Add MCP server to `~/.claude/claude.json`
3. Restart Claude Code
4. Test with: `@project-tracker get_pm_system_prompt()`

---

### 📚 Path 5: "Full Documentation Deep Dive"
Follow this if you want to know everything.

**Read in order**:
1. [README.md](README.md) - Overview and API reference
2. [QUICK_START.md](QUICK_START.md) - Setup and basics
3. [ai-team/README.md](ai-team/README.md) - Team member profiles
4. [AI_PROJECT_MANAGEMENT_GUIDE.md](AI_PROJECT_MANAGEMENT_GUIDE.md) - PM guide
5. [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md) - Real-world workflows
6. Individual team profiles in `ai-team/` - Detailed expertise

---

## Quick Decision Tree

```
What do you want to do?

├─ "See the app working now"
│  └─ → QUICK_START.md (5 min)
│
├─ "Understand how to use AI for PM"
│  ├─ ai-team/README.md (10 min)
│  └─ AI_PROJECT_MANAGEMENT_GUIDE.md (15 min)
│
├─ "Build something real"
│  ├─ IMPLEMENTATION_GUIDE.md (30 min)
│  └─ Use @project-tracker with Claude Code
│
├─ "Set up AI integration"
│  ├─ QUICK_START.md → MCP section
│  └─ Integrate with Claude Code
│
└─ "Learn everything"
   └─ Read all documentation (60+ min)
```

---

## The 5-Minute Overview

### What This Does
You're building a **project management tool with built-in AI advisors**. Think of it like hiring an entire engineering team for strategic advice.

### How It Works

**1. Planning Phase**
```
You: "I want to build user authentication"
                ↓
Product Manager (Alice): "Here's the epic breakdown and success metrics"
Tech Lead (Bob): "Here's the technical approach and risks"
                ↓
Create epic, sprint, and tasks in the tracker
```

**2. Execution Phase**
```
Frontend Dev (Carol): "Here's the component structure"
Backend Dev (David): "Here's the API design"
QA Engineer (Emma): "Here's the test plan"
DevOps Engineer (Frank): "Here's the deployment strategy"
                ↓
Team implements the work
```

**3. Monitoring Phase**
```
Track sprint progress
Monitor team workload
Get alerts on blockers
Adjust timeline if needed
```

### Key Features
- **Epics & Sprints** - Large features broken into 2-week planning cycles
- **Story Points** - Estimate work realistically
- **Team Assignment** - See who's doing what
- **AI Guidance** - Get expert advice from 6 specialists
- **Local & Private** - Everything stays on your machine
- **MCP Integration** - Use with Claude Code for automation

---

## Your Next Step

**Choose one of the paths above and dive in!**

If you're not sure which path, start with:
1. **Path 1** (QUICK_START) - Get it running (5 min)
2. **Path 2** (AI_TEAM) - Understand the team (15 min)
3. **Path 4** (MCP Setup) - Integrate with Claude (10 min)

Then you're ready to build! 🚀

---

## FAQ

**Q: Do I need Claude Code to use this?**
A: No. The UI works standalone. Claude Code just adds AI team integration.

**Q: How is this different from Jira/Monday.com?**
A: It's simpler (local, no account), includes AI team members, and emphasizes sprint planning.

**Q: Can I use this for personal projects?**
A: Yes! It's perfect for solo work or small teams.

**Q: How do the AI team members work?**
A: They're detailed profiles you reference for expertise. Not actual AI (unless integrated with Claude Code).

**Q: Can I extend this?**
A: Yes! It's open source. Add custom fields, workflows, or integrations as needed.

**Q: What database does it use?**
A: SQLite (local, no setup needed). Stored in `server/tracker.db`.

---

## Need Help?

- **Setup issues?** → See QUICK_START.md
- **How to structure work?** → See AI_PROJECT_MANAGEMENT_GUIDE.md
- **How to use AI team?** → See ai-team/README.md
- **Real-world examples?** → See IMPLEMENTATION_GUIDE.md
- **Team member advice?** → See ai-team/[role].md

---

## You're All Set!

Pick your path above and get started. Happy shipping! 🚀

*Remember: This is a tool to help you think better, plan better, and execute better. The real magic is in how you use it with your team.*
