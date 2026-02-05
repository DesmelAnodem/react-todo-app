/**
 * TaskList Component
 * Author: Anodem Desmel <desmelanodem426@gmail.com>
 * 
 * This component displays the list of tasks and provides
 * filtering functionality (All, Pending, Completed).
 * Tasks are sorted intelligently with overdue tasks first.
 * 
 * Props:
 * - tasks: Array of task objects
 * - onToggleTask: Function to toggle task completion
 * - onUpdateTask: Function to update task properties
 * - onDeleteTask: Function to delete a task
 */

import React, { useState } from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, onToggleTask, onUpdateTask, onDeleteTask }) {
  const [filter, setFilter] = useState('all'); // all, pending, completed

  /**
   * Sort tasks intelligently
   * - Incomplete tasks first
   * - Overdue tasks at the top
   * - Then by due date (soonest first)
   * - Tasks without due dates last
   * - Completed tasks at the end
   */
  const sortTasks = (tasksToSort) => {
    return [...tasksToSort].sort((a, b) => {
      // Completed tasks go to the end
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }

      // For incomplete tasks, sort by due date
      if (!a.completed && !b.completed) {
        // Tasks with due dates come before tasks without
        if (a.dueAt && !b.dueAt) return -1;
        if (!a.dueAt && b.dueAt) return 1;
        
        // Both have due dates, sort by date (earliest first)
        if (a.dueAt && b.dueAt) {
          return new Date(a.dueAt) - new Date(b.dueAt);
        }
      }

      // For completed tasks, sort by completion/creation date (most recent first)
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  };

  /**
   * Filter and sort tasks based on current filter selection
   */
  const getFilteredAndSortedTasks = () => {
    let filtered = tasks;
    
    if (filter === 'pending') {
      filtered = tasks.filter((task) => !task.completed);
    } else if (filter === 'completed') {
      filtered = tasks.filter((task) => task.completed);
    }
    
    return sortTasks(filtered);
  };

  const filteredTasks = getFilteredAndSortedTasks();

  /**
   * Render filter button with active state styling
   */
  const FilterButton = ({ value, label, count, icon }) => {
    const isActive = filter === value;
    return (
      <button
        onClick={() => setFilter(value)}
        className={`group relative px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
          isActive
            ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-medium scale-105'
            : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200 hover:border-primary-300 hover:scale-105'
        }`}
        aria-label={`Filter by ${label}`}
        aria-pressed={isActive}
      >
        <span className="flex items-center gap-2">
          <span className={`text-lg ${isActive ? 'animate-bounce-subtle' : ''}`}>{icon}</span>
          <span>{label}</span>
          <span className={`inline-flex items-center justify-center w-6 h-6 text-xs font-bold rounded-full ${
            isActive ? 'bg-white/25' : 'bg-gray-100 text-gray-600 group-hover:bg-primary-100 group-hover:text-primary-700'
          }`}>
            {count}
          </span>
        </span>
      </button>
    );
  };

  // Calculate counts for filter buttons
  const counts = {
    all: tasks.length,
    pending: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Filter Buttons */}
      <div className="flex justify-center gap-3 mb-8 flex-wrap animate-fade-in">
        <FilterButton value="all" label="All" count={counts.all} icon="📋" />
        <FilterButton value="pending" label="Pending" count={counts.pending} icon="⏳" />
        <FilterButton value="completed" label="Completed" count={counts.completed} icon="✅" />
      </div>

      {/* Task List */}
      <div className="space-y-4">
        {filteredTasks.length === 0 ? (
          // Empty state message
          <div className="text-center py-16 animate-scale-in">
            <div className="inline-flex items-center justify-center w-24 h-24 mb-6 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full">
              {filter === 'completed' && <span className="text-5xl">🎯</span>}
              {filter === 'pending' && <span className="text-5xl">🎉</span>}
              {filter === 'all' && <span className="text-5xl">✨</span>}
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              {filter === 'completed' && 'No completed tasks yet'}
              {filter === 'pending' && 'All caught up!'}
              {filter === 'all' && 'Your canvas awaits'}
            </h3>
            <p className="text-gray-500 text-lg max-w-md mx-auto">
              {filter === 'completed' && 'Complete some tasks to see them here.'}
              {filter === 'pending' && 'You\'ve finished everything on your list! Time to celebrate! 🎊'}
              {filter === 'all' && 'Start by adding your first task above.'}
            </p>
          </div>
        ) : (
          // Render filtered tasks
          <div className="space-y-3">
            {filteredTasks.map((task, index) => (
              <div 
                key={task.id}
                style={{ animationDelay: `${index * 50}ms` }}
                className="animate-slide-in"
              >
                <TaskItem
                  task={task}
                  onToggle={onToggleTask}
                  onUpdate={onUpdateTask}
                  onDelete={onDeleteTask}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default TaskList;
