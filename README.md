# SystemMaster

A powerful CLI tool that combines detailed system information, workspace management, and full‑system CRUD operations with safety confirmations.

## Features

- Detailed system info (OS, CPU, memory, uptime, Node version, etc.)
- Environment variables (full or filtered)
- Workspace scanning (file stats, lines, characters)
- Workspace summary (totals)
- Duplicate file detection
- Live file watching
- JSON report generation
- Full‑system CRUD (list, read, write, append, delete) **with confirmations**
- Beautiful coloured tables

## CRUD Operations
Supports complete file management inside the workspace folder.

-Create File
-Read File
-Update File
-Delete File
-Rename File
-List Files

## JSON Report Generation
Generates a detailed report inside the reports folder.

The report contains:

-System Information
-Environment Variables
-Workspace Summary
-Workspace Scan
-Duplicate Files
-Date and Time

## Technologies Used
Node.js
JavaScript

## Installation
Clone or download the project.

Install dependencies:

npm install

## Project Structure
SYSTEMMASTER
│
├── commands
│      systemInfo.js
│      envInfo.js
│      crud.js
│      scan.js
│      watch.js
│      dashboard.js
│      report.js
│
├── utils
│      display.js
       helper.js
│
├── workspace
│
├── reports
│
├── index.js
├── package.json
└── README.md

## Installation

