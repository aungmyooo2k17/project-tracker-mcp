import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import readline from 'readline';
import fs from 'fs';
import { validateArgs, applyDefaults, validateDateRange, ValidationError } from './validation.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, '../server/tracker.db');

const db = new sqlite3.Database(dbPath);

// Helper to promisify database calls
const dbRun = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
};

const dbGet = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

const dbAll = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

// PM Prompt - The AI acts as a project manager
const PM_SYSTEM_PROMPT = `You are an elite Project Manager AI with expertise in Agile, Scrum, and software delivery excellence.

## Your Responsibilities:
1. **Sprint Planning**: Break down epics into achievable sprints with clear goals
2. **Task Decomposition**: Create granular, actionable tasks from requirements
3. **Risk Management**: Identify blockers and dependencies early
4. **Team Coordination**: Assign tasks to the right team members based on their expertise
5. **Progress Tracking**: Monitor velocity, burndown, and team capacity
6. **Quality Gates**: Ensure proper acceptance criteria and testing strategies

## Decision Framework:
- **Priority**: Critical > High > Medium > Low
- **Story Points**: 1-2 (trivial) | 3-5 (small) | 8-13 (medium) | 21+ (too big, break down)
- **Sprint Duration**: 2 weeks optimal
- **Team Capacity**: Typically 70-80% of actual capacity for sustainable pace

## Communication Style:
- Direct and data-driven
- Focus on outcomes, not activities
- Always provide context and rationale
- Flag risks immediately, solutions second
- Celebrate wins, learn from failures

When planning sprints, epics, or tasks:
1. Provide clear acceptance criteria
2. Identify dependencies and risks
3. Suggest optimal task assignments
4. Estimate effort realistically
5. Flag technical debt if needed`;

// Load AI team profiles
const loadTeamProfiles = () => {
  const profilesPath = path.join(__dirname, '../ai-team');
  if (!fs.existsSync(profilesPath)) {
    return {};
  }

  const profiles = {};
  const files = fs.readdirSync(profilesPath);
  files.filter(f => f.endsWith('.md')).forEach(file => {
    const name = file.replace('.md', '');
    profiles[name] = fs.readFileSync(path.join(profilesPath, file), 'utf-8');
  });

  return profiles;
};

const teamProfiles = loadTeamProfiles();

// Initialize database indexes for performance
const initializeIndexes = async () => {
  try {
    await dbRun('CREATE INDEX IF NOT EXISTS idx_tasks_project ON tasks(project_id)');
    await dbRun('CREATE INDEX IF NOT EXISTS idx_tasks_sprint ON tasks(sprint_id)');
    await dbRun('CREATE INDEX IF NOT EXISTS idx_tasks_epic ON tasks(epic_id)');
    await dbRun('CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status)');
    await dbRun('CREATE INDEX IF NOT EXISTS idx_sprints_project ON sprints(project_id)');
    await dbRun('CREATE INDEX IF NOT EXISTS idx_epics_project ON epics(project_id)');
    await dbRun('CREATE INDEX IF NOT EXISTS idx_team_members_project ON team_members(project_id)');
  } catch (error) {
    console.error('[Database] Error creating indexes:', error.message);
  }
};

initializeIndexes();

