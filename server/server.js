import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new sqlite3.Database(path.join(__dirname, 'tracker.db'));

const app = express();
app.use(cors());
app.use(express.json());

// Initialize database
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS sprints (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      description TEXT,
      start_date DATETIME,
      end_date DATETIME,
      status TEXT DEFAULT 'planning',
      goal TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(project_id) REFERENCES projects(id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS epics (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      status TEXT DEFAULT 'backlog',
      priority TEXT DEFAULT 'medium',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(project_id) REFERENCES projects(id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL,
      sprint_id INTEGER,
      epic_id INTEGER,
      parent_task_id INTEGER,
      title TEXT NOT NULL,
      description TEXT,
      type TEXT DEFAULT 'task',
      status TEXT DEFAULT 'pending',
      priority TEXT DEFAULT 'medium',
      story_points INTEGER,
      assigned_to TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(project_id) REFERENCES projects(id),
      FOREIGN KEY(sprint_id) REFERENCES sprints(id),
      FOREIGN KEY(epic_id) REFERENCES epics(id),
      FOREIGN KEY(parent_task_id) REFERENCES tasks(id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS team_members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      personality_type TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(project_id) REFERENCES projects(id)
    )
  `);
});

// Projects
app.get('/api/projects', (req, res) => {
  db.all('SELECT * FROM projects ORDER BY created_at DESC', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/projects', (req, res) => {
  const { name } = req.body;
  db.run('INSERT INTO projects (name) VALUES (?)', [name], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, name, created_at: new Date().toISOString() });
  });
});

app.delete('/api/projects/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM tasks WHERE project_id = ?', [id]);
  db.run('DELETE FROM projects WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

// Sprints
app.get('/api/projects/:projectId/sprints', (req, res) => {
  const { projectId } = req.params;
  db.all('SELECT * FROM sprints WHERE project_id = ? ORDER BY start_date DESC', [projectId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/projects/:projectId/sprints', (req, res) => {
  const { projectId } = req.params;
  const { name, description, start_date, end_date, goal } = req.body;

  db.run(
    'INSERT INTO sprints (project_id, name, description, start_date, end_date, goal) VALUES (?, ?, ?, ?, ?, ?)',
    [projectId, name, description, start_date, end_date, goal],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        id: this.lastID,
        project_id: projectId,
        name,
        description,
        start_date,
        end_date,
        goal,
        status: 'planning',
        created_at: new Date().toISOString()
      });
    }
  );
});

app.patch('/api/sprints/:id', (req, res) => {
  const { id } = req.params;
  const { name, description, start_date, end_date, goal, status } = req.body;

  const updates = [];
  const values = [];

  if (name !== undefined) {
    updates.push('name = ?');
    values.push(name);
  }
  if (description !== undefined) {
    updates.push('description = ?');
    values.push(description);
  }
  if (start_date !== undefined) {
    updates.push('start_date = ?');
    values.push(start_date);
  }
  if (end_date !== undefined) {
    updates.push('end_date = ?');
    values.push(end_date);
  }
  if (goal !== undefined) {
    updates.push('goal = ?');
    values.push(goal);
  }
  if (status !== undefined) {
    updates.push('status = ?');
    values.push(status);
  }

  values.push(id);

  db.run(`UPDATE sprints SET ${updates.join(', ')} WHERE id = ?`, values, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    db.get('SELECT * FROM sprints WHERE id = ?', [id], (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(row);
    });
  });
});

// Epics
app.get('/api/projects/:projectId/epics', (req, res) => {
  const { projectId } = req.params;
  db.all('SELECT * FROM epics WHERE project_id = ? ORDER BY created_at DESC', [projectId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/projects/:projectId/epics', (req, res) => {
  const { projectId } = req.params;
  const { title, description, priority = 'medium' } = req.body;

  db.run(
    'INSERT INTO epics (project_id, title, description, priority) VALUES (?, ?, ?, ?)',
    [projectId, title, description, priority],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        id: this.lastID,
        project_id: projectId,
        title,
        description,
        priority,
        status: 'backlog',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
    }
  );
});

app.patch('/api/epics/:id', (req, res) => {
  const { id } = req.params;
  const { title, description, status, priority } = req.body;

  const updates = [];
  const values = [];

  if (title !== undefined) {
    updates.push('title = ?');
    values.push(title);
  }
  if (description !== undefined) {
    updates.push('description = ?');
    values.push(description);
  }
  if (status !== undefined) {
    updates.push('status = ?');
    values.push(status);
  }
  if (priority !== undefined) {
    updates.push('priority = ?');
    values.push(priority);
  }

  updates.push('updated_at = ?');
  values.push(new Date().toISOString());
  values.push(id);

  db.run(`UPDATE epics SET ${updates.join(', ')} WHERE id = ?`, values, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    db.get('SELECT * FROM epics WHERE id = ?', [id], (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(row);
    });
  });
});

// Tasks
app.get('/api/projects/:projectId/tasks', (req, res) => {
  const { projectId } = req.params;
  const { sprintId, epicId, status } = req.query;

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

  query += ' ORDER BY created_at DESC';

  db.all(query, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/projects/:projectId/tasks', (req, res) => {
  const { projectId } = req.params;
  const { sprintId, epicId, title, description, type = 'task', status = 'pending', priority = 'medium', story_points, assigned_to } = req.body;

  db.run(
    'INSERT INTO tasks (project_id, sprint_id, epic_id, title, description, type, status, priority, story_points, assigned_to) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [projectId, sprintId || null, epicId || null, title, description, type, status, priority, story_points || null, assigned_to || null],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        id: this.lastID,
        project_id: projectId,
        sprint_id: sprintId || null,
        epic_id: epicId || null,
        title,
        description,
        type,
        status,
        priority,
        story_points: story_points || null,
        assigned_to: assigned_to || null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });
    }
  );
});

app.patch('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const { title, description, status, priority, story_points, assigned_to, type } = req.body;

  const updates = [];
  const values = [];

  if (title !== undefined) {
    updates.push('title = ?');
    values.push(title);
  }
  if (description !== undefined) {
    updates.push('description = ?');
    values.push(description);
  }
  if (status !== undefined) {
    updates.push('status = ?');
    values.push(status);
  }
  if (priority !== undefined) {
    updates.push('priority = ?');
    values.push(priority);
  }
  if (story_points !== undefined) {
    updates.push('story_points = ?');
    values.push(story_points);
  }
  if (assigned_to !== undefined) {
    updates.push('assigned_to = ?');
    values.push(assigned_to);
  }
  if (type !== undefined) {
    updates.push('type = ?');
    values.push(type);
  }

  updates.push('updated_at = ?');
  values.push(new Date().toISOString());
  values.push(id);

  db.run(`UPDATE tasks SET ${updates.join(', ')} WHERE id = ?`, values, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    db.get('SELECT * FROM tasks WHERE id = ?', [id], (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(row);
    });
  });
});

app.delete('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM tasks WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

// Team Members
app.get('/api/projects/:projectId/team', (req, res) => {
  const { projectId } = req.params;
  db.all('SELECT * FROM team_members WHERE project_id = ? ORDER BY created_at', [projectId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/projects/:projectId/team', (req, res) => {
  const { projectId } = req.params;
  const { name, role, personality_type } = req.body;

  db.run(
    'INSERT INTO team_members (project_id, name, role, personality_type) VALUES (?, ?, ?, ?)',
    [projectId, name, role, personality_type],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        id: this.lastID,
        project_id: projectId,
        name,
        role,
        personality_type,
        created_at: new Date().toISOString()
      });
    }
  );
});

// Project Statistics
app.get('/api/projects/:projectId/stats', (req, res) => {
  const { projectId } = req.params;

  const queries = {
    tasks: 'SELECT COUNT(*) as total, SUM(CASE WHEN status = "done" THEN 1 ELSE 0 END) as completed FROM tasks WHERE project_id = ?',
    tasks_by_status: 'SELECT status, COUNT(*) as count FROM tasks WHERE project_id = ? GROUP BY status',
    tasks_by_priority: 'SELECT priority, COUNT(*) as count FROM tasks WHERE project_id = ? GROUP BY priority',
    story_points: 'SELECT SUM(story_points) as total, SUM(CASE WHEN status = "done" THEN story_points ELSE 0 END) as completed FROM tasks WHERE project_id = ?',
    team_workload: 'SELECT assigned_to, COUNT(*) as total, SUM(CASE WHEN status = "done" THEN 1 ELSE 0 END) as completed FROM tasks WHERE project_id = ? AND assigned_to IS NOT NULL GROUP BY assigned_to'
  };

  const stats = {};
  let completed = 0;

  db.get(queries.tasks, [projectId], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    stats.tasks = row;

    db.all(queries.tasks_by_status, [projectId], (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      stats.tasks_by_status = rows;

      db.all(queries.tasks_by_priority, [projectId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        stats.tasks_by_priority = rows;

        db.get(queries.story_points, [projectId], (err, row) => {
          if (err) return res.status(500).json({ error: err.message });
          stats.story_points_summary = row;

          db.all(queries.team_workload, [projectId], (err, rows) => {
            if (err) return res.status(500).json({ error: err.message });
            stats.team_workload = rows;
            res.json(stats);
          });
        });
      });
    });
  });
});

// Sprints
app.get('/api/projects/:projectId/sprints', (req, res) => {
  const { projectId } = req.params;
  db.all('SELECT * FROM sprints WHERE project_id = ? ORDER BY start_date DESC', [projectId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/projects/:projectId/sprints', (req, res) => {
  const { projectId } = req.params;
  const { name, description, start_date, end_date, goal, status } = req.body;

  db.run(
    'INSERT INTO sprints (project_id, name, description, start_date, end_date, goal, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [projectId, name, description || '', start_date, end_date, goal || '', status || 'planning'],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      db.get('SELECT * FROM sprints WHERE id = ?', [this.lastID], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(row);
      });
    }
  );
});

app.get('/api/sprints/:sprintId', (req, res) => {
  const { sprintId } = req.params;

  db.get('SELECT * FROM sprints WHERE id = ?', [sprintId], (err, sprint) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!sprint) return res.status(404).json({ error: 'Sprint not found' });

    db.all(
      'SELECT status, COUNT(*) as count, SUM(story_points) as points FROM tasks WHERE sprint_id = ? GROUP BY status',
      [sprintId],
      (err, tasks_by_status) => {
        if (err) return res.status(500).json({ error: err.message });

        const total_tasks = tasks_by_status.reduce((sum, t) => sum + t.count, 0);
        const total_points = tasks_by_status.reduce((sum, t) => sum + (t.points || 0), 0);

        res.json({
          sprint,
          tasks_by_status,
          total_tasks,
          total_points
        });
      }
    );
  });
});

// Epics
app.get('/api/projects/:projectId/epics', (req, res) => {
  const { projectId } = req.params;
  db.all('SELECT * FROM epics WHERE project_id = ? ORDER BY created_at DESC', [projectId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/projects/:projectId/epics', (req, res) => {
  const { projectId } = req.params;
  const { title, description, priority, status } = req.body;

  db.run(
    'INSERT INTO epics (project_id, title, description, priority, status) VALUES (?, ?, ?, ?, ?)',
    [projectId, title, description || '', priority || 'medium', status || 'backlog'],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      db.get('SELECT * FROM epics WHERE id = ?', [this.lastID], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(row);
      });
    }
  );
});

app.get('/api/epics/:epicId', (req, res) => {
  const { epicId } = req.params;

  db.get('SELECT * FROM epics WHERE id = ?', [epicId], (err, epic) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!epic) return res.status(404).json({ error: 'Epic not found' });

    db.all('SELECT * FROM tasks WHERE epic_id = ? ORDER BY created_at', [epicId], (err, tasks) => {
      if (err) return res.status(500).json({ error: err.message });

      const summary = {
        total_tasks: tasks.length,
        completed: tasks.filter(t => t.status === 'done').length,
        in_progress: tasks.filter(t => t.status === 'doing').length,
        pending: tasks.filter(t => t.status === 'pending').length,
        total_points: tasks.reduce((sum, t) => sum + (t.story_points || 0), 0)
      };

      res.json({
        epic,
        tasks,
        summary
      });
    });
  });
});

const PORT = process.env.PORT || 5010;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
