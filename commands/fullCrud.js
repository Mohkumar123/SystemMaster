const fs = require('fs');
const path = require('path');
const readline = require('readline');
const chalk = require('chalk');

// ---- User confirmation ----
function askConfirmation(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise(resolve => {
    rl.question(`${chalk.yellow(question)} (y/n): `, ans => {
      rl.close();
      resolve(ans.toLowerCase() === 'y');
    });
  });
}

// ---- Path utilities ----
function resolvePath(p) { return path.resolve(p); }
function exists(p) { return fs.existsSync(p); }
function isFile(p) { try { return fs.statSync(p).isFile(); } catch { return false; } }
function isDir(p) { try { return fs.statSync(p).isDirectory(); } catch { return false; } }

// ---- LIST ----
function listDir(dirPath) {
  try {
    const full = resolvePath(dirPath);
    if (!exists(full)) return console.log(chalk.red(`❌ Path not found: ${full}`));
    if (!isDir(full)) return console.log(chalk.red(`❌ Not a directory: ${full}`));
    const items = fs.readdirSync(full);
    console.log(chalk.blue(`\n📁 ${full} (${items.length} items)`));
    items.forEach(item => {
      const itemPath = path.join(full, item);
      try {
        const stats = fs.statSync(itemPath);
        const type = stats.isDirectory() ? '[DIR]' : '[FILE]';
        const size = stats.isFile() ? ` (${(stats.size/1024).toFixed(1)} KB)` : '';
        console.log(`  ${type} ${item}${size}`);
      } catch (_) { console.log(`  [?] ${item}`); }
    });
  } catch (err) { console.error(chalk.red(`Error: ${err.message}`)); }
}

// ---- READ ----
function readFile(filePath) {
  try {
    const full = resolvePath(filePath);
    if (!exists(full)) return console.log(chalk.red(`❌ File not found: ${full}`));
    if (!isFile(full)) return console.log(chalk.red(`❌ Not a file: ${full}`));
    const content = fs.readFileSync(full, 'utf8');
    console.log(chalk.green(`\n--- ${full} ---`));
    console.log(content);
    console.log(chalk.green('--- END ---\n'));
  } catch (err) { console.error(chalk.red(`Error: ${err.message}`)); }
}

// ---- WRITE (with --overwrite) ----
async function writeFile(filePath, content, overwrite = false) {
  try {
    const full = resolvePath(filePath);
    if (exists(full) && !overwrite) {
      return console.log(chalk.yellow(`⚠️  File exists: ${full}. Use --overwrite to replace.`));
    }
    if (exists(full) && overwrite) {
      const ok = await askConfirmation(`⚠️  Overwrite ${full}?`);
      if (!ok) return console.log(chalk.gray('Cancelled.'));
    }
    fs.writeFileSync(full, content, 'utf8');
    console.log(chalk.green(`✅ Written: ${full}`));
  } catch (err) { console.error(chalk.red(`Error: ${err.message}`)); }
}

// ---- APPEND ----
async function appendFile(filePath, content) {
  try {
    const full = resolvePath(filePath);
    if (!exists(full)) return console.log(chalk.red(`❌ File not found: ${full}`));
    if (!isFile(full)) return console.log(chalk.red(`❌ Not a file: ${full}`));
    const ok = await askConfirmation(`⚠️  Append to ${full}?`);
    if (!ok) return console.log(chalk.gray('Cancelled.'));
    fs.appendFileSync(full, '\n' + content, 'utf8');
    console.log(chalk.green(`✅ Appended to: ${full}`));
  } catch (err) { console.error(chalk.red(`Error: ${err.message}`)); }
}

// ---- DELETE ----
async function deleteFile(filePath) {
  try {
    const full = resolvePath(filePath);
    if (!exists(full)) return console.log(chalk.red(`❌ File not found: ${full}`));
    if (!isFile(full)) return console.log(chalk.red(`❌ Not a file: ${full}`));
    const ok = await askConfirmation(`⚠️  Delete ${full}? This is irreversible!`);
    if (!ok) return console.log(chalk.gray('Cancelled.'));
    fs.unlinkSync(full);
    console.log(chalk.green(`✅ Deleted: ${full}`));
  } catch (err) { console.error(chalk.red(`Error: ${err.message}`)); }
}

module.exports = { listDir, readFile, writeFile, appendFile, deleteFile };