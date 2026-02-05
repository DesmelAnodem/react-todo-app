/**
 * Header Component
 * Author: Anodem Desmel <desmelanodem426@gmail.com>
 * 
 * This component displays the application header with title,
 * task statistics, and an input form for adding new tasks.
 * 
 * Props:
 * - onAddTask: Function to handle new task creation
 * - taskCount: Object containing total, completed, and pending counts
 */

import React, { useState } from 'react';

function Header({ onAddTask, taskCount }) {
  const [taskInput, setTaskInput] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('');

  /**
   * Handle form submission
   * Creates a new task and clears the input field
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate input is not empty
    if (!taskInput.trim()) {
      return;
    }

    // Construct due date if provided
    let dueAt = null;
    if (dueDate) {
      if (dueTime) {
        dueAt = new Date(`${dueDate}T${dueTime}`).toISOString();
      } else {
        // Default to end of day if no time specified
        dueAt = new Date(`${dueDate}T23:59`).toISOString();
      }
    }

    // Create task object
    const newTask = {
      text: taskInput.trim(),
      dueAt: dueAt,
    };

    onAddTask(newTask);
    
    // Reset form
    setTaskInput('');
    setDueDate('');
    setDueTime('');
    setShowDatePicker(false);
  };

  const completionRate = taskCount.total > 0 
    ? Math.round((taskCount.completed / taskCount.total) * 100) 
    : 0;

  return (
    <header className="relative bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 text-white shadow-strong overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 py-8">
        {/* App Title */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center mb-3">
          </div>
          <h1 className="text-5xl font-bold mb-3 tracking-tight">
            To-Do List
          </h1>
          <p className="text-primary-100 text-lg font-medium">
            Stay organized, accomplish more ✨
          </p>
        </div>

        {/* Task Statistics */}
        <div className="grid grid-cols-3 gap-4 mb-8 animate-scale-in">
          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-5 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <div className="text-center">
              <div className="text-4xl font-bold mb-1">{taskCount.total}</div>
              <div className="text-primary-50 text-sm font-medium uppercase tracking-wide">Total Tasks</div>
            </div>
          </div>
          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-5 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-300 mb-1">{taskCount.completed}</div>
              <div className="text-primary-50 text-sm font-medium uppercase tracking-wide">Completed</div>
            </div>
          </div>
          <div className="bg-white/15 backdrop-blur-md rounded-2xl p-5 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-300 mb-1">{taskCount.pending}</div>
              <div className="text-primary-50 text-sm font-medium uppercase tracking-wide">Pending</div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        {taskCount.total > 0 && (
          <div className="mb-8 animate-slide-in">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-primary-100">Progress</span>
              <span className="text-sm font-bold text-white">{completionRate}%</span>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
              <div 
                className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full transition-all duration-500 ease-out shadow-lg"
                style={{ width: `${completionRate}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Add Task Form */}
        <form onSubmit={handleSubmit} className="space-y-3 animate-slide-in">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <input
                type="text"
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
                placeholder="What do you want to accomplish today?"
                className="w-full px-6 py-4 rounded-2xl text-gray-900 placeholder-gray-400 bg-white shadow-medium focus:shadow-strong focus:outline-none focus:ring-4 focus:ring-primary-300/50 transition-all duration-200 text-lg"
                aria-label="New task input"
              />
            </div>
            

            
            
          </div>

                      <button
              type="button"
              onClick={() => setShowDatePicker(!showDatePicker)}
              className={`px-6 py-4 rounded-2xl font-bold transition-all duration-200 shadow-medium hover:shadow-strong active:scale-95 ${
                showDatePicker || dueDate
                  ? 'bg-white text-primary-600'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
              aria-label="Set due date"
              title="Set due date"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </button>

            <button
              type="submit"
              className="px-8 py-4 bg-white text-primary-600 font-bold rounded-2xl hover:bg-primary-50 focus:outline-none focus:ring-4 focus:ring-primary-300/50 transition-all duration-200 shadow-medium hover:shadow-strong active:scale-95 group"
              aria-label="Add task"
            >
              <span className="flex items-center gap-2">
                <svg className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <span className="hidden sm:inline">Add</span>
              </span>
            </button>

          {/* Date/Time Picker */}
          {showDatePicker && (
            <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white/50 animate-scale-in">
              <div className="flex gap-3 items-end">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all duration-200 text-gray-900"
                    aria-label="Task due date"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Time (optional)
                  </label>
                  <input
                    type="time"
                    value={dueTime}
                    onChange={(e) => setDueTime(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-100 transition-all duration-200 text-gray-900"
                    aria-label="Task due time"
                  />
                </div>
                {dueDate && (
                  <button
                    type="button"
                    onClick={() => {
                      setDueDate('');
                      setDueTime('');
                    }}
                    className="px-4 py-2.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200"
                    aria-label="Clear date"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          )}
        </form>
      </div>
    </header>
  );
}

export default Header;
