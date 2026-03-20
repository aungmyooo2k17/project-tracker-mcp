#!/usr/bin/env node
/**
 * Test script for MCP server - verifies all tools work correctly
 */

import { validateArgs, applyDefaults, validateDateRange, ValidationError } from './validation.js';
import { renderMarkdown, truncateText } from './markdown.js';
import {
  formatTaskOutput,
  formatTasksTable,
  formatEpicsTable,
  formatStatsOutput
} from './output.js';

console.log('🧪 Testing MCP Server Enhancements\n');
console.log('═'.repeat(60));

// Test 1: Validation Module
console.log('\n✅ Phase 2: Validation Module');
console.log('─'.repeat(60));

const tests = [
  {
    name: 'Missing required field',
    fn: () => {
      try {
        validateArgs('create_sprint', { projectId: 1, name: 'Test' });
        return false;
      } catch (e) {
        return e.errorCode === 'MISSING_REQUIRED_FIELD';
      }
    }
  },
  {
    name: 'Invalid type',
    fn: () => {
      try {
        validateArgs('create_sprint', {
          projectId: 'not-a-number',
          name: 'Test',
          start_date: '2024-01-01',
          end_date: '2024-01-02'
        });
        return false;
      } catch (e) {
        return e.errorCode === 'INVALID_TYPE';
      }
    }
  },
  {
    name: 'Invalid enum value',
    fn: () => {
      try {
        validateArgs('create_epic', {
          projectId: 1,
          title: 'Epic',
          priority: 'invalid-priority'
        });
        return false;
      } catch (e) {
        return e.errorCode === 'INVALID_ENUM_VALUE';
      }
    }
  },
  {
    name: 'Valid arguments pass',
    fn: () => {
      try {
        validateArgs('create_sprint', {
          projectId: 1,
          name: 'Sprint 1',
          start_date: '2024-01-01',
          end_date: '2024-01-15'
        });
        return true;
      } catch (e) {
        return false;
      }
    }
  },
  {
    name: 'Apply defaults',
    fn: () => {
      const args = { projectId: 1, title: 'Epic' };
      applyDefaults('create_epic', args);
      return args.priority === 'medium' && args.description === '';
    }
  }
];

let passed = 0;
for (const test of tests) {
  const result = test.fn();
  const status = result ? '✓' : '✗';
  console.log(`  ${status} ${test.name}`);
  if (result) passed++;
}
console.log(`\n  Result: ${passed}/${tests.length} validation tests passed`);

// Test 2: Markdown Module
console.log('\n✅ Phase 5: Markdown Module');
console.log('─'.repeat(60));

const mdTests = [
  {
    name: 'Basic markdown conversion',
    fn: () => {
      const result = renderMarkdown('**bold** and *italic*');
      return result.html.includes('<strong>') && result.html.includes('<em>');
    }
  },
  {
    name: 'HTML escaping (XSS protection)',
    fn: () => {
      const result = renderMarkdown('<script>alert("xss")</script>');
      return !result.html.includes('<script>') && result.html.includes('&lt;script&gt;');
    }
  },
  {
    name: 'Plain text extraction',
    fn: () => {
      const result = renderMarkdown('**bold** text');
      return result.plain === 'bold text';
    }
  },
  {
    name: 'Text truncation',
    fn: () => {
      const truncated = truncateText('This is a very long text that should be truncated', 20);
      return truncated.length <= 24 && truncated.includes('...');
    }
  }
];

let mdPassed = 0;
for (const test of mdTests) {
  const result = test.fn();
  const status = result ? '✓' : '✗';
  console.log(`  ${status} ${test.name}`);
  if (result) mdPassed++;
}
console.log(`\n  Result: ${mdPassed}/${mdTests.length} markdown tests passed`);

// Test 3: Output Formatting
console.log('\n✅ Phase 5: Output Formatting');
console.log('─'.repeat(60));

const outputTests = [
  {
    name: 'Format task output',
    fn: () => {
      const task = {
        id: 1,
        title: 'Test Task',
        description: '**Important** task description',
        status: 'pending'
      };
      const formatted = formatTaskOutput(task);
      return formatted.description_plain && formatted.description_raw;
    }
  },
  {
    name: 'Format tasks table',
    fn: () => {
      const tasks = [
        { id: 1, title: 'Task 1', status: 'pending', priority: 'high', story_points: 5 },
        { id: 2, title: 'Task 2', status: 'done', priority: 'low', story_points: 3 }
      ];
      const table = formatTasksTable(tasks);
      return table.includes('| ID |') && table.includes('| 1 |') && table.includes('| 2 |');
    }
  },
  {
    name: 'Format stats',
    fn: () => {
      const stats = {
        tasks: { total: 10, completed: 5 },
        tasks_by_status: [
          { status: 'pending', count: 3 },
          { status: 'done', count: 5 }
        ],
        story_points_summary: { total: 21, completed: 13 }
      };
      const formatted = formatStatsOutput(stats);
      return formatted.includes('50%') && formatted.includes('13/21');
    }
  }
];

let outPassed = 0;
for (const test of outputTests) {
  const result = test.fn();
  const status = result ? '✓' : '✗';
  console.log(`  ${status} ${test.name}`);
  if (result) outPassed++;
}
console.log(`\n  Result: ${outPassed}/${outputTests.length} output formatting tests passed`);

// Test 4: SQL Injection Prevention
console.log('\n✅ Phase 4: SQL Injection Prevention');
console.log('─'.repeat(60));

const injectionTests = [
  {
    name: 'Whitelist prevents forbidden fields',
    fn: () => {
      try {
        validateArgs('update_task', {
          taskId: 1,
          updates: { 'id = 1 --': 'malicious' }
        });
        return false; // Should have thrown
      } catch (e) {
        return e.errorCode === 'FORBIDDEN_FIELD';
      }
    }
  },
  {
    name: 'Whitelist allows valid fields',
    fn: () => {
      try {
        validateArgs('update_task', {
          taskId: 1,
          updates: { title: 'New Title', status: 'done' }
        });
        return true;
      } catch (e) {
        return false;
      }
    }
  }
];

let injectionPassed = 0;
for (const test of injectionTests) {
  const result = test.fn();
  const status = result ? '✓' : '✗';
  console.log(`  ${status} ${test.name}`);
  if (result) injectionPassed++;
}
console.log(`\n  Result: ${injectionPassed}/${injectionTests.length} SQL injection tests passed`);

// Summary
console.log('\n' + '═'.repeat(60));
const totalTests = tests.length + mdTests.length + outputTests.length + injectionTests.length;
const totalPassed = passed + mdPassed + outPassed + injectionPassed;
const percent = Math.round((totalPassed / totalTests) * 100);

console.log(`\n📊 Overall Results: ${totalPassed}/${totalTests} tests passed (${percent}%)\n`);

if (totalPassed === totalTests) {
  console.log('✅ All tests passed! MCP server is ready for production.');
  process.exit(0);
} else {
  console.log('⚠️  Some tests failed. Please review the output above.');
  process.exit(1);
}
