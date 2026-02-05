/**
 * TaskItem Component
 * Author: Anodem Desmel <desmelanodem426@gmail.com>
 * 
 * This component represents a single task item with options to:
 * - Toggle completion status
 * - Edit task text
 * - Delete the task
 * 
 * Props:
 * - task: Task object with id, text, completed, etc.
 * - onToggle: Function to toggle task completion
 * - onUpdate: Function to update task
 * - onDelete: Function to delete task
 */

import React, { useState } from 'react';

function TaskItem({ task, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  /**
   * Handle save edit action
   * Updates task text and exits edit mode
   */
  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(task.id, { text: editText.trim() });
      setIsEditing(false);
    } else {
      // If empty, revert to original text
      setEditText(task.text);
      setIsEditing(false);
    }
  };

  /**
   * Handle cancel edit action
   * Reverts changes and exits edit mode
   */
  const handleCancel = () => {
    setEditText(task.text);
    setIsEditing(false);
  };

  /**
   * Handle Enter key press in edit mode
   */
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  /**
   * Get priority badge color
   * Optional feature - can be enabled when priority is implemented
   */
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'low':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  /**
   * Format deadline date
   * Optional feature - can be enabled when deadline is implemented
   */
  const formatDeadline = (deadline) => {
    if (!deadline) return null;
    const date = new Date(deadline);
    const today = new Date();
    const isOverdue = date < today && !task.completed;
    
    return (
      <span className={`text-xs ${isOverdue ? 'text-red-600' : 'text-gray-500'}`}>
        📅 {date.toLocaleDateString()}
      </span>
    );
  };

  return (
    <div
      className={`group relative bg-white rounded-2xl shadow-soft hover:shadow-medium transition-all duration-300 p-5 border-2 ${
        task.completed 
          ? 'border-green-200 bg-gradient-to-br from-green-50/50 to-white' 
          : 'border-transparent hover:border-primary-100'
      }`}
    >
      {/* Completed indicator stripe */}
      {task.completed && (
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-green-400 to-emerald-500 rounded-l-2xl"></div>
      )}

      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <div className="relative flex-shrink-0 mt-1">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            className="peer w-6 h-6 appearance-none border-2 border-gray-300 rounded-lg cursor-pointer transition-all duration-200 checked:bg-gradient-to-br checked:from-green-400 checked:to-emerald-500 checked:border-green-500 hover:border-primary-400 focus:ring-4 focus:ring-primary-100"
            aria-label={`Mark task "${task.text}" as ${task.completed ? 'incomplete' : 'complete'}`}
          />
          {/* Checkmark icon */}
          <svg 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-white pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity duration-200"
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Task Content */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            // Edit Mode
            <div className="space-y-3 animate-scale-in">
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={handleKeyPress}
                className="w-full px-4 py-3 border-2 border-primary-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary-100 text-gray-800 font-medium"
                autoFocus
                aria-label="Edit task text"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="px-5 py-2.5 bg-gradient-to-r from-primary-600 to-primary-500 text-white text-sm font-semibold rounded-xl hover:from-primary-700 hover:to-primary-600 transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
                  aria-label="Save changes"
                >
                  Save
                </button>
                <button
                  onClick={handleCancel}
                  className="px-5 py-2.5 bg-gray-100 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-200 transition-all duration-200 active:scale-95"
                  aria-label="Cancel editing"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            // View Mode
            <div>
              <p
                className={`text-gray-800 break-words text-lg font-medium leading-relaxed transition-all duration-200 ${
                  task.completed ? 'line-through text-gray-500' : ''
                }`}
              >
                {task.text}
              </p>
              
              {/* Optional: Display priority and deadline */}
              {/* Uncomment when these features are enabled */}
              {/*
              <div className="flex gap-2 mt-2 items-center flex-wrap">
                {task.priority && (
                  <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                )}
                {task.deadline && formatDeadline(task.deadline)}
              </div>
              */}
              
              {/* Timestamp */}
              <p className="text-xs text-gray-400 mt-2 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {new Date(task.createdAt).toLocaleString('en-US', { 
                  month: 'short', 
                  day: 'numeric', 
                  hour: 'numeric', 
                  minute: '2-digit'
                })}
              </p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        {!isEditing && (
          <div className="flex gap-2 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={() => setIsEditing(true)}
              className="p-2.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-all duration-200 hover:scale-110 active:scale-95"
              aria-label="Edit task"
              title="Edit"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="p-2.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-all duration-200 hover:scale-110 active:scale-95"
              aria-label="Delete task"
              title="Delete"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default TaskItem;