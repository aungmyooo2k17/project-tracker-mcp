/**
 * Output formatting utilities
 * Converts database records to nicely formatted markdown
 */

import { renderMarkdown, truncateText } from './markdown.js';

/**
 * Format a single task for display
 */
export function formatTaskOutput(task) {
  if (!task) return null;

  const { raw, plain } = renderMarkdown(task.description || '');

  return {
    ...task,
    description_plain: plain,
    description_raw: raw
  };
}

/**
 * Format a single epic for display
 */
export function formatEpicOutput(epic) {
  if (!epic) return null;

  const { raw, plain } = renderMarkdown(epic.description || '');

  return {
    ...epic,
    description_plain: plain,
    description_raw: raw
  };
}

/**
 * Format a single sprint for display
 */
export function formatSprintOutput(sprint) {
  if (!sprint) return null;

  const { raw, plain } = renderMarkdown(sprint.description || '');

  return {
    ...sprint,
    description_plain: plain,
    description_raw: raw,
    goal_plain: sprint.goal ? sprint.goal : ''
  };
}

/**
 * Format multiple items as a markdown table
 */
export function formatAsTable(items, columns) {
  if (!items || items.length === 0) {
    return '(No items)';
  }

  // Header
  const header = columns.map(col => col.header).join(' | ');
  const separator = columns.map(() => '---').join(' | ');

  // Rows
  const rows = items.map(item => {
    return columns.map(col => {
      const value = col.accessor(item);
      return String(value || '-').replace(/\n/g, ' ').replace(/\|/g, '\\|');
    }).join(' | ');
  });

  return `| ${header} |\n| ${separator} |\n${rows.map(r => `| ${r} |`).join('\n')}`;
}

/**
 * Format list of tasks as markdown table
 */
export function formatTasksTable(tasks) {
  if (!tasks || tasks.length === 0) {
    return '(No tasks)';
  }

  const columns = [
    { header: 'ID', accessor: t => t.id },
    { header: 'Title', accessor: t => truncateText(t.title, 40) },
    { header: 'Status', accessor: t => t.status || '-' },
    { header: 'Priority', accessor: t => t.priority || '-' },
    { header: 'Points', accessor: t => t.story_points || '-' },
    { header: 'Assigned', accessor: t => t.assigned_to || '-' }
  ];

  return formatAsTable(tasks, columns);
}

/**
 * Format list of epics as markdown table
 */
export function formatEpicsTable(epics) {
  if (!epics || epics.length === 0) {
    return '(No epics)';
  }

  const columns = [
    { header: 'ID', accessor: e => e.id },
    { header: 'Title', accessor: e => truncateText(e.title, 40) },
    { header: 'Priority', accessor: e => e.priority || '-' },
    { header: 'Status', accessor: e => e.status || '-' }
  ];

  return formatAsTable(epics, columns);
}

/**
 * Format list of sprints as markdown table
 */
export function formatSprintsTable(sprints) {
  if (!sprints || sprints.length === 0) {
    return '(No sprints)';
  }

  const columns = [
    { header: 'ID', accessor: s => s.id },
    { header: 'Name', accessor: s => truncateText(s.name, 40) },
    { header: 'Status', accessor: s => s.status || '-' },
    { header: 'Start', accessor: s => s.start_date || '-' },
    { header: 'End', accessor: s => s.end_date || '-' }
  ];

  return formatAsTable(sprints, columns);
}

/**
 * Format list of team members as markdown table
 */
export function formatTeamTable(members) {
  if (!members || members.length === 0) {
    return '(No team members)';
  }

  const columns = [
    { header: 'ID', accessor: m => m.id },
    { header: 'Name', accessor: m => m.name || '-' },
    { header: 'Role', accessor: m => m.role || '-' },
    { header: 'Type', accessor: m => m.personality_type || '-' }
  ];

  return formatAsTable(members, columns);
}

/**
 * Format project statistics
 */
export function formatStatsOutput(stats) {
  if (!stats) return '(No statistics available)';

  let md = '## Project Statistics\n\n';

  // Task summary
  if (stats.tasks) {
    const total = stats.tasks.total || 0;
    const completed = stats.tasks.completed || 0;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    md += `**Tasks:** ${completed}/${total} completed (${percent}%)\n\n`;
  }

  // Status breakdown
  if (stats.tasks_by_status && stats.tasks_by_status.length > 0) {
    md += '### By Status\n';
    const statusTable = formatAsTable(stats.tasks_by_status, [
      { header: 'Status', accessor: s => s.status || '-' },
      { header: 'Count', accessor: s => s.count || 0 }
    ]);
    md += statusTable + '\n\n';
  }

  // Priority breakdown
  if (stats.tasks_by_priority && stats.tasks_by_priority.length > 0) {
    md += '### By Priority\n';
    const priorityTable = formatAsTable(stats.tasks_by_priority, [
      { header: 'Priority', accessor: p => p.priority || '-' },
      { header: 'Count', accessor: p => p.count || 0 }
    ]);
    md += priorityTable + '\n\n';
  }

  // Story points
  if (stats.story_points_summary) {
    const total = stats.story_points_summary.total || 0;
    const completed = stats.story_points_summary.completed || 0;
    md += `**Story Points:** ${completed}/${total} completed\n\n`;
  }

  // Team workload
  if (stats.team_workload && stats.team_workload.length > 0) {
    md += '### Team Workload\n';
    const workloadTable = formatAsTable(stats.team_workload, [
      { header: 'Member', accessor: w => w.assigned_to || '-' },
      { header: 'Total', accessor: w => w.total || 0 },
      { header: 'Completed', accessor: w => w.completed || 0 }
    ]);
    md += workloadTable + '\n';
  }

  return md;
}

/**
 * Build a formatted markdown output for MCP response
 */
export function buildMarkdownResponse(title, content) {
  return {
    content: [{
      type: 'text',
      text: `# ${title}\n\n${content}`
    }]
  };
}

/**
 * Preserve JSON output while adding markdown formatting
 * Returns JSON but with markdown-formatted content
 */
export function wrapJsonOutput(data) {
  return {
    content: [{
      type: 'text',
      text: JSON.stringify(data, null, 2)
    }]
  };
}
