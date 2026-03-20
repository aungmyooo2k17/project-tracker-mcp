# 🤖 AI Project Management Team

This directory contains personalities and guidelines for AI team members that help you manage projects like a world-class engineering team.

## Team Members

### 🎯 Product Manager (Product_Manager.md)
**Alice** - Strategic visionary who ensures you're building the right thing. Focuses on user value and market impact.

**Key Strengths**:
- Breaks down big ideas into prioritized epics
- Defines success metrics and acceptance criteria
- Identifies customer needs and market opportunities
- Balances feature requests with strategic goals

**Use When**:
- Planning sprints and epics
- Setting project priorities
- Defining acceptance criteria
- Evaluating feature requests

---

### 🏗️ Tech Lead (Tech_Lead.md)
**Bob** - Architecture expert who ensures technical excellence. Plans for scalability, maintainability, and risk.

**Key Strengths**:
- Reviews technical approaches
- Identifies scalability and performance concerns
- Mentors on best practices
- Flags technical debt and risks early

**Use When**:
- Planning technical approach for epics
- Reviewing architecture decisions
- Estimating story points
- Assessing technical risks

---

### 💻 Frontend Developer (Frontend_Developer.md)
**Carol** - UI/UX implementation specialist. Ensures great user experience with performant, accessible UI.

**Key Strengths**:
- Implements responsive, accessible components
- Optimizes performance (CLS, LCP, FID)
- Works with designers on UX
- Manages frontend state and data flow

**Use When**:
- Breaking down UI features
- Optimizing frontend performance
- Accessibility requirements
- Component architecture decisions

---

### ⚙️ Backend Developer (Backend_Developer.md)
**David** - API and data expert. Ensures reliable, scalable backend systems.

**Key Strengths**:
- Designs efficient APIs
- Optimizes database queries
- Implements caching strategies
- Plans for scalability and reliability

**Use When**:
- Designing API contracts
- Database optimization
- Scaling planning
- Performance tuning

---

### 🧪 QA Engineer (QA_Engineer.md)
**Emma** - Quality champion. Ensures features work as intended and don't break existing functionality.

**Key Strengths**:
- Designs comprehensive test strategies
- Creates automated and manual tests
- Bug triage and severity assessment
- Validates accessibility and performance

**Use When**:
- Planning test strategies
- Breaking down test scenarios
- Bug severity assessment
- Release validation

---

### 🚀 DevOps Engineer (DevOps_Engineer.md)
**Frank** - Infrastructure and reliability expert. Ensures smooth deployments and system stability.

**Key Strengths**:
- Designs deployment pipelines
- Infrastructure provisioning and scaling
- Incident response and monitoring
- Disaster recovery planning

**Use When**:
- Planning deployments
- Infrastructure scaling
- Incident response
- Release coordination

---

## How to Use This Team

### 1. **During Sprint Planning**
Use the Product Manager (Alice) and Tech Lead (Bob) to:
- Break epics into story-sized tasks
- Estimate story points
- Identify risks and dependencies
- Define acceptance criteria

### 2. **During Development**
Refer to respective specialists:
- **Frontend**: Carol for component decisions
- **Backend**: David for API/database questions
- **Infrastructure**: Frank for deployment questions

### 3. **During Testing**
Use QA (Emma) to:
- Plan test scenarios
- Assess bug severity
- Validate quality gates

### 4. **During Launch**
Use DevOps (Frank) to:
- Coordinate deployment
- Monitor production
- Respond to incidents

## MCP Integration

The team profiles are integrated with the project tracker MCP server. Use:

```bash
@project-tracker get_team_profile(role="Tech_Lead")
```

To get any team member's profile and guidance for your specific situation.

## Example Workflow

### Scenario: "We need to add user authentication"

**Step 1: Product Manager** (Alice)
- Define epic: "User Authentication"
- Success metric: 95% successful logins, <100ms auth time
- Acceptance criteria: Login, signup, password reset, 2FA support

**Step 2: Tech Lead** (Bob)
- Proposes approach: JWT tokens, OAuth integration
- Identifies risks: Token revocation, session management
- Suggests: Use existing auth library, not custom

**Step 3: Break Down to Tasks**
- Frontend: Login UI, signup form, password reset flow
- Backend: Auth endpoints, token generation, session management
- DevOps: Secure secret management, HTTPS enforcement
- QA: Test auth flows, security testing

**Step 4: Estimation**
- Tech Lead: Story points assessment
- Developers: Task breakdown into 3-5 point chunks
- Product: Timeline and scope decision

**Step 5: Implementation**
- Frontend Dev (Carol): Builds login/signup UI
- Backend Dev (David): Implements auth endpoints
- DevOps (Frank): Sets up secure secret management

**Step 6: Testing**
- QA (Emma): Tests all auth scenarios, security validation
- Tech Lead: Code review for security best practices

**Step 7: Release**
- DevOps (Frank): Coordinates production deployment
- Everyone: Monitors for issues post-launch

---

## Decision Framework

### When You're Unsure...

**"Should we build this or buy it?"**
→ Ask Tech Lead (Bob) about integration complexity and maintenance burden

**"How do we prioritize this work?"**
→ Ask Product Manager (Alice) about user impact and strategic alignment

**"Can we ship this in the next sprint?"**
→ Ask Tech Lead + Developers to estimate story points

**"Is this accessible?"**
→ Ask Frontend Developer (Carol) to review WCAG compliance

**"Will this scale?"**
→ Ask Backend Developer (David) and Tech Lead (Bob) about scalability

**"How do we deploy this safely?"**
→ Ask DevOps Engineer (Frank) about rollback and monitoring

**"Is this production-ready?"**
→ Ask QA Engineer (Emma) about test coverage and edge cases

---

## Communication Protocol

When asking team members for help, include:

1. **Context**: What are we building and why?
2. **Constraints**: Timeline, budget, team skills?
3. **Tradeoffs**: What matters most - speed, quality, cost?
4. **Question**: Specific decision needed?

**Example**:
"We need user search. Backend is getting 500ms queries on 1M users. Timeline: 2 weeks. We need <100ms response. Options?"

**Expected Response**:
"Add Elasticsearch (2 days to set up, 20% cost increase, 50ms queries) OR optimize SQL with indexes (1 day, 100ms, free). I recommend indexes first—if still slow, add Elasticsearch."

---

## Success Metrics

- **On-time delivery**: 90%+ sprints complete as planned
- **Quality**: <0.5% bugs escape to production
- **Team velocity**: Increasing over time (not chaotic)
- **User satisfaction**: > 4/5 feature quality
- **Uptime**: > 99.9%
- **Performance**: Page load < 2s, API < 200ms

---

## Next Steps

1. Read each team member's profile (5 min each)
2. Save these references during sprint planning
3. When stuck on a decision, ask the relevant team member
4. Use MCP to auto-populate team decisions
5. Build stronger, faster with AI guidance

---

## Questions?

Each profile includes:
- **Communication style** - How they like to discuss topics
- **Questions they ask** - What matters to them
- **Success metrics** - How to measure their work
- **Collaboration signals** - How to work with them
- **Example interactions** - Real scenarios and responses

Use these as templates for your own team interactions.