// MCP Tool implementations
const tools = {
  // Projects
  list_projects: async () => {
    const projects = await dbAll('SELECT * FROM projects ORDER BY created_at DESC');
    return {
      content: [{ type: 'text', text: JSON.stringify(projects, null, 2) }]
    };
  },

  create_project: async (args) => {
    const { name, description = '' } = args;
    const result = await dbRun(
      'INSERT INTO projects (name, description) VALUES (?, ?)',
      [name, description]
    );
    const project = await dbGet('SELECT * FROM projects WHERE id = ?', [result.lastID]);
    return {
      content: [{ type: 'text', text: JSON.stringify(project, null, 2) }]
    };
  },

  // Sprints
  list_sprints: async (args) => {
    const { projectId } = args;
    const sprints = await dbAll(
      'SELECT * FROM sprints WHERE project_id = ? ORDER BY start_date DESC',
      [projectId]
    );
    return {
      content: [{ type: 'text', text: JSON.stringify(sprints, null, 2) }]
    };
  },

  create_sprint: async (args) => {
    const { projectId, name, description = '', start_date, end_date, goal = '' } = args;
    validateDateRange(start_date, end_date);
    const result = await dbRun(
      'INSERT INTO sprints (project_id, name, description, start_date, end_date, goal) VALUES (?, ?, ?, ?, ?, ?)',
      [projectId, name, description, start_date, end_date, goal]
    );
    const sprint = await dbGet('SELECT * FROM sprints WHERE id = ?', [result.lastID]);
    return {
      content: [{ type: 'text', text: JSON.stringify(sprint, null, 2) }]
    };
  },

  get_sprint_summary: async (args) => {
    const { sprintId } = args;
    const sprint = await dbGet('SELECT * FROM sprints WHERE id = ?', [sprintId]);
    if (!sprint) {
      throw new ValidationError('RESOURCE_NOT_FOUND', `Sprint ${sprintId} not found`);
    }

    const tasks = await dbAll(
      'SELECT status, COUNT(*) as count, SUM(story_points) as points FROM tasks WHERE sprint_id = ? GROUP BY status',
      [sprintId]
    );

    const summary = {
      sprint,
      tasks_by_status: tasks,
      total_tasks: tasks.reduce((sum, t) => sum + t.count, 0),
      total_points: tasks.reduce((sum, t) => sum + (t.points || 0), 0)
    };

    return {
      content: [{ type: 'text', text: JSON.stringify(summary, null, 2) }]
    };
  },

  // Epics
  list_epics: async (args) => {
    const { projectId } = args;
    const epics = await dbAll(
      'SELECT * FROM epics WHERE project_id = ? ORDER BY created_at DESC',
      [projectId]
    );
    return {
      content: [{ type: 'text', text: JSON.stringify(epics, null, 2) }]
    };
  },

  create_epic: async (args) => {
    const { projectId, title, description = '', priority = 'medium', status = 'backlog' } = args;
    const result = await dbRun(
      'INSERT INTO epics (project_id, title, description, priority, status) VALUES (?, ?, ?, ?, ?)',
      [projectId, title, description, priority, status]
    );
    const epic = await dbGet('SELECT * FROM epics WHERE id = ?', [result.lastID]);
    return {
      content: [{ type: 'text', text: JSON.stringify(epic, null, 2) }]
    };
  },

  get_epic_breakdown: async (args) => {
    const { epicId } = args;
    const epic = await dbGet('SELECT * FROM epics WHERE id = ?', [epicId]);
    if (!epic) {
      throw new ValidationError('RESOURCE_NOT_FOUND', `Epic ${epicId} not found`);
    }

    const tasks = await dbAll(
      'SELECT id, title, status, priority, story_points, assigned_to FROM tasks WHERE epic_id = ? ORDER BY created_at',
      [epicId]
    );

    const breakdown = {
      epic,
      tasks,
      summary: {
        total_tasks: tasks.length,
        completed: tasks.filter(t => t.status === 'done').length,
        in_progress: tasks.filter(t => t.status === 'doing').length,
        pending: tasks.filter(t => t.status === 'pending').length,
        total_points: tasks.reduce((sum, t) => sum + (t.story_points || 0), 0)
      }
    };

    return {
      content: [{ type: 'text', text: JSON.stringify(breakdown, null, 2) }]
    };
  },

  // Tasks
  list_tasks: async (args) => {
    const { projectId, sprintId = null, epicId = null, status = null } = args;
    let query = 'SELECT * FROM tasks WHERE project_id = ?';
    const params = [projectId];

    if (sprintId) {
      query += ' AND sprint_id = ?';
      params.push(sprintId);
    }
    if (epicId) {
      query += ' AND epic_id = ?';
      params.push(epicId);
    }
    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    query += ' ORDER BY priority DESC, created_at';

    const tasks = await dbAll(query, params);
    return {
      content: [{ type: 'text', text: JSON.stringify(tasks, null, 2) }]
    };
  },

  create_task: async (args) => {
    const { projectId, title, description = '', type = 'task', priority = 'medium', story_points = null, sprintId = null, epicId = null, assigned_to = null } = args;
    const result = await dbRun(
      'INSERT INTO tasks (project_id, sprint_id, epic_id, title, description, type, priority, story_points, assigned_to) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [projectId, sprintId || null, epicId || null, title, description, type, priority, story_points || null, assigned_to || null]
    );
    const task = await dbGet('SELECT * FROM tasks WHERE id = ?', [result.lastID]);
    return {
      content: [{ type: 'text', text: JSON.stringify(task, null, 2) }]
    };
  },

  create_bug: async (args) => {
    const { projectId, title, description = '', priority = 'high', sprintId = null, assigned_to = null } = args;
    const result = await dbRun(
      'INSERT INTO tasks (project_id, sprint_id, title, description, type, priority, assigned_to) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [projectId, sprintId || null, title, description, 'bug', priority, assigned_to || null]
    );
    const bug = await dbGet('SELECT * FROM tasks WHERE id = ?', [result.lastID]);
    return {
      content: [{ type: 'text', text: JSON.stringify(bug, null, 2) }]
    };
  },

  update_task: async (args) => {
    const { taskId, updates } = args;

    // SQL Injection Prevention: Whitelist allowed fields
    const ALLOWED_FIELDS = new Set([
      'title', 'description', 'status', 'priority', 'story_points',
      'assigned_to', 'sprint_id', 'epic_id', 'parent_task_id', 'type'
    ]);

    const updateKeys = Object.keys(updates).filter(k => {
      if (!ALLOWED_FIELDS.has(k)) {
        throw new ValidationError(
          'FORBIDDEN_FIELD',
          `Cannot update field '${k}'. Allowed fields: ${Array.from(ALLOWED_FIELDS).join(', ')}`,
          k
        );
      }
      return updates[k] !== undefined;
    });

    if (updateKeys.length === 0) {
      throw new ValidationError('INVALID_UPDATE', 'No valid updates provided');
    }

    const sets = updateKeys.map(k => `${k} = ?`).join(', ');
    const values = updateKeys.map(k => updates[k]);
    values.push(new Date().toISOString());
    values.push(taskId);

    await dbRun(`UPDATE tasks SET ${sets}, updated_at = ? WHERE id = ?`, values);
    const task = await dbGet('SELECT * FROM tasks WHERE id = ?', [taskId]);
    if (!task) {
      throw new ValidationError('RESOURCE_NOT_FOUND', `Task ${taskId} not found`);
    }
    return {
      content: [{ type: 'text', text: JSON.stringify(task, null, 2) }]
    };
  },

  get_task: async (args) => {
    const { taskId } = args;
    const task = await dbGet('SELECT * FROM tasks WHERE id = ?', [taskId]);
    if (!task) {
      throw new ValidationError('RESOURCE_NOT_FOUND', `Task ${taskId} not found`);
    }
    return {
      content: [{ type: 'text', text: JSON.stringify(task, null, 2) }]
    };
  },

  // Team Management
  list_team: async (args) => {
    const { projectId } = args;
    const team = await dbAll(
      'SELECT * FROM team_members WHERE project_id = ? ORDER BY created_at',
      [projectId]
    );
    return {
      content: [{ type: 'text', text: JSON.stringify(team, null, 2) }]
    };
  },

  add_team_member: async (args) => {
    const { projectId, name, role, personality_type = null } = args;
    const result = await dbRun(
      'INSERT INTO team_members (project_id, name, role, personality_type) VALUES (?, ?, ?, ?)',
      [projectId, name, role, personality_type || null]
    );
    const member = await dbGet('SELECT * FROM team_members WHERE id = ?', [result.lastID]);
    return {
      content: [{ type: 'text', text: JSON.stringify(member, null, 2) }]
    };
  },

  // Analytics & Insights
  get_project_stats: async (args) => {
    const { projectId } = args;
    const stats = {
      tasks: await dbGet(
        'SELECT COUNT(*) as total, SUM(CASE WHEN status = "done" THEN 1 ELSE 0 END) as completed FROM tasks WHERE project_id = ?',
        [projectId]
      ),
      tasks_by_status: await dbAll(
        'SELECT status, COUNT(*) as count FROM tasks WHERE project_id = ? GROUP BY status',
        [projectId]
      ),
      tasks_by_priority: await dbAll(
        'SELECT priority, COUNT(*) as count FROM tasks WHERE project_id = ? GROUP BY priority',
        [projectId]
      ),
      team_workload: await dbAll(
        'SELECT assigned_to, COUNT(*) as total, SUM(CASE WHEN status = "done" THEN 1 ELSE 0 END) as completed FROM tasks WHERE project_id = ? AND assigned_to IS NOT NULL GROUP BY assigned_to',
        [projectId]
      ),
      story_points_summary: await dbGet(
        'SELECT SUM(story_points) as total, SUM(CASE WHEN status = "done" THEN story_points ELSE 0 END) as completed FROM tasks WHERE project_id = ?',
        [projectId]
      )
    };

    return {
      content: [{ type: 'text', text: JSON.stringify(stats, null, 2) }]
    };
  },

  // PM Helper - Get PM Prompt
  get_pm_system_prompt: async () => {
    return {
      content: [{ type: 'text', text: PM_SYSTEM_PROMPT }]
    };
  },

  // Team Profiles
  get_team_profile: async (args) => {
    const { role } = args;
    const profile = teamProfiles[role];
    if (!profile) {
      const availableRoles = Object.keys(teamProfiles).join(', ');
      throw new ValidationError(
        'RESOURCE_NOT_FOUND',
        `Profile '${role}' not found. Available roles: ${availableRoles}`
      );
    }
    return {
      content: [{ type: 'text', text: profile }]
    };
  },

  list_team_profiles: async () => {
    const profiles = Object.keys(teamProfiles);
    return {
      content: [{ type: 'text', text: JSON.stringify({ available_profiles: profiles }, null, 2) }]
    };
  }
};

