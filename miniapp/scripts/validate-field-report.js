const fs = require('node:fs');
const path = require('node:path');
const landmarkGuides = require('../data/landmark-guides');
const { validateFieldReport } = require('../services/field-validation-service');

function main(argv = process.argv.slice(2)) {
  const reportPath = argv[0];
  if (!reportPath) {
    throw new Error('Usage: node scripts/validate-field-report.js <report.json>');
  }
  const absolutePath = path.resolve(process.cwd(), reportPath);
  const report = JSON.parse(fs.readFileSync(absolutePath, 'utf8'));
  const guide = landmarkGuides.find((item) => item.placeId === report.placeId);
  const result = validateFieldReport(report, guide);
  if (!result.valid) {
    throw new Error(`Field report rejected: ${result.blockers.join(', ')}`);
  }
  process.stdout.write(`Field report accepted: ${report.id}\n`);
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  }
}

module.exports = { main };
