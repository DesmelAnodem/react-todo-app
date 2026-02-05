/**
 * Task Reducer
 * Author: Anodem Desmel <desmelanodem426@gmail.com>
 * 
 * This reducer manages the state of tasks in the application.
 * It handles CRUD operations through dispatch actions.
 * 
 * Task Model:
 * - id: unique identifier
 * - text: task description
 * - completed: boolean status
 * - createdAt: ISO timestamp when task was created
 * - dueAt: optional ISO timestamp for deadline
 * - priority: low, medium, high (for future use)
 * 
 * Action Types:
 * - ADD_TASK: Creates a new task
 * - UPDATE_TASK: Modifies an existing task
 * - DELETE_TASK: Removes a task
 * - TOGGLE_TASK: Toggles task completion status
 * - SET_TASKS: Replaces all tasks (for localStorage sync)
 */

// Action type constants
export const ACTIONS = {
  ADD_TASK: 'add_task',
  UPDATE_TASK: 'update_task',
  DELETE_TASK: 'delete_task',
  TOGGLE_TASK: 'toggle_task',
  SET_TASKS: 'set_tasks',
};

// Initial state with sample tasks for demonstration
export const initialTasks = [
  {
    id: Date.now() - 3000,
    text: 'Welcome to your To-Do List! 👋',
    completed: false,
    createdAt: new Date().toISOString(),
    dueAt: null,
    priority: 'medium',
  },
  {
    id: Date.now() - 2000,
    text: 'Click the checkbox to mark tasks as complete',
    completed: false,
    createdAt: new Date().toISOString(),
    dueAt: new Date(Date.now() + 86400000 * 2).toISOString(), // 2 days from now
    priority: 'low',
  },
  {
    id: Date.now() - 1000,
    text: 'Try editing or deleting tasks using the action buttons',
    completed: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(), // Yesterday
    dueAt: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
    priority: 'high',
  },
];

/**
 * Task Reducer Function
 * 
 * @param {Array} tasks - Current state of tasks
 * @param {Object} action - Action object with type and payload
 * @returns {Array} New state of tasks
 */
export function taskReducer(tasks, action) {
  switch (action.type) {
    case ACTIONS.ADD_TASK:
      // Add new task to the beginning of the array
      return [
        {
          id: Date.now(),
          text: action.payload.text,
          completed: false,
          createdAt: new Date().toISOString(),
          dueAt: action.payload.dueAt || null,
          priority: action.payload.priority || 'medium',
        },
        ...tasks,
      ];

    case ACTIONS.UPDATE_TASK:
      // Update specific task properties
      return tasks.map((task) =>
        task.id === action.payload.id
          ? { ...task, ...action.payload.updates }
          : task
      );

    case ACTIONS.DELETE_TASK:
      // Remove task by id
      return tasks.filter((task) => task.id !== action.payload.id);

    case ACTIONS.TOGGLE_TASK:
      // Toggle completed status
      return tasks.map((task) =>
        task.id === action.payload.id
          ? { ...task, completed: !task.completed }
          : task
      );

    case ACTIONS.SET_TASKS:
      // Replace all tasks (used for localStorage sync)
      return action.payload.tasks;

    default:
      // Return current state if action type is unrecognized
      return tasks;
  }
}