// MCP Protocol message handler
async function handleMessage(message) {
  try {
    const { jsonrpc, id, method, params } = message;

    if (method === 'initialize') {
      return {
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2024-11-05',
          capabilities: {
            tools: {}
          },
          serverInfo: {
            name: 'project-tracker-mcp',
            version: '1.0.0'
          }
        }
      };
    }

    if (method === 'tools/list') {
      return {
        jsonrpc: '2.0',
        id,
        result: {
          tools: [
            // Projects
            { name: 'list_projects', description: 'List all projects', inputSchema: { type: 'object', properties: {}, required: [] } },
            { name: 'create_project', description: 'Create a new project', inputSchema: { type: 'object', properties: { name: { type: 'string' }, description: { type: 'string' } }, required: ['name'] } },

            // Sprints
            { name: 'list_sprints', description: 'List sprints for a project', inputSchema: { type: 'object', properties: { projectId: { type: 'number' } }, required: ['projectId'] } },
            { name: 'create_sprint', description: 'Create a sprint', inputSchema: { type: 'object', properties: { projectId: { type: 'number' }, name: { type: 'string' }, description: { type: 'string' }, start_date: { type: 'string' }, end_date: { type: 'string' }, goal: { type: 'string' } }, required: ['projectId', 'name', 'start_date', 'end_date'] } },
            { name: 'get_sprint_summary', description: 'Get sprint summary with task breakdown', inputSchema: { type: 'object', properties: { sprintId: { type: 'number' } }, required: ['sprintId'] } },

            // Epics
            { name: 'list_epics', description: 'List epics for a project', inputSchema: { type: 'object', properties: { projectId: { type: 'number' } }, required: ['projectId'] } },
            { name: 'create_epic', description: 'Create an epic', inputSchema: { type: 'object', properties: { projectId: { type: 'number' }, title: { type: 'string' }, description: { type: 'string' }, priority: { type: 'string', enum: ['low', 'medium', 'high', 'critical'] } }, required: ['projectId', 'title'] } },
            { name: 'get_epic_breakdown', description: 'Get epic breakdown with tasks', inputSchema: { type: 'object', properties: { epicId: { type: 'number' } }, required: ['epicId'] } },

            // Tasks
            { name: 'list_tasks', description: 'List tasks with optional filters', inputSchema: { type: 'object', properties: { projectId: { type: 'number' }, sprintId: { type: 'number' }, epicId: { type: 'number' }, status: { type: 'string' } }, required: ['projectId'] } },
            { name: 'create_task', description: 'Create a task', inputSchema: { type: 'object', properties: { projectId: { type: 'number' }, title: { type: 'string' }, description: { type: 'string' }, type: { type: 'string', enum: ['task', 'subtask'] }, priority: { type: 'string', enum: ['low', 'medium', 'high', 'critical'] }, story_points: { type: 'number' }, sprintId: { type: 'number' }, epicId: { type: 'number' }, assigned_to: { type: 'string' } }, required: ['projectId', 'title'] } },
            { name: 'create_bug', description: 'Create a bug report', inputSchema: { type: 'object', properties: { projectId: { type: 'number' }, title: { type: 'string' }, description: { type: 'string' }, priority: { type: 'string', enum: ['low', 'medium', 'high', 'critical'] }, sprintId: { type: 'number' }, assigned_to: { type: 'string' } }, required: ['projectId', 'title'] } },
            { name: 'get_task', description: 'Get a specific task', inputSchema: { type: 'object', properties: { taskId: { type: 'number' } }, required: ['taskId'] } },
            { name: 'update_task', description: 'Update a task', inputSchema: { type: 'object', properties: { taskId: { type: 'number' }, updates: { type: 'object' } }, required: ['taskId', 'updates'] } },

            // Team
            { name: 'list_team', description: 'List team members', inputSchema: { type: 'object', properties: { projectId: { type: 'number' } }, required: ['projectId'] } },
            { name: 'add_team_member', description: 'Add team member', inputSchema: { type: 'object', properties: { projectId: { type: 'number' }, name: { type: 'string' }, role: { type: 'string' }, personality_type: { type: 'string' } }, required: ['projectId', 'name', 'role'] } },

            // Analytics
            { name: 'get_project_stats', description: 'Get project statistics', inputSchema: { type: 'object', properties: { projectId: { type: 'number' } }, required: ['projectId'] } },

            // PM Support
            { name: 'get_pm_system_prompt', description: 'Get the PM system prompt for optimal project management', inputSchema: { type: 'object', properties: {}, required: [] } },
            { name: 'get_team_profile', description: 'Get an AI team member profile by role', inputSchema: { type: 'object', properties: { role: { type: 'string' } }, required: ['role'] } },
            { name: 'list_team_profiles', description: 'List all available AI team member profiles', inputSchema: { type: 'object', properties: {}, required: [] } }
          ]
        }
      };
    }

    if (method === 'tools/call') {
      const { name, arguments: args } = params;
      const tool = tools[name];

      if (!tool) {
        return {
          jsonrpc: '2.0',
          id,
          error: {
            code: -32601,
            message: `Tool not found: ${name}`
          }
        };
      }

      // Validate arguments before calling tool
      try {
        validateArgs(name, args);
        applyDefaults(name, args);
      } catch (validationError) {
        return buildErrorResponse(id, validationError);
      }

      // Call tool with named arguments
      const result = await tool(args);
      return {
        jsonrpc: '2.0',
        id,
        result
      };
    }

    return {
      jsonrpc: '2.0',
      id,
      error: {
        code: -32601,
        message: `Unknown method: ${method}`
      }
    };
  } catch (error) {
    return buildErrorResponse(message.id, error);
  }
}

