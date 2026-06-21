const chalk = require('chalk');
const Table = require('cli-table3');

function displaySystemInfo(info) {
  console.log(chalk.blue.bold('\n========== SYSTEM INFORMATION ==========\n'));
  const table = new Table({ head: [chalk.green('Property'), chalk.green('Value')], colWidths: [30, 60] });
  for (const [key, val] of Object.entries(info)) {
    table.push([key, val]);
  }
  console.log(table.toString());
}

function displayEnvInfo(env) {
  console.log(chalk.blue.bold('\n========== ENVIRONMENT VARIABLES ==========\n'));
  const table = new Table({ head: [chalk.green('Variable'), chalk.green('Value')], colWidths: [30, 60] });
  for (const [key, val] of Object.entries(env)) {
    const displayVal = typeof val === 'string' && val.length > 100 ? val.substring(0, 100) + '…' : val;
    table.push([key, displayVal]);
  }
  console.log(table.toString());
}

function displayWorkspace(files) {
  console.log(chalk.blue.bold('\n========== WORKSPACE FILES ==========\n'));
  const table = new Table({ head: ['File', 'Extension', 'Size', 'Lines', 'Characters'] });
  files.forEach(f => {
    table.push([f.fileName, f.extension, f.size, f.lines, f.characters]);
  });
  console.log(table.toString());
}

function displaySummary(summary) {
  console.log(chalk.blue.bold('\n========== WORKSPACE SUMMARY ==========\n'));
  const table = new Table({ head: ['Property', 'Value'] });
  table.push(['Total Files', summary.totalFiles]);
  table.push(['Total Lines', summary.totalLines]);
  table.push(['Total Characters', summary.totalCharacters]);
  table.push(['Total Size', summary.totalSize]);
  console.log(table.toString());
}

function displayDuplicates(dups) {
  console.log(chalk.blue.bold('\n========== DUPLICATE FILES ==========\n'));
  if (dups.length === 0) {
    console.log(chalk.green('No duplicates found.\n'));
    return;
  }
  const table = new Table({ head: ['Original', 'Duplicate'] });
  dups.forEach(d => table.push([d.original, d.duplicate]));
  console.log(table.toString());
}

module.exports = {
  displaySystemInfo,
  displayEnvInfo,
  displayWorkspace,
  displaySummary,
  displayDuplicates
};