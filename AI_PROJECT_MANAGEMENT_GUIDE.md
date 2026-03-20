# 🧠 AI-Powered Project Management Guide

This guide teaches you how to leverage AI for world-class project management. Use this with your AI team members to ship faster, smarter, and with fewer mistakes.

## Core Principles

### 1. **Define Before Building**
> "Measure twice, cut once"

Before coding, get alignment on:
- **Why** are we building this? (User problem + business impact)
- **What** will success look like? (Measurable metrics)
- **How** will we build it? (Technical approach)
- **Who** will build it? (Team assignment)

**AI Prompt**:
```
I need to build [feature].
The user problem is [description].
Success looks like [metrics].
We have [constraints - timeline/budget/team].
What's our approach?
```

---

### 2. **Break Down Large Work**
> "You can't sprint with ambiguity"

Use this hierarchy:
```
Epic (3-6 months)
├── Feature (1-2 sprints)
│   ├── Task (3-5 story points)
│   │   ├── Subtask (<=3 points)
│   │   └── Subtask
│   └── Task
├── Feature
└── Bug/Tech Debt
```

**AI Prompt**:
```
I have this epic: [description]
Break it into features for a 2-week sprint.
Each feature should be shippable and valuable.
Prioritize by user impact.
```

---

### 3. **Estimate Realistically**
> "Velocity matters more than effort"

Use story points (Fibonacci scale: 1, 2, 3, 5, 8, 13, 21):
- **1-2 pts**: Trivial, no dependencies
- **3-5 pts**: Small feature or bug fix
- **8-13 pts**: Medium feature, some complexity
- **21+ pts**: Break it down further!

**Team Velocity**: Track completed story points per sprint
- Week 1: 25 pts
- Week 2: 28 pts
- Week 3: 30 pts
- Average: 27-28 pts per sprint (your capacity)

**AI Prompt**:
```
Task: [description]
Team skills: [list]
Tech stack: [list]
Estimate story points 1-21.
Flag dependencies and risks.
```

---

### 4. **Identify Risks Early**
> "A risk seen is a risk half-solved"

Ask these questions:
- Does this need new technology? (learning curve)
- Are there external dependencies? (third-party APIs, design approvals)
- What could go wrong? (failure modes)
- How will we know if it's working? (metrics)
- What's the rollback plan? (recovery)

**AI Prompt**:
```
We're building [feature] using [tech stack].
In [timeline].
What could go wrong?
How do we prevent it?
What's our plan B?
```

---

### 5. **Track Progress, Not Hours**
> "Burndown charts don't measure progress"

