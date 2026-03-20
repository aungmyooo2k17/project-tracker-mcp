# 🏗️ Implementation Guide: Using AI with Project Tracker

This guide shows you how to use your AI project manager team to build software excellently.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                      Your Project                        │
└─────────────────────────────────────────────────────────┘
                            ▼
┌─────────────────────────────────────────────────────────┐
│          Claude Code with AI Team Members                │
│  ┌────────────────────────────────────────────────┐     │
│  │ MCP Connection to Project Tracker              │     │
│  │ ┌──────────────────────────────────────────┐   │     │
│  │ │ AI Team Members                          │   │     │
│  │ │ - Product Manager (Strategy)             │   │     │
│  │ │ - Tech Lead (Architecture)               │   │     │
│  │ │ - Frontend Dev (UI/UX)                   │   │     │
│  │ │ - Backend Dev (APIs/Data)                │   │     │
│  │ │ - QA Engineer (Testing)                  │   │     │
│  │ │ - DevOps Engineer (Deployment)           │   │     │
│  │ └──────────────────────────────────────────┘   │     │
│  └────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────┘
                            ▼
┌─────────────────────────────────────────────────────────┐
│         Project Tracker Backend + MCP Server             │
│  ┌────────────────────────────────────────────────┐     │
│  │ Database (SQLite)                              │     │
│  │ - Projects, Sprints, Epics, Tasks, Bugs       │     │
│  │ - Team Members, Status Tracking                │     │
│  └────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────┘
                            ▼
┌─────────────────────────────────────────────────────────┐
│         Project Tracker Frontend (UI Dashboard)          │
│  Visual sprint board, epic breakdown, team workload      │
└─────────────────────────────────────────────────────────┘
```

## Workflow: How to Build Something

### Phase 1: Ideation (with Product Manager)

**Scenario**: "I want to build user authentication"

**Step 1: Ask Product Manager for guidance**
```bash
@project-tracker get_team_profile(role="Product_Manager")
```

**Step 2: Define the Epic with Alice's help**
```
Epic: "User Authentication System"

Why? Users need secure login/signup/password reset
Success Metrics:
- 95% login success rate
- <100ms auth response time
- Zero security vulnerabilities
- 100% mobile-compatible

Scope:
- Include: Login, signup, password reset, email verification
- Exclude: 2FA, social login (future sprint)

Timeline: 2 sprints (4 weeks)
Team: 1 Frontend, 1 Backend, 1 QA
```

**Step 3: Create Epic in Project Tracker**
```bash
@project-tracker create_epic(
  projectId=1,
  title="User Authentication System",
  description="Secure login/signup/password reset system",
  priority="high"
)
```

---

### Phase 2: Architecture Review (with Tech Lead)

**Ask Bob** (Tech Lead) for the architecture approach:

```bash
@project-tracker get_team_profile(role="Tech_Lead")
```

**Key Questions Bob Answers**:
- "What tech stack should we use?" → JWT + Express + React
- "What are the risks?" → Token revocation, session management
- "How do we scale this?" → Stateless auth with Redis session cache
- "What patterns exist?" → Use passport.js library (battle-tested)

**Create Sprint with Technical Goal**
```bash
@project-tracker create_sprint(
  projectId=1,
  name="Sprint 1: Auth Foundation",
  description="Build login/signup APIs and UI",
  start_date="2024-03-20",
  end_date="2024-04-03",
  goal="Deliver login/signup with email verification"
)
```

---

### Phase 3: Task Breakdown (with Team)

**Break Epic into Features for Sprint 1**

#### Feature 1: Login Flow
```bash
@project-tracker create_task(
  projectId=1,
  title="Design & implement login form",
  description="Create responsive login form with validation",
  type="task",
  priority="high",
  story_points=5,
  sprintId=1,
  epicId=1,
  assigned_to="Carol"  # Frontend Developer
)

@project-tracker create_task(
  projectId=1,
  title="Build login API endpoint",
  description="POST /api/auth/login with JWT token return",
  type="task",
  priority="high",
  story_points=8,
  sprintId=1,
  epicId=1,
  assigned_to="David"  # Backend Developer
)

@project-tracker create_task(
  projectId=1,
  title="Test login scenarios",
  description="Valid/invalid credentials, rate limiting, edge cases",
  type="task",
  priority="high",
  story_points=3,
  sprintId=1,
  epicId=1,
  assigned_to="Emma"  # QA Engineer
)
```

#### Feature 2: User Signup
```bash
# Similar breakdown...
```

**Verify Coverage**
```bash
@project-tracker get_epic_breakdown(epicId=1)
```

Shows:
- All tasks created
- Total story points (30-35 typically fills a sprint)
- Team distribution
- No missing pieces

---

### Phase 4: Sprint Execution

#### Daily: Stand-up & Blocking
```bash
# Check sprint status each morning
@project-tracker get_sprint_summary(sprintId=1)

