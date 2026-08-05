const fs = require('node:fs');
const path = require('node:path');

function isAppleMetadata(name) {
  return name === '.DS_Store' || name.startsWith('._');
}

function cleanPackageArtifacts(directory) {
  let removedCount = 0;
  fs.readdirSync(directory, { withFileTypes: true }).forEach((entry) => {
    const entryPath = path.join(directory, entry.name);
    if (isAppleMetadata(entry.name)) {
      fs.rmSync(entryPath, { force: true, recursive: entry.isDirectory() });
      removedCount += 1;
      return;
    }
    if (entry.isDirectory()) {
      removedCount += cleanPackageArtifacts(entryPath);
    }
  });
  return removedCount;
}

if (require.main === module) {
  const projectRoot = path.join(__dirname, '..');
  const removedCount = cleanPackageArtifacts(projectRoot);
  process.stdout.write(`Removed ${removedCount} package metadata file(s).\n`);
}

module.exports = {
  cleanPackageArtifacts,
  isAppleMetadata
};
