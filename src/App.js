/**
 * Main Application Component
 * Author: Anodem Desmel <desmelanodem426@gmail.com>
 * 
 * This is the root component that orchestrates the entire To-Do List application.
 * It manages global state using useReducer and provides CRUD operations to child components.
 * 
 * Features:
 * - State management with useReducer
 * - localStorage persistence
 * - CRUD operations for tasks
 * - Task filtering (All, Pending, Completed)
 * - Date/time support for tasks
 * - Responsive layout
 */

import React, { useReducer, useEffect } from 'react';
import { taskReducer, initialTasks, ACTIONS } from './reducers/taskReducer';
import { useLocalStorage } from './hooks/useLocalStorage';
import Header from './components/Header';
import Footer from './components/Footer';
import TaskList from './components/TaskList';

function App() {
  // Initialize tasks from localStorage or use default initial tasks
  const [savedTasks] = useLocalStorage('todo-tasks', initialTasks);
  
  // Set up reducer with saved tasks
  const [tasks, dispatch] = useReducer(taskReducer, savedTasks);

  /**
   * Sync tasks to localStorage whenever they change
   * This ensures data persistence across browser sessions
   */
  useEffect(() => {
    try {
      localStorage.setItem('todo-tasks', JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks to localStorage:', error);
    }
  }, [tasks]);

  /**
   * Add a new task
   * @param {Object} taskData - Object containing task properties (text, dueAt, etc.)
   */
  const handleAddTask = (taskData) => {
    dispatch({
      type: ACTIONS.ADD_TASK,
      payload: taskData,
    });
  };

  /**
   * Toggle task completion status
   * @param {number} taskId - ID of the task to toggle
   */
  const handleToggleTask = (taskId) => {
    dispatch({
      type: ACTIONS.TOGGLE_TASK,
      payload: { id: taskId },
    });
  };

  /**
   * Update task properties
   * @param {number} taskId - ID of the task to update
   * @param {Object} updates - Object containing properties to update
   */
  const handleUpdateTask = (taskId, updates) => {
    dispatch({
      type: ACTIONS.UPDATE_TASK,
      payload: { id: taskId, updates },
    });
  };

  /**
   * Delete a task
   * @param {number} taskId - ID of the task to delete
   */
  const handleDeleteTask = (taskId) => {
    dispatch({
      type: ACTIONS.DELETE_TASK,
      payload: { id: taskId },
    });
  };

  /**
   * Calculate task statistics for the header
   */
  const taskCount = {
    total: tasks.length,
    completed: tasks.filter((task) => task.completed).length,
    pending: tasks.filter((task) => !task.completed).length,
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 via-blue-50/30 to-primary-50/20 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"></div>
      </div>

      {/* Application Header with Add Task Form */}
      <Header onAddTask={handleAddTask} taskCount={taskCount} />

      {/* Main Content Area */}
      <main className="relative flex-1 py-8">
        <TaskList
          tasks={tasks}
          onToggleTask={handleToggleTask}
          onUpdateTask={handleUpdateTask}
          onDeleteTask={handleDeleteTask}
        />
      </main>

      {/* Application Footer */}
      <Footer />
    </div>
  );
}

export default App;