# Output shows:
# - 15 tasks pending
# - 8 tasks in progress
# - 5 tasks completed
# - Total velocity: 38 points (on track for ~40 point sprint)
```

**When Carol (Frontend) gets stuck**:
```bash
@project-tracker get_team_profile(role="Frontend_Developer")

# Ask Carol about:
# - Component structure (reusable parts)
# - Accessibility requirements
# - Performance targets
# - Testing strategy
```

**When David (Backend) hits a scaling question**:
```bash
@project-tracker get_team_profile(role="Backend_Developer")

# Ask David about:
# - Database optimization (indexes, queries)
# - Caching strategy (Redis TTL)
# - API rate limiting
# - Error handling patterns
```

**Creating Bugs During Development**:
```bash
@project-tracker create_bug(
  projectId=1,
  title="Login form not responsive on mobile",
  description="Breaks on iPhone 12, input fields overlap",
  priority="high",
  sprintId=1,
  assigned_to="Carol"
)
```

#### Mid-Sprint: Check Progress (Wednesday)
```bash
@project-tracker get_sprint_summary(sprintId=1)

# If behind on velocity:
# 1. Identify in-progress blocking tasks
# 2. Add more hands to unblock
# 3. Consider deferring low-priority items

# If on track:
# 1. Continue with planned pace
# 2. Start planning next sprint
# 3. Identify tech debt to handle
```

---

### Phase 5: Testing & QA (with Emma)

**Ask Emma** (QA) about test strategy:
```bash
@project-tracker get_team_profile(role="QA_Engineer")
```

**Emma creates test plan**:
```
Login Feature Tests:
✓ Happy path: Valid email + password → logged in
✓ Invalid email: Shows error message
✓ Invalid password: Shows error message
✓ Rate limiting: 5 failed attempts → locked out
✓ Accessibility: Keyboard navigation works
✓ Mobile: Responsive on iPhone 12
✓ Performance: <200ms response time
```

**Mark tasks done in tracker**:
```bash
@project-tracker update_task(
  taskId=15,
  updates={"status":"done"}
)
```

---

### Phase 6: Deployment (with DevOps)

**Ask Frank** (DevOps) about rollout:
```bash
@project-tracker get_team_profile(role="DevOps_Engineer")
```

**Frank's deployment strategy**:
```
1. Deploy to staging environment
2. Run smoke tests (auto-login flow)
3. Performance test (load 100 concurrent users)
4. Deploy to production with feature flag
5. Monitor error rates, latency, usage
6. Gradual rollout: 10% → 50% → 100%
7. Alert on any anomalies
```

**Assign deployment task**:
```bash
@project-tracker create_task(
  projectId=1,
  title="Deploy auth to production",
  description="Feature flag → gradual rollout → monitor",
  type="task",
  priority="high",
  story_points=3,
  sprintId=1,
  assigned_to="Frank"
)
```

---

### Phase 7: Sprint Review & Retrospective

**Sprint Review** (show stakeholders):
```bash
@project-tracker get_sprint_summary(sprintId=1)
@project-tracker get_project_stats(projectId=1)

Demo:
1. Login flow works
2. Signup creates account
3. Email verification works
4. Performance meets targets
5. Mobile experience great
```

**Retrospective** (team improvement):

Team discusses:
```
What went well?
- David nailed the API design
- Carol's components are reusable
- Emma caught 3 important bugs

What didn't work?
- Email service integration took longer than expected
- Didn't add rate limiting initially (rushed QA)

Next sprint improvements?
1. Do security review earlier
2. Add monitoring before release
3. Pair on tricky integration work
```

---

## Advanced: Multi-Team Workflow

### Large Projects (3+ developers)

**Squad Setup**:
```
Squad 1 (Backend Focus)          Squad 2 (Frontend Focus)
├─ Tech Lead (Bob)               ├─ Frontend Lead (Carol)
├─ Backend Dev (David)           ├─ Backend Dev (David 2)
└─ QA (Emma)                     └─ QA (Emma 2)
```

**Sync Points**:
- Monday 10am: Squad 1 planning
- Monday 2pm: Squad 2 planning
- Wednesday 3pm: Dependency sync (Bob + Tech Lead)
- Friday 4pm: Joint sprint review
- Friday 5pm: Next sprint planning

**Track Dependencies**:
```bash
# Squad 1 needs: User API
@project-tracker create_task(
  projectId=1,
  title="Build User API endpoints",
  description="GET/POST /users, required by Squad 2",
  sprintId=2,
  assigned_to="David"
)

