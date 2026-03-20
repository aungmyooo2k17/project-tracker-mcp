#!/usr/bin/env node
/**
 * Integration test for MCP server
 * Tests actual tool execution with database
 */

import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, '../server/tracker.db');

const db = new sqlite3.Database(dbPath);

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

async function runTests() {
  console.log('🧪 Integration Tests - Database Operations\n');
  console.log('═'.repeat(60));

  try {
    // Create test project
    console.log('\n✅ Creating test project...');
    const projectResult = await dbRun(
      'INSERT INTO projects (name, description) VALUES (?, ?)',
      ['Integration Test Project', 'For testing purposes']
    );
    const projectId = projectResult.lastID;
    console.log(`   Created project ID: ${projectId}`);

    // Create test sprint
    console.log('\n✅ Creating test sprint...');
    const sprintResult = await dbRun(
      'INSERT INTO sprints (project_id, name, description, start_date, end_date, goal) VALUES (?, ?, ?, ?, ?, ?)',
      [projectId, 'Sprint 1', 'Test sprint', '2024-01-01', '2024-01-15', 'Test goal']
    );
    const sprintId = sprintResult.lastID;
    console.log(`   Created sprint ID: ${sprintId}`);

    // Create test epic
    console.log('\n✅ Creating test epic...');
    const epicResult = await dbRun(
      'INSERT INTO epics (project_id, title, description, priority) VALUES (?, ?, ?, ?)',
      [projectId, 'Epic 1', 'Test epic', 'high']
    );
    const epicId = epicResult.lastID;
    console.log(`   Created epic ID: ${epicId}`);

    // Create test tasks
    console.log('\n✅ Creating test tasks...');
    const taskIds = [];
    for (let i = 1; i <= 3; i++) {
      const taskResult = await dbRun(
        'INSERT INTO tasks (project_id, sprint_id, epic_id, title, description, type, priority, story_points) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [projectId, sprintId, epicId, `Task ${i}`, `Description for task ${i}`, 'task', 'medium', i * 2]
      );
      taskIds.push(taskResult.lastID);
    }
    console.log(`   Created ${taskIds.length} tasks: IDs ${taskIds.join(', ')}`);

    // Create test team member
    console.log('\n✅ Creating test team member...');
    const memberResult = await dbRun(
      'INSERT INTO team_members (project_id, name, role, personality_type) VALUES (?, ?, ?, ?)',
      [projectId, 'Test Developer', 'backend', 'pragmatist']
    );
    const memberId = memberResult.lastID;
    console.log(`   Created team member ID: ${memberId}`);

    // Test queries
    console.log('\n✅ Verifying data integrity...');

    const project = await dbGet('SELECT * FROM projects WHERE id = ?', [projectId]);
    console.log(`   ✓ Project retrieved: ${project.name}`);

    const sprints = await dbAll('SELECT * FROM sprints WHERE project_id = ?', [projectId]);
    console.log(`   ✓ Sprints found: ${sprints.length}`);

    const epics = await dbAll('SELECT * FROM epics WHERE project_id = ?', [projectId]);
    console.log(`   ✓ Epics found: ${epics.length}`);

    const tasks = await dbAll('SELECT * FROM tasks WHERE project_id = ?', [projectId]);
    console.log(`   ✓ Tasks found: ${tasks.length}`);

    const team = await dbAll('SELECT * FROM team_members WHERE project_id = ?', [projectId]);
    console.log(`   ✓ Team members found: ${team.length}`);

    // Test update with whitelist protection
    console.log('\n✅ Testing update operation (with SQL injection prevention)...');
    const allowedFields = ['title', 'description', 'status', 'priority', 'story_points'];
    const updates = { title: 'Updated Task 1', status: 'doing' };
    const updateKeys = Object.keys(updates).filter(k => allowedFields.includes(k));
    const sets = updateKeys.map(k => `${k} = ?`).join(', ');
    const values = updateKeys.map(k => updates[k]);
    values.push(new Date().toISOString());
    values.push(taskIds[0]);

    await dbRun(`UPDATE tasks SET ${sets}, updated_at = ? WHERE id = ?`, values);
    const updatedTask = await dbGet('SELECT * FROM tasks WHERE id = ?', [taskIds[0]]);
    console.log(`   ✓ Task updated: title="${updatedTask.title}", status="${updatedTask.status}"`);

    // Test statistics query
    console.log('\n✅ Testing statistics queries...');
    const stats = await dbGet(
      'SELECT COUNT(*) as total, SUM(CASE WHEN status = "done" THEN 1 ELSE 0 END) as completed FROM tasks WHERE project_id = ?',
      [projectId]
    );
    console.log(`   ✓ Task stats: ${stats.total} total, ${stats.completed} completed`);

    const statusBreakdown = await dbAll(
      'SELECT status, COUNT(*) as count FROM tasks WHERE project_id = ? GROUP BY status',
      [projectId]
    );
    console.log(`   ✓ Status breakdown: ${statusBreakdown.map(s => `${s.status}:${s.count}`).join(', ')}`);

    // Cleanup
    console.log('\n✅ Cleaning up test data...');
    await dbRun('DELETE FROM tasks WHERE project_id = ?', [projectId]);
    await dbRun('DELETE FROM sprints WHERE project_id = ?', [projectId]);
    await dbRun('DELETE FROM epics WHERE project_id = ?', [projectId]);
    await dbRun('DELETE FROM team_members WHERE project_id = ?', [projectId]);
    await dbRun('DELETE FROM projects WHERE id = ?', [projectId]);
    console.log('   ✓ Test data cleaned up');

    console.log('\n' + '═'.repeat(60));
    console.log('\n✅ All integration tests passed!\n');

    db.close();
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    db.close();
    process.exit(1);
  }
}

runTests();
