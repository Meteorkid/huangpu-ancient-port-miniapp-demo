const REQUIRED_PLATFORMS = ['ios', 'android'];
const REQUIRED_SCENARIOS = ['waterfront', 'lane', 'entrance'];
const REQUIRED_FALLBACKS = [
  'permissionDenied',
  'permissionRevoked',
  'preciseLocationDisabled',
  'magneticInterference'
];
const ID_PATTERN = /^[a-z0-9-]{1,80}$/;

function isCoordinate(value) {
  return Boolean(
    value
    && Number.isFinite(value.latitude)
    && value.latitude >= -90
    && value.latitude <= 90
    && Number.isFinite(value.longitude)
    && value.longitude >= -180
    && value.longitude <= 180
  );
}

function coordinatesMatch(first, second) {
  return isCoordinate(first)
    && isCoordinate(second)
    && Math.abs(first.latitude - second.latitude) <= 0.000001
    && Math.abs(first.longitude - second.longitude) <= 0.000001;
}

function isValidScenario(scenario) {
  return Boolean(
    scenario
    && REQUIRED_SCENARIOS.includes(scenario.id)
    && Number.isFinite(scenario.locationAccuracyMeters)
    && scenario.locationAccuracyMeters >= 0
    && scenario.locationAccuracyMeters <= 60
    && scenario.bearingSectorCorrect === true
    && scenario.textLandmarkReached === true
    && scenario.turnByTurnClaimAbsent === true
  );
}

function isValidDeviceRun(run) {
  if (!run
    || !ID_PATTERN.test(run.id || '')
    || !REQUIRED_PLATFORMS.includes(run.platform)
    || !Array.isArray(run.scenarios)) {
    return false;
  }
  const scenarioIds = run.scenarios.map((scenario) => scenario && scenario.id);
  return new Set(scenarioIds).size === scenarioIds.length
    && REQUIRED_SCENARIOS.every((id) => scenarioIds.includes(id))
    && run.scenarios.every(isValidScenario);
}

function validateFieldReport(report, guide) {
  const blockers = [];
  if (!report || typeof report !== 'object' || Array.isArray(report)
    || !guide || typeof guide !== 'object' || Array.isArray(guide)) {
    return { valid: false, blockers: ['invalid-report'] };
  }
  if (!ID_PATTERN.test(report.id || '')
    || !Number.isSafeInteger(report.version)
    || report.version <= 0
    || report.status !== 'passed'
    || report.reviewerApproved !== true
    || !/^\d{4}-\d{2}-\d{2}$/.test(report.completedAt || '')
    || typeof report.evidenceReference !== 'string'
    || !report.evidenceReference.trim()) {
    blockers.push('review-incomplete');
  }
  if (report.placeId !== guide.placeId
    || report.coordinateSystem !== 'gcj02'
    || guide.destination.coordinateSystem !== 'gcj02'
    || !coordinatesMatch(report.destination, guide.destination)) {
    blockers.push('coordinate-mismatch');
  }
  const runs = Array.isArray(report.deviceRuns) ? report.deviceRuns : [];
  const runIds = runs.map((run) => run && run.id);
  if (new Set(runIds).size !== runIds.length
    || !REQUIRED_PLATFORMS.every((platform) => runs.some((run) => run && run.platform === platform))
    || !runs.every(isValidDeviceRun)) {
    blockers.push('device-regression');
  }
  const fallbackChecks = report.fallbackChecks && typeof report.fallbackChecks === 'object'
    ? report.fallbackChecks
    : {};
  if (!REQUIRED_FALLBACKS.every((key) => fallbackChecks[key] === true)) {
    blockers.push('fallback-regression');
  }
  return {
    valid: blockers.length === 0,
    blockers: [...new Set(blockers)]
  };
}

module.exports = {
  REQUIRED_FALLBACKS,
  REQUIRED_PLATFORMS,
  REQUIRED_SCENARIOS,
  validateFieldReport
};
