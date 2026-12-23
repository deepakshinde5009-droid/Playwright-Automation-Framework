const fs = require('node:fs');
const path = require('node:path');

module.exports = async function cleanAllureResults() {
  const resultsDir = path.resolve(process.cwd(), 'reports', 'allure-results');

  fs.rmSync(resultsDir, { recursive: true, force: true });
  fs.mkdirSync(resultsDir, { recursive: true });
};
