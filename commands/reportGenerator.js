const fs = require('fs');
const path = require('path');
const { getSystemInfo } = require('./systemInfo');
const { getEnvironmentInfo } = require('./envInfo');
const { scanWorkspace, workspaceSummary, findDuplicateFiles } = require('./workspaceScan');

const reportsPath = path.join(__dirname, '..', 'reports');
if (!fs.existsSync(reportsPath)) {
  fs.mkdirSync(reportsPath, { recursive: true });
}

function generateReport() {
  const now = new Date();
  const report = {
    generatedOn: {
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString()
    },
    systemInformation: getSystemInfo(),
    environmentVariables: getEnvironmentInfo(),
    workspaceSummary: workspaceSummary(),
    workspaceFiles: scanWorkspace(),
    duplicateFiles: findDuplicateFiles()
  };

  const fileName = `report-${Date.now()}.json`;
  const filePath = path.join(reportsPath, fileName);
  fs.writeFileSync(filePath, JSON.stringify(report, null, 4));
  return { message: 'Report generated.', location: filePath };
}

module.exports = { generateReport };