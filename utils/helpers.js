const os = require('os');

function formatBytes(bytes) {
  if (typeof bytes !== 'number' || bytes < 0) return '0 Bytes';
  const units = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  let size = bytes, i = 0;
  while (size >= 1024 && i < units.length - 1) { size /= 1024; i++; }
  return `${size.toFixed(2)} ${units[i]}`;
}

function formatUptime(seconds) {
  if (typeof seconds !== 'number' || seconds < 0) return '0s';
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  return `${days}d ${hours}h ${mins}m ${secs}s`;
}

function safeValue(val) {
  return (val === undefined || val === null || val === '') ? 'Unavailable' : val;
}

function getUsername() {
  try { return safeValue(os.userInfo().username); } catch { return 'Unavailable'; }
}

module.exports = { formatBytes, formatUptime, safeValue, getUsername };