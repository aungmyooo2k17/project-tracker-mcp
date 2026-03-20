/**
 * Validation module for MCP server
 * Handles input validation, type checking, and enum validation
 */

export class ValidationError extends Error {
  constructor(code, message, field = null) {
    super(message);
    this.name = 'ValidationError';
    this.errorCode = code;
    this.field = field;
  }
}

// Schema for each tool - defines required fields, types, and enums
export const toolSchemas = {
  create_project: {
    required: ['name'],
    types: { name: 'string', description: 'string' },
    defaults: { description: '' }
  },
  list_sprints: {
    required: ['projectId'],
    types: { projectId: 'number' }
  },
  create_sprint: {
    required: ['projectId', 'name', 'start_date', 'end_date'],
    types: {
      projectId: 'number',
      name: 'string',
      description: 'string',
      start_date: 'string',
      end_date: 'string',
      goal: 'string'
    },
    defaults: { description: '', goal: '' }
  },
  get_sprint_summary: {
    required: ['sprintId'],
    types: { sprintId: 'number' }
  },
  list_epics: {
    required: ['projectId'],
    types: { projectId: 'number' }
  },
  create_epic: {
    required: ['projectId', 'title'],
    types: {
      projectId: 'number',
      title: 'string',
      description: 'string',
      priority: 'string'
    },
    enums: { priority: ['low', 'medium', 'high', 'critical'] },
    defaults: { description: '', priority: 'medium' }
  },
  get_epic_breakdown: {
    required: ['epicId'],
    types: { epicId: 'number' }
  },
  list_tasks: {
    required: ['projectId'],
    types: {
      projectId: 'number',
      sprintId: 'number',
      epicId: 'number',
      status: 'string'
    },
    enums: { status: ['pending', 'doing', 'done', 'blocked'] }
  },
  create_task: {
    required: ['projectId', 'title'],
    types: {
      projectId: 'number',
      title: 'string',
      description: 'string',
      type: 'string',
      priority: 'string',
      story_points: 'number',
      sprintId: 'number',
      epicId: 'number',
      assigned_to: 'string'
    },
    enums: {
      type: ['task', 'subtask', 'bug'],
      priority: ['low', 'medium', 'high', 'critical']
    },
    defaults: {
      description: '',
      type: 'task',
      priority: 'medium',
      story_points: null,
      sprintId: null,
      epicId: null,
      assigned_to: null
    }
  },
  create_bug: {
    required: ['projectId', 'title'],
    types: {
      projectId: 'number',
      title: 'string',
      description: 'string',
      priority: 'string',
      sprintId: 'number',
      assigned_to: 'string'
    },
    enums: { priority: ['low', 'medium', 'high', 'critical'] },
    defaults: { description: '', priority: 'high', sprintId: null, assigned_to: null }
  },
  get_task: {
    required: ['taskId'],
    types: { taskId: 'number' }
  },
  update_task: {
    required: ['taskId', 'updates'],
    types: { taskId: 'number', updates: 'object' },
    allowedUpdateFields: ['title', 'description', 'status', 'priority', 'story_points', 'assigned_to', 'sprint_id', 'epic_id', 'parent_task_id', 'type'],
    updateEnums: {
      status: ['pending', 'doing', 'done', 'blocked'],
      priority: ['low', 'medium', 'high', 'critical'],
      type: ['task', 'subtask', 'bug']
    }
  },
  list_team: {
    required: ['projectId'],
    types: { projectId: 'number' }
  },
  add_team_member: {
    required: ['projectId', 'name', 'role'],
    types: {
      projectId: 'number',
      name: 'string',
      role: 'string',
      personality_type: 'string'
    },
    defaults: { personality_type: null }
  },
  get_project_stats: {
    required: ['projectId'],
    types: { projectId: 'number' }
  },
  get_team_profile: {
    required: ['role'],
    types: { role: 'string' }
  }
};

/**
 * Validate arguments against a tool schema
 */
