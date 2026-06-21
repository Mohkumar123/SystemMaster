const os = require('os');
const { formatBytes, formatUptime, safeValue, getUsername } = require('../utils/helpers');

function getSystemInfo() {
  try {
    const cpus = os.cpus();
    return {
      'Hostname': safeValue(os.hostname()),
      'Platform': safeValue(os.platform()),
      'OS Type': safeValue(os.type()),
      'OS Release': safeValue(os.release()),
      'Architecture': safeValue(os.arch()),
      'Node Version': process.version,
      'CPU Model': cpus.length > 0 ? safeValue(cpus[0].model) : 'Unavailable',
      'CPU Cores': cpus.length,
      'Total Memory': formatBytes(os.totalmem()),
      'Free Memory': formatBytes(os.freemem()),
      'Used Memory': formatBytes(os.totalmem() - os.freemem()),
      'Memory Usage': ((os.totalmem() - os.freemem()) / os.totalmem() * 100).toFixed(2) + '%',
      'Home Directory': safeValue(os.homedir()),
      'Username': getUsername(),
      'Uptime': formatUptime(os.uptime())
    };
  } catch (err) {
    return { 'Error': err.message };
  }
}

module.exports = { getSystemInfo };