Focus on:
- **Completed** tasks (definition of done: tested, reviewed, merged)
- **In progress** (what's blocking it?)
- **Pending** (dependencies?)

NOT:
- ❌ Hours spent
- ❌ % of code written
- ❌ Busyness

**AI Prompt**:
```
Sprint progress:
- Pending: 15 tasks
- In progress: 8 tasks (list blockers)
- Done: 12 tasks

Expected finish: [date]
On track? What's blocking us?
```

---

## Sprint Planning (AI-Optimized)

### Phase 1: Define Sprint Goal (30 min)
**Use**: Product Manager (Alice)

```
Sprint [#]: [One sentence goal]
"Implement user authentication system"

Why matters: [User impact]
Success metrics: [Measurable outcomes]
- 95% successful login rate
- <100ms auth response time
- Zero security vulnerabilities

Scope: [What's included/excluded]
- Include: Login, signup, password reset
- Exclude: 2FA, OAuth (next sprint)

Risks: [Known blockers]
- Need security review
- Design not yet approved
```

**AI Prompt**:
```
Next sprint goal: [description]
Target metrics: [list]
Timeline: 2 weeks
Team: [size and composition]
What could derail us?
How do we mitigate risks?
```

---

### Phase 2: Break Down Features (45 min)
**Use**: Product Manager + Tech Lead (Alice + Bob)

```
Epic: User Authentication

Feature 1: Login Flow
├── Task 1: Create login form component (3 pts, Carol)
├── Task 2: Build login API endpoint (5 pts, David)
├── Task 3: Integrate with auth service (5 pts, David)
├── Task 4: Test login flow (3 pts, Emma)
└── Task 5: Deploy to staging (2 pts, Frank)

Feature 2: User Registration
├── Task 1: Create signup form (5 pts, Carol)
├── Task 2: Build registration endpoint (5 pts, David)
├── Task 3: Email verification system (8 pts, David)
└── Task 4: Security testing (5 pts, Emma)

Feature 3: Password Reset
├── Task 1: Reset form and flow (3 pts, Carol)
├── Task 2: Email sending backend (5 pts, David)
└── Task 3: Edge case testing (3 pts, Emma)

Tech Debt: Refactor auth module (5 pts, Bob)
```

**AI Prompt**:
```
Epic: [title and description]
Requirements: [user stories]
Target sprint points: [number, usually 25-30]

Break into features.
Each feature should be shippable independently.
Identify dependencies.
Estimate story points.
Assign to team members.
```

---

### Phase 3: Estimate & Finalize (30 min)
**Use**: Full Team

Each developer estimates their tasks:
- What could make it harder?
- What assumptions are we making?
- Do we have all the info we need?

**Questions to Ask**:
- "Is this 3 points or 5 points?" → Usually 5 if unsure
- "Do we have blockers?" → Document in task description
- "Can this be split smaller?" → If >8 pts, yes
- "Who's doing this?" → Assign person, not just "team"

**Final Checklist**:
- [ ] Sprint goal is clear
- [ ] Tasks have acceptance criteria
- [ ] Blockers are identified
- [ ] Team is assigned
- [ ] Total story points = team velocity

---

## During Sprint (Execution)

### Daily Standup (15 min)
Each person: "Yesterday I X, today I'm Y, blocker: Z"

**With AI**:
```
@project-tracker list_tasks(projectId=1, sprintId=2, status="doing")
```

Shows what's in progress. Fix blockers immediately.

### Mid-Sprint Check (Friday)
**Use**: Tech Lead + Product Manager

```
On track to complete [X] story points?
Velocity good/slow/concerning?
Need to scope out? Which tasks?
Any emerging risks?
```

### Weekly Metrics Review
Track and share:
- Burndown (story points completed)
- Bug count (new vs fixed)
- PR review time (code moving fast?)
- Deployment frequency (shipping often?)

---

## Sprint Review & Retro

### Review (30 min)
"Did we deliver what we committed?"

For each completed feature:
- Demo to stakeholders
- Get feedback
- Document learnings

**AI Summary**:
```
@project-tracker get_sprint_summary(sprintId=2)
```

Shows completed tasks, pending work, and velocity.

### Retrospective (30 min)
"What went well? What sucked? How do we improve?"

**Template**:
```
What went well?
- [Team member] nailed [task]
- [Process] helped us ship faster
- [Tool] made work easier

What didn't work?
- [Blocker] stopped us for 2 days
- [Process] slowed us down
- [Miscommunication] caused rework

Next sprint improvements:
1. [Action item]
2. [Action item]
3. [Action item]
```

---

## Handling Common Scenarios

### Scenario 1: "We'll Never Finish This Sprint"
**Wednesday afternoon**, velocity trending low.

**Action**:
1. Review pending tasks with team
2. Identify must-do vs nice-to-have
3. Move nice-to-have to backlog
4. Focus on quality over quantity

**AI Help**:
```
@project-tracker list_tasks(projectId=1, sprintId=2)
Show tasks by priority. Which can we defer?
```

---

### Scenario 2: "This Task is Taking Forever"
**Thursday**, a 5-point task is only 30% done.

**Action**:
1. What's the blocker?
2. Is it a learning curve (help the person)
3. Is it a design issue (pivot approach)
4. Is it underestimated (extend timeline)

**AI Help** (ask relevant team member):
- Frontend stuck? → Ask Carol (Frontend_Developer)
- Backend stuck? → Ask David (Backend_Developer)
- Architecture wrong? → Ask Bob (Tech_Lead)

---

### Scenario 3: "We Shipped a Bug"
**Production**, users reporting issues.

**Incident Response**:
1. **Triage** (5 min): How severe? % of users?
2. **Mitigate** (15 min): Revert, hotfix, or workaround?
3. **Fix** (1-4 hours): Root cause analysis
4. **Release** (30 min): Deploy fix
5. **Monitor** (1 hour): Ensure stable
6. **Postmortem** (next day): How did this escape QA?

**AI Help**:
```
@project-tracker create_bug(projectId=1, title="[Bug]", priority="critical")
```

---

### Scenario 4: "Scope Creep is Killing Us"
**Mid-sprint**, stakeholder requests new feature.

**Decision Matrix**:
```
Is this critical?
├─ YES: What do we defer to fit it?
└─ NO: Add to backlog for next sprint

Is this a bug fix?
├─ YES: Fix immediately
└─ NO: (above)

Does this have >3 day impact?
├─ YES: Discuss with Product Manager
└─ NO: Fit it if we have capacity
```

---

## AI Prompts for Common Tasks

### Sprint Planning
```
I'm planning a sprint to [goal].
Team: [size]
Duration: 2 weeks
Capacity: [X story points]

Here's what we want to build:
[Feature list]

Break this into:
1. Prioritized features
2. Story point estimates
3. Risk assessment
4. Success metrics
5. Suggested team assignments
```

### Estimating a Feature
```
Feature: [description]
Technical approach: [architecture]
Team experience with this: [assessment]
External dependencies: [list]

Estimate story points (1-21).
What could make this harder?
What assumptions are we making?
How confident are we in this estimate?
```

### Identifying Risks
```
We're building [feature].
Here's our approach: [technical design]
Team: [skills and experience]
Timeline: [sprint count]

What could go wrong?
How likely is each risk?
How do we prevent/mitigate?
What's our rollback plan?
```

### Sprint Review Summary
```
@project-tracker get_sprint_summary(sprintId=2)
@project-tracker get_project_stats(projectId=1)

Summarize:
- What did we complete?
- What's still pending?
- Why didn't we finish [task]?
- What's our velocity trend?
- What should we improve next sprint?
```

---

## Advanced: Scaling Across Multiple Teams

### Team Structure
```
Product + 2 Engineers → Squad 1 (2 week sprint)
Product + 3 Engineers → Squad 2 (2 week sprint)
Tech Lead coordinates → Dependency management
```

### Sync Points
- **Monday 10am**: Sprint kickoff (Squad 1)
- **Monday 2pm**: Sprint kickoff (Squad 2)
- **Wednesday 3pm**: Mid-sprint sync (all leads)
- **Friday 4pm**: Sprint review (all teams)
- **Friday 5pm**: Planning for next sprint

### Dependency Management
```
@project-tracker list_tasks(projectId=1)

Find tasks assigned to different squads.
Identify blockers between squads.
Adjust timeline if needed.
```

---

## Metrics That Matter

### Velocity
- Track story points completed per sprint
- Look for trends (not individual sprints)
- Use to predict capacity

### Quality
- Bug escape rate (bugs found by users post-release)
- Code review time (PR approval speed)
- Test coverage (% of code with tests)

### Efficiency
- Deploy frequency (how often we ship)
- Lead time (idea → production)
- Cycle time (pull request → merged)

### Team Health
- Sprint goal completion % (should be 85%+)
- Feature cycle time trending down
- Team morale (retrospective feedback)

---

## Summary: The AI PM Checklist

Before each sprint:
- [ ] Sprint goal is clear and measurable
- [ ] Features broken down to 3-5 point tasks
- [ ] Risks identified and mitigation planned
- [ ] Team assigned and committed
- [ ] Blockers/dependencies documented
- [ ] Success metrics defined

During the sprint:
- [ ] Daily standup: 15 min, blockers fixed same day
- [ ] Mid-sprint check: on track?
- [ ] Emerging issues: escalated immediately
- [ ] Code reviews: <24hr turnaround

End of sprint:
- [ ] All completed work reviewed and tested
- [ ] Demo to stakeholders
- [ ] Metrics tracked (velocity, quality, efficiency)
- [ ] Retro to improve next sprint

---

## Resources

- **Team Profiles**: See `/ai-team` directory
- **MCP Tools**: Use `@project-tracker` in Claude Code
- **Templates**: Use prompts above as starting points
- **Examples**: Check completed sprints for patterns

**Remember**: These are guidelines, not rules. Adapt them to your team and project needs.

Good luck shipping! 🚀