# Squad 2 depends on it
@project-tracker create_task(
  projectId=1,
  title="Integrate User API in UI",
  description="Blocked by: Build User API endpoints",
  sprintId=2,
  assigned_to="Carol"
)
```

---

## Real-World Scenarios

### Scenario 1: Missed Sprint Goal

**Wednesday**: Realize we won't hit the goal.

**Action**:
```bash
# Get current status
@project-tracker get_sprint_summary(sprintId=1)

# Check what's blocking
@project-tracker list_tasks(projectId=1, sprintId=1, status="doing")

# Ask Tech Lead if we can defer low-priority items
@project-tracker get_team_profile(role="Tech_Lead")

# Update tasks, move low-priority to backlog
@project-tracker update_task(taskId=20, updates={"sprintId": null})
```

**Solution**:
1. Focus team on critical path
2. Pair up for blockers
3. Defer "nice to have"
4. Hit core goal

---

### Scenario 2: Production Bug Discovered

**Friday at 5pm**: Bug in login (users locked out).

**Incident Response**:
```bash
# Create bug immediately
@project-tracker create_bug(
  projectId=1,
  title="LOGIN BROKEN: Users locked out after 5 minutes",
  priority="critical",
  assigned_to="David"
)

# Get Bob (Tech Lead) to help diagnose
@project-tracker get_team_profile(role="Tech_Lead")

# Implement hotfix
# Test hotfix
# Get Frank (DevOps) to deploy
@project-tracker get_team_profile(role="DevOps_Engineer")
```

**Timeline**:
- 5:00pm - Bug reported
- 5:15pm - Root cause identified (session timeout logic)
- 5:30pm - Hotfix deployed
- 5:45pm - Monitoring confirms fix
- Saturday - Retrospective on why this escaped QA

---

### Scenario 3: Feature Creep

**Wednesday**: Product Manager asks: "Can we add 2FA to this sprint?"

**Decision Framework**:
```bash
# Current capacity check
@project-tracker get_sprint_summary(sprintId=1)

# Ask Alice (Product Manager) about priority
@project-tracker get_team_profile(role="Product_Manager")

# If adding 2FA:
@project-tracker create_epic(projectId=1, title="2FA Support", priority="high")
@project-tracker create_task(projectId=1, title="2FA implementation", story_points=13)

# Check if it fits
Total points: 38 (original) + 13 (2FA) = 51 > 40 (capacity)

# Solution: Defer something or extend timeline
```

---

## Tips for Success

### 1. **Ask Before Building**
- Product Manager → Define what to build
- Tech Lead → Define how to build it
- Then → Build it

### 2. **Estimate Realistically**
- If unsure → Estimate higher
- If >13 points → Break it down
- If <1 point → Group with others

### 3. **Test Early**
- Don't wait until end of sprint
- QA reviews tasks mid-sprint
- Bugs fixed immediately

### 4. **Deploy Safely**
- Feature flags for risky features
- Gradual rollouts (not all-or-nothing)
- Monitor post-deploy
- Rollback plan always ready

### 5. **Learn from Every Sprint**
- What slowed us down?
- What accelerated us?
- How do we do better?
- Update processes based on learnings

---

## Checklist: Ready to Ship?

Before deploying to production:

- [ ] All tasks in sprint marked "done"
- [ ] All bugs fixed or deferred
- [ ] QA sign-off received
- [ ] Code reviewed by Tech Lead
- [ ] Performance targets met
- [ ] Security review completed
- [ ] Monitoring configured
- [ ] Rollback plan documented
- [ ] Team trained on changes
- [ ] Stakeholders informed

---

## Resources

- `AI_PROJECT_MANAGEMENT_GUIDE.md` - Comprehensive PM guide
- `ai-team/` - Team member profiles
- `README.md` - Full feature documentation
- `QUICK_START.md` - Setup instructions

## Next Steps

1. **Set up MCP connection** with Claude Code
2. **Read team member profiles** to understand each person's expertise
3. **Plan your first sprint** using Alice (Product Manager) + Bob (Tech Lead)
4. **Break into tasks** and assign to team
5. **Execute sprint** with daily standups
6. **Review & improve** in retrospective

Good luck shipping! 🚀

---

## FAQ

**Q: How often should we sync with AI team?**
A: Daily for blockers. Weekly for planning/review. Anytime you're stuck on a decision.

**Q: What if we don't hit the sprint goal?**
A: That's okay! Analyze why (underestimated, blocked, scope changed). Improve next sprint.

**Q: How do we handle technical debt?**
A: Include it in sprint planning. Tech Lead (Bob) assesses urgency. Usually 1-2 tasks per sprint.

**Q: Can we change sprint mid-way?**
A: Minimize changes, but critical bugs/security fixes override. Use feature flags for risky work.

**Q: How much should we estimate?**
A: Typical sprint: 25-35 story points for small team. Adjust based on velocity trends.