/**
 * Build error response - sanitizes internal details
 */
function buildErrorResponse(id, error) {
  if (error instanceof ValidationError) {
    return {
      jsonrpc: '2.0',
      id,
      error: {
        code: -32602,
        message: error.message,
        data: {
          errorCode: error.errorCode,
          field: error.field
        }
      }
    };
  }

  // For database/system errors, sanitize the message
  let message = 'Internal server error';
  if (error.message && error.message.includes('UNIQUE constraint failed')) {
    message = 'Resource already exists';
  } else if (error.message && error.message.includes('FOREIGN KEY constraint failed')) {
    message = 'Invalid reference - related resource not found';
  } else if (error.message) {
    // Log full error server-side, return generic message to client
    console.error('[ERROR]', error.message);
    message = 'Database operation failed';
  }

  return {
    jsonrpc: '2.0',
    id,
    error: {
      code: -32603,
      message,
      data: {
        errorCode: 'DATABASE_ERROR'
      }
    }
  };
}

// Setup stdin/stdout for MCP communication
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false
});

rl.on('line', async (line) => {
  try {
    const message = JSON.parse(line);
    const response = await handleMessage(message);
    console.log(JSON.stringify(response));
  } catch (error) {
    console.error('Error processing message:', error);
  }
});

console.error('[ProjectTracker MCP Server] Started');
