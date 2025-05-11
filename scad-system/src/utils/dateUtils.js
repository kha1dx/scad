/**
 * Format a date string to a more readable format
 * @param {string} dateString - The date string to format
 * @returns {string} Formatted date string
 */
export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

/**
 * Calculate the duration between two dates
 * @param {string} startDate - Start date string
 * @param {string} endDate - End date string
 * @param {boolean} isCurrent - Whether this is a current position
 * @returns {string} Formatted duration string
 */
export const calculateDuration = (startDate, endDate, isCurrent) => {
  if (!startDate) return '';
  
  const start = new Date(startDate);
  const end = isCurrent ? new Date() : new Date(endDate);
  
  const years = end.getFullYear() - start.getFullYear();
  const months = end.getMonth() - start.getMonth();
  
  let duration = '';
  
  if (years > 0) {
    duration += `${years} ${years === 1 ? 'year' : 'years'}`;
  }
  
  if (months > 0) {
    if (duration) duration += ' ';
    duration += `${months} ${months === 1 ? 'month' : 'months'}`;
  }
  
  if (isCurrent) {
    duration += ' (Current)';
  }
  
  return duration;
};

/**
 * Check if a date range is current
 * @param {string} startDate - Start date string
 * @param {string} endDate - End date string
 * @returns {boolean} Whether the date range is current
 */
export const isCurrent = (startDate, endDate) => {
  if (!startDate) return false;
  if (!endDate) return true;
  
  const start = new Date(startDate);
  const end = new Date(endDate);
  const now = new Date();
  
  return start <= now && end >= now;
}; 