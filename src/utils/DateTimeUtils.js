/**
 * Date & Time Utilities
 * Author: Anodem Desmel <desmelanodem426@gmail.com>
 * 
 * Utility functions for formatting and displaying dates and times
 * in a consistent, human-readable format throughout the application.
 */

/**
 * Format a date for display (e.g., "Jan 15, 2024")
 */
export function formatDate(isoString) {
  if (!isoString) return null;
  
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Format time for display (e.g., "2:30 PM")
 */
export function formatTime(isoString) {
  if (!isoString) return null;
  
  const date = new Date(isoString);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
}

/**
 * Format date and time together (e.g., "Jan 15, 2:30 PM")
 */
export function formatDateTime(isoString) {
  if (!isoString) return null;
  
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

/**
 * Get relative time (e.g., "2 hours ago", "in 3 days")
 */
export function getRelativeTime(isoString) {
  if (!isoString) return null;
  
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = date - now;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  
  // Past times
  if (diffMs < 0) {
    const absMins = Math.abs(diffMins);
    const absHours = Math.abs(diffHours);
    const absDays = Math.abs(diffDays);
    
    if (absMins < 1) return 'just now';
    if (absMins < 60) return `${absMins}m ago`;
    if (absHours < 24) return `${absHours}h ago`;
    if (absDays < 7) return `${absDays}d ago`;
    return formatDate(isoString);
  }
  
  // Future times
  if (diffMins < 60) return `in ${diffMins}m`;
  if (diffHours < 24) return `in ${diffHours}h`;
  if (diffDays < 7) return `in ${diffDays}d`;
  return formatDate(isoString);
}

/**
 * Check if a date is overdue
 */
export function isOverdue(isoString) {
  if (!isoString) return false;
  return new Date(isoString) < new Date();
}

/**
 * Check if a date is today
 */
export function isToday(isoString) {
  if (!isoString) return false;
  
  const date = new Date(isoString);
  const today = new Date();
  
  return date.getDate() === today.getDate() &&
         date.getMonth() === today.getMonth() &&
         date.getFullYear() === today.getFullYear();
}

/**
 * Check if a date is tomorrow
 */
export function isTomorrow(isoString) {
  if (!isoString) return false;
  
  const date = new Date(isoString);
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  return date.getDate() === tomorrow.getDate() &&
         date.getMonth() === tomorrow.getMonth() &&
         date.getFullYear() === tomorrow.getFullYear();
}

/**
 * Get a friendly due date label
 */
export function getDueDateLabel(isoString, isCompleted = false) {
  if (!isoString) return null;
  
  // Don't show overdue status for completed tasks
  if (isCompleted) {
    return formatDateTime(isoString);
  }
  
  if (isOverdue(isoString)) {
    return { text: getRelativeTime(isoString), status: 'overdue' };
  }
  
  if (isToday(isoString)) {
    return { text: `Today, ${formatTime(isoString)}`, status: 'today' };
  }
  
  if (isTomorrow(isoString)) {
    return { text: `Tomorrow, ${formatTime(isoString)}`, status: 'upcoming' };
  }
  
  return { text: formatDateTime(isoString), status: 'upcoming' };
}
