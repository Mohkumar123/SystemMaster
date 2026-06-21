const fs = require('fs');
const path = require('path');
const chalk = require('chalk');

const workspacePath = path.join(__dirname, '..', 'workspace');

if (!fs.existsSync(workspacePath)) {
  fs.mkdirSync(workspacePath, { recursive: true });
}

function watchWorkspace() {
  console.log(chalk.blue.bold('\n👀 Watching workspace... (Press Ctrl+C to stop)\n'));
  const watcher = fs.watch(workspacePath, (eventType, fileName) => {
    if (!fileName) return;
    const fullPath = path.join(workspacePath, fileName);
    if (eventType === 'rename') {
      if (fs.existsSync(fullPath)) {
        const isDir = fs.statSync(fullPath).isDirectory();
        console.log(chalk.green(`📁 ${isDir ? 'Directory' : 'File'} Created: ${fileName}`));
      } else {
        console.log(chalk.red(`🗑️  File Deleted: ${fileName}`));
      }
    } else if (eventType === 'change') {
      if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
        console.log(chalk.yellow(`✏️  File Modified: ${fileName}`));
      }
    }
  });
  watcher.on('error', (err) => console.error(chalk.red('Watcher Error:'), err.message));
  return watcher;
}

module.exports = { watchWorkspace };