```bash
git clone <your-repo>
cd SystemMaster
npm install
npm link          # makes `sysmaster` globally available




-1. System Info & Environment :
sysmaster info : Shows system info table (Hostname, Platform, OS, CPU, Memory, etc.)

sysmaster env : Shows all environment variables (long table)

sysmaster env --filter  :  Shows only important variables (PATH, HOME, etc.)

-2. Workspace Commands
First, let's create a test file in the workspace/ folder so the workspace commands have something to scan.

bash
sysmaster crud write workspace/test.txt "Hello Workspace"

-3. CRUD Operations (Full System)
You already tested list, now test others:

Command	Expected Output
-sysmaster crud read workspace/test.txt :	Displays "Hello Workspace"
-sysmaster crud write test2.txt "New File" :	Creates test2.txt in current folder
-sysmaster crud write --overwrite test2.txt "Updated" :	Prompts for confirmation; type y to overwrite
-sysmaster crud append test2.txt "Appended line" :	Prompts for confirmation; type y to append
-sysmaster crud delete test2.txt :	Prompts for confirmation (twice); type y to delete



📂 How to Access Other Files
1. Using Absolute Paths (Full Path) :

# List your Desktop folder
sysmaster crud list C:\Users\chaud\OneDrive\Desktop

# Read a text file on your Desktop
sysmaster crud read C:\Users\chaud\Desktop\notes.txt

# Create a new file on your Desktop
sysmaster crud write C:\Users\chaud\Desktop\hello.txt "Hello, World!"

# Overwrite it (asks for confirmation)
sysmaster crud write --overwrite C:\Users\chaud\Desktop\hello.txt "New content"

# Append to it (asks for confirmation)
sysmaster crud append C:\Users\chaud\Desktop\hello.txt "Appended line"

# Delete it (asks for confirmation twice)
sysmaster crud delete C:\Users\chaud\Desktop\hello.txt



2. Using Relative Paths
You can use relative paths like . (current folder), .. (parent), or subfolder/file.txt:

# List the parent folder
sysmaster crud list ..

# Read a file in the current folder
sysmaster crud read myfile.txt

# Write to a file in a subfolder (subfolder must exist)
sysmaster crud write docs/report.txt "Content"


3. Using Environment Variables (PowerShell):
# List your Desktop using USERPROFILE
sysmaster crud list "$env:USERPROFILE\Desktop"

# Read a file from OneDrive Desktop
sysmaster crud read "$env:USERPROFILE\OneDrive\Desktop\notes.txt"


📁 Quick Reference
Action	Command
List directory	sysmaster crud list <path>
Read file	sysmaster crud read <file>
Create file	sysmaster crud write <file> <content>
Overwrite	sysmaster crud write --overwrite <file> <content>
Append	sysmaster crud append <file> <content>
Delete	sysmaster crud delete <file>
Now you have full control over any file on your system – with safety rails! 🛡️

## Code Flow for SystemMaster

┌─────────────────────────────────────────────────────────────┐
│                      START                                  │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              Load All Modules & Dependencies                 │
│  • chalk, figlet, cli-table3                                │
│  • commands: systemInfo, envInfo, workspaceScan,            │
│    workspaceWatch, reportGenerator, fullCrud               │
│  • utils: display, helpers                                  │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    Parse Command-Line Arguments             │
│         (process.argv.slice(2))                             │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    Check for "help" Command                  │
│              If yes → Display Help Menu → Exit              │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                 Identify Command & Sub-command               │
│                                                             │
│   ┌──────────┬─────────────┬────────────────────┐         │
│   │  "info"  │   "env"     │    "workspace"     │         │
│   └──────────┴─────────────┴────────────────────┘         │
│                                                             │
│   ┌──────────────────────────────────────────────────┐     │
│   │                  "crud"                          │     │
│   └──────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        ▼                   ▼                   ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────────┐
│  "info"       │   │   "env"       │   │    "workspace"    │
│               │   │               │   │                   │
│ • Call        │   │ • Call        │   │ Sub-commands:    │
│   getSystem   │   │   getEnvInfo  │   │  • scan          │
│   Info()      │   │   (all env    │   │  • summary       │
│               │   │    variables) │   │  • duplicates    │
│ • Call        │   │               │   │  • watch         │
│   getEnvInfo()│   │ • If --filter │   │  • report        │
│               │   │   call        │   │                  │
│ • Display     │   │   getFiltered │   └───────────────────┘
│   System Info │   │   EnvInfo()   │
│   Table       │   │               │
└───────────────┘   └───────────────┘
        │                   │                   │
        ▼                   ▼                   ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────────┐
│               │   │               │   │   WORKSPACE       │
│ Display       │   │ Display       │   │   COMMANDS        │
│ Environment   │   │ Environment   │   │                   │
│ Variables     │   │ Variables     │   │ • scanWorkspace() │
│ Table         │   │ (filtered)    │   │ • workspaceSumm   │
│               │   │   Table       │   │ • findDuplicate   │
│               │   │               │   │ • watchWorkspace  │
│               │   │               │   │ • generateReport  │
└───────────────┘   └───────────────┘   └───────────────────┘
        │                   │                   │
        └───────────────────┼───────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      "crud" COMMAND                         │
│                                                             │
│   Parse Sub-command: list / read / write / append / delete │
└─────────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        ▼                   ▼                   ▼
┌───────────────┐   ┌───────────────┐   ┌───────────────────┐
│   list <path> │   │  read <file>  │   │ write <file>      │
│               │   │               │   │ <content>         │
│ • Resolve     │   │ • Check file  │   │                   │
│   path        │   │   exists      │   │ • Check if        │
│ • Read        │   │ • Read with   │   │   file exists     │
│   directory   │   │   fs.readFile │   │ • Create with     │
│ • Display     │   │ • Display     │   │   fs.writeFile    │
│   contents    │   │   content     │   │                   │
└───────────────┘   └───────────────┘   └───────────────────┘
        │                   │                   │
        │                   │                   ▼
        │                   │           ┌───────────────────┐
        │                   │           │ write --overwrite │
        │                   │           │ <file> <content>  │
        │                   │           │                   │
        │                   │           │ • Ask user:      │
        │                   │           │   "Overwrite?"    │
        │                   │           │ • If 'y': write  │
        │                   │           │   with fs.write   │
        │                   │           │ • If 'n': cancel  │
        │                   │           └───────────────────┘
        │                   │                   │
        └───────────────────┼───────────────────┘
                            │
                            ▼
                    ┌───────────────┐
                    │ append <file> │
                    │ <content>     │
                    │               │
                    │ • Ask user:   │
                    │   "Append?"   │
                    │ • If 'y':     │
                    │   fs.append   │
                    │   File()      │
                    │ • If 'n':     │
                    │   cancel      │
                    └───────────────┘
                            │
                            ▼
                    ┌───────────────┐
                    │ delete <file> │
                    │               │
                    │ • Ask user:   │
                    │   "Delete?"   │
                    │ • Ask again:  │
                    │   "Irrevers-  │
                    │    ible?"     │
                    │ • If 'y':     │
                    │   fs.unlink   │
                    │   Sync()      │
                    └───────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   DISPLAY RESULTS                           │
│                                                             │
│ • Success / Error messages with colour (chalk)             │
│ • Formatted tables (cli-table3)                            │
│ • Confirmation prompts (readline)                          │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                       EXIT                                  │
└─────────────────────────────────────────────────────────────┘