/**
 * Format an ISO 8601 date string for display in GMT+8 (Singapore Time).
 * @param {string} isoString
 * @returns {string} e.g. "01 Jan 2024"
 */
export function formatGMT8(isoString) {
  if (!isoString) return '—'
  return new Intl.DateTimeFormat('en-SG', {
    timeZone: 'Asia/Singapore',
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(new Date(isoString))
}
