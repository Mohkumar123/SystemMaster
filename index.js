#!/usr/bin/env node

const chalk = require('chalk');
const figlet = require('figlet');
const { displaySystemInfo, displayEnvInfo, displayWorkspace, displaySummary, displayDuplicates } = require('./utils/display');
const { getSystemInfo } = require('./commands/systemInfo');
const { getEnvironmentInfo, getFilteredEnvironmentInfo } = require('./commands/envInfo');
const { scanWorkspace, workspaceSummary, findDuplicateFiles } = require('./commands/workspaceScan');
const { watchWorkspace } = require('./commands/workspaceWatch');
const { generateReport } = require('./commands/reportGenerator');
const fullCrud = require('./commands/fullCrud');

function printHelp() {
  console.log(`
${chalk.yellow(figlet.textSync('SystemMaster', { font: 'Standard' }))}

${chalk.green('Usage:')}
  sysmaster info                     Show detailed system info + all environment variables
  sysmaster env --filter             Show filtered environment variables
  sysmaster workspace scan           Scan workspace files
  sysmaster workspace summary        Show workspace summary
  sysmaster workspace duplicates     Find duplicate files
  sysmaster workspace watch          Watch workspace for changes
  sysmaster workspace report         Generate JSON report

  sysmaster crud list <path>         List contents of any directory
  sysmaster crud read <file>         Read any text file
  sysmaster crud write <file> <content>    Create new file (fail if exists)
  sysmaster crud write --overwrite <file> <content>  Overwrite (with confirm)
  sysmaster crud append <file> <content>  Append (with confirm)
  sysmaster crud delete <file>       Delete file (with confirm)

  sysmaster help                     Show this help
`);
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args[0] === 'help' || args[0] === '--help') {
    printHelp();
    return;
  }

  const command = args[0];
  const sub = args[1] || '';

  switch (command) {
    case 'info':
      displaySystemInfo(getSystemInfo());
      displayEnvInfo(getEnvironmentInfo());
      break;

    case 'env':
      if (sub === '--filter') {
        displayEnvInfo(getFilteredEnvironmentInfo());
      } else {
        displayEnvInfo(getEnvironmentInfo());
      }
      break;

    case 'workspace':
      switch (sub) {
        case 'scan':
          displayWorkspace(scanWorkspace());
          break;
        case 'summary':
          displaySummary(workspaceSummary());
          break;
        case 'duplicates':
          displayDuplicates(findDuplicateFiles());
          break;
        case 'watch':
          watchWorkspace();
          break;
        case 'report':
          const report = generateReport();
          console.log(chalk.green(`✅ Report generated: ${report.location}`));
          break;
        default:
          console.log(chalk.red('Unknown workspace sub-command. Use: scan, summary, duplicates, watch, report'));
      }
      break;

    case 'crud': {
      const crudCmd = args[1];          // the sub‑command after 'crud'
      const pathArg = args[2];
      const content = args.slice(3).join(' ');

      switch (crudCmd) {
        case 'list':
          if (!pathArg) return console.log('Usage: crud list <path>');
          fullCrud.listDir(pathArg);
          break;

        case 'read':
          if (!pathArg) return console.log('Usage: crud read <file>');
          fullCrud.readFile(pathArg);
          break;

        case 'write':
          if (args[2] === '--overwrite') {
            // sysmaster crud write --overwrite <file> <content>
            if (args.length < 4) return console.log('Usage: crud write --overwrite <file> <content>');
            await fullCrud.writeFile(args[3], args.slice(4).join(' '), true);
          } else {
            // sysmaster crud write <file> <content>
            if (args.length < 3) return console.log('Usage: crud write <file> <content>');
            await fullCrud.writeFile(pathArg, content, false);
          }
          break;

        case 'append':
          if (args.length < 3) return console.log('Usage: crud append <file> <content>');
          await fullCrud.appendFile(pathArg, content);
          break;

        case 'delete':
          if (!pathArg) return console.log('Usage: crud delete <file>');
          await fullCrud.deleteFile(pathArg);
          break;

        default:
          console.log(chalk.red('Unknown crud command. Use: list, read, write, append, delete'));
      }
      break;
    }

    default:
      console.log(chalk.red(`Unknown command: ${command}`));
      printHelp();
  }
}

if (require.main === module) {
  main().catch(err => console.error(chalk.red(err.message)));
}