export function validateArgs(toolName, args) {
  const schema = toolSchemas[toolName];
  if (!schema) {
    throw new ValidationError('UNKNOWN_TOOL', `No schema defined for tool: ${toolName}`);
  }

  // Check required fields
  for (const required of schema.required) {
    if (!(required in args)) {
      throw new ValidationError(
        'MISSING_REQUIRED_FIELD',
        `Missing required field: ${required}`,
        required
      );
    }
  }

  // Check types
  if (schema.types) {
    for (const [field, expectedType] of Object.entries(schema.types)) {
      if (field in args && args[field] !== null && args[field] !== undefined) {
        const actualType = typeof args[field];
        if (actualType !== expectedType) {
          throw new ValidationError(
            'INVALID_TYPE',
            `Field '${field}' must be ${expectedType}, got ${actualType}`,
            field
          );
        }
      }
    }
  }

  // Check enums for main arguments
  if (schema.enums) {
    for (const [field, allowedValues] of Object.entries(schema.enums)) {
      if (field in args && args[field] !== null && args[field] !== undefined) {
        if (!allowedValues.includes(args[field])) {
          throw new ValidationError(
            'INVALID_ENUM_VALUE',
            `Field '${field}' must be one of: ${allowedValues.join(', ')}, got '${args[field]}'`,
            field
          );
        }
      }
    }
  }

  // Special validation for update_task
  if (toolName === 'update_task' && args.updates) {
    validateTaskUpdates(args.updates, schema);
  }

  // Check positive integers for ID fields
  for (const [field, value] of Object.entries(args)) {
    if (field.includes('Id') && value !== null && value !== undefined) {
      if (!Number.isInteger(value) || value <= 0) {
        throw new ValidationError(
          'INVALID_ID',
          `Field '${field}' must be a positive integer, got ${value}`,
          field
        );
      }
    }
  }

  return true;
}

/**
 * Validate updates object for update_task
 */
function validateTaskUpdates(updates, schema) {
  if (!schema.allowedUpdateFields) {
    throw new ValidationError(
      'INVALID_UPDATE',
      'No allowed update fields defined for this tool'
    );
  }

  // Check that all update keys are allowed
  for (const field of Object.keys(updates)) {
    if (!schema.allowedUpdateFields.includes(field)) {
      throw new ValidationError(
        'FORBIDDEN_FIELD',
        `Cannot update field '${field}'. Allowed fields: ${schema.allowedUpdateFields.join(', ')}`,
        field
      );
    }
  }

  // Check enums for update values
  if (schema.updateEnums) {
    for (const [field, allowedValues] of Object.entries(schema.updateEnums)) {
      if (field in updates && updates[field] !== null && updates[field] !== undefined) {
        if (!allowedValues.includes(updates[field])) {
          throw new ValidationError(
            'INVALID_ENUM_VALUE',
            `Update field '${field}' must be one of: ${allowedValues.join(', ')}, got '${updates[field]}'`,
            field
          );
        }
      }
    }
  }
}

/**
 * Validate date range (start < end)
 */
export function validateDateRange(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (isNaN(start.getTime())) {
    throw new ValidationError(
      'INVALID_DATE',
      `Invalid start_date format: ${startDate}`
    );
  }

  if (isNaN(end.getTime())) {
    throw new ValidationError(
      'INVALID_DATE',
      `Invalid end_date format: ${endDate}`
    );
  }

  if (start >= end) {
    throw new ValidationError(
      'INVALID_DATE_RANGE',
      `start_date must be before end_date, got start: ${startDate}, end: ${endDate}`
    );
  }

  return true;
}

/**
 * Apply default values to arguments
 */
export function applyDefaults(toolName, args) {
  const schema = toolSchemas[toolName];
  if (!schema || !schema.defaults) {
    return args;
  }

  for (const [field, defaultValue] of Object.entries(schema.defaults)) {
    if (!(field in args)) {
      args[field] = defaultValue;
    }
  }

  return args;
}
