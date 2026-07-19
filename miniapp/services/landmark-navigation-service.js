const EARTH_RADIUS_METERS = 6371008.8;
const MAX_FIX_AGE_MS = 15000;
const PRECISE_ACCURACY_METERS = 20;
const MAX_USABLE_ACCURACY_METERS = 60;
const MIN_DIRECTION_DISTANCE_METERS = 40;
const MAX_SITE_DISTANCE_METERS = 3000;
const MIN_COMPASS_SAMPLES = 5;
const MAX_COMPASS_DEVIATION_DEGREES = 20;
const MAX_COMPASS_SAMPLE_AGE_MS = 3000;

function toRadians(degrees) {
  return degrees * (Math.PI / 180);
}

function toDegrees(radians) {
  return radians * (180 / Math.PI);
}

function normalizeDegrees(degrees) {
  if (!Number.isFinite(degrees)) {
    return null;
  }
  return ((degrees % 360) + 360) % 360;
}

function normalizeSignedAngle(degrees) {
  const normalized = normalizeDegrees(degrees);
  if (normalized === null) {
    return null;
  }
  return normalized > 180 ? normalized - 360 : normalized;
}

function isValidCoordinate(coordinate) {
  return Boolean(
    coordinate
    && Number.isFinite(coordinate.latitude)
    && coordinate.latitude >= -90
    && coordinate.latitude <= 90
    && Number.isFinite(coordinate.longitude)
    && coordinate.longitude >= -180
    && coordinate.longitude <= 180
  );
}

function calculateDistanceMeters(origin, destination) {
  if (!isValidCoordinate(origin) || !isValidCoordinate(destination)) {
    return null;
  }

  const latitudeDelta = toRadians(destination.latitude - origin.latitude);
  const longitudeDelta = toRadians(destination.longitude - origin.longitude);
  const originLatitude = toRadians(origin.latitude);
  const destinationLatitude = toRadians(destination.latitude);
  const haversine = Math.sin(latitudeDelta / 2) ** 2
    + Math.cos(originLatitude) * Math.cos(destinationLatitude)
      * Math.sin(longitudeDelta / 2) ** 2;
  const centralAngle = 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));

  return EARTH_RADIUS_METERS * centralAngle;
}

function calculateBearingDegrees(origin, destination) {
  if (!isValidCoordinate(origin) || !isValidCoordinate(destination)) {
    return null;
  }

  const originLatitude = toRadians(origin.latitude);
  const destinationLatitude = toRadians(destination.latitude);
  const longitudeDelta = toRadians(destination.longitude - origin.longitude);
  const y = Math.sin(longitudeDelta) * Math.cos(destinationLatitude);
  const x = Math.cos(originLatitude) * Math.sin(destinationLatitude)
    - Math.sin(originLatitude) * Math.cos(destinationLatitude) * Math.cos(longitudeDelta);

  return normalizeDegrees(toDegrees(Math.atan2(y, x)));
}

function getLocationQuality(location, now) {
  if (!isValidCoordinate(location)
    || !Number.isFinite(location.accuracy)
    || location.accuracy < 0
    || !Number.isFinite(location.timestamp)
    || location.timestamp <= 0) {
    return 'invalid';
  }

  const age = now - location.timestamp;
  if (!Number.isFinite(age) || age < 0 || age > MAX_FIX_AGE_MS) {
    return 'stale';
  }
  if (location.accuracy <= PRECISE_ACCURACY_METERS) {
    return 'precise';
  }
  if (location.accuracy <= MAX_USABLE_ACCURACY_METERS) {
    return 'approximate';
  }
  return 'poor';
}

function isReliableCompassAccuracy(accuracy) {
  return typeof accuracy === 'string' && (accuracy === 'high' || accuracy === 'medium');
}

function getAngularDifference(first, second) {
  return Math.abs(normalizeSignedAngle(first - second));
}

function assessCompassSamples(samples = [], now = Date.now()) {
  const recentSamples = samples
    .filter((sample) => sample
      && normalizeDegrees(sample.direction) !== null
      && Number.isFinite(sample.timestamp)
      && sample.timestamp > 0
      && now - sample.timestamp >= 0
      && now - sample.timestamp <= MAX_COMPASS_SAMPLE_AGE_MS)
    .slice(-8);
  const latest = recentSamples[recentSamples.length - 1];

  if (!latest) {
    return { quality: 'missing', heading: null, maxDeviation: null };
  }
  if (recentSamples.length < MIN_COMPASS_SAMPLES) {
    return { quality: 'warming', heading: normalizeDegrees(latest.direction), maxDeviation: null };
  }
  if (!recentSamples.slice(-MIN_COMPASS_SAMPLES)
    .every((sample) => isReliableCompassAccuracy(sample.accuracy))) {
    return { quality: 'unreliable', heading: normalizeDegrees(latest.direction), maxDeviation: null };
  }

  const stableWindow = recentSamples.slice(-MIN_COMPASS_SAMPLES);
  const vector = stableWindow.reduce((result, sample) => {
    const radians = toRadians(sample.direction);
    return {
      x: result.x + Math.cos(radians),
      y: result.y + Math.sin(radians)
    };
  }, { x: 0, y: 0 });
  const meanDirection = normalizeDegrees(toDegrees(Math.atan2(vector.y, vector.x)));
  const maxDeviation = Math.max(...stableWindow.map(
    (sample) => getAngularDifference(sample.direction, meanDirection)
  ));

  return {
    quality: maxDeviation <= MAX_COMPASS_DEVIATION_DEGREES ? 'stable' : 'unstable',
    heading: meanDirection,
    maxDeviation
  };
}

function getDirectionBucket(relativeDirection) {
  if (!Number.isFinite(relativeDirection)) {
    return '';
  }
  const absolute = Math.abs(relativeDirection);
  if (absolute <= 22.5) {
    return 'ahead';
  }
  if (absolute >= 157.5) {
    return 'behind';
  }
  if (relativeDirection > 0) {
    return absolute <= 67.5 ? 'slight-right' : 'right';
  }
  return absolute <= 67.5 ? 'slight-left' : 'left';
}

function buildGuidance({ destination, location, compassSamples = [], now = Date.now() } = {}) {
  const locationQuality = getLocationQuality(location, now);
  const compass = assessCompassSamples(compassSamples, now);
  const destinationValid = isValidCoordinate(destination);
  const navigationReady = destinationValid
    && destination.coordinateSystem === 'gcj02'
    && destination.verificationStatus === 'field-verified'
    && destination.navigationReady === true;
  const canCalculateDistance = navigationReady
    && !['invalid', 'stale'].includes(locationQuality);
  const distanceMeters = canCalculateDistance
    ? calculateDistanceMeters(location, destination)
    : null;
  const distanceAvailable = Number.isFinite(distanceMeters)
    && locationQuality !== 'poor'
    && distanceMeters <= MAX_SITE_DISTANCE_METERS;
  const targetBearing = distanceAvailable
    ? calculateBearingDegrees(location, destination)
    : null;

  let manualReason = '';
  if (!destinationValid) {
    manualReason = 'location-invalid';
  } else if (destination.coordinateSystem !== 'gcj02') {
    manualReason = 'coordinate-system-mismatch';
  } else if (destination.verificationStatus !== 'field-verified') {
    manualReason = 'field-unverified';
  } else if (destination.navigationReady !== true) {
    manualReason = 'navigation-not-ready';
  } else if (locationQuality === 'invalid') {
    manualReason = 'location-invalid';
  } else if (locationQuality === 'stale') {
    manualReason = 'location-stale';
  } else if (locationQuality === 'poor') {
    manualReason = 'location-poor';
  } else if (distanceMeters > MAX_SITE_DISTANCE_METERS) {
    manualReason = 'outside-site';
  } else if (locationQuality === 'approximate') {
    manualReason = 'location-approximate';
  } else if (distanceMeters < Math.max(MIN_DIRECTION_DISTANCE_METERS, location.accuracy * 3)) {
    manualReason = 'target-nearby';
  } else if (compass.quality === 'missing') {
    manualReason = 'compass-missing';
  } else if (compass.quality === 'warming') {
    manualReason = 'compass-warming';
  } else if (compass.quality === 'unreliable') {
    manualReason = 'compass-unreliable';
  } else if (compass.quality === 'unstable') {
    manualReason = 'compass-unstable';
  }

  const directionMode = manualReason ? 'manual' : 'sector';
  const relativeDirection = directionMode === 'sector'
    ? normalizeSignedAngle(targetBearing - compass.heading)
    : null;

  return {
    locationQuality,
    compassQuality: compass.quality,
    heading: compass.heading,
    distanceAvailable,
    distanceMeters: distanceAvailable ? distanceMeters : null,
    targetBearing,
    directionMode,
    relativeDirection,
    directionBucket: getDirectionBucket(relativeDirection),
    manualReason,
    nearby: Number.isFinite(distanceMeters) && distanceMeters <= 20
  };
}

module.exports = {
  LOCATION_FIX_MAX_AGE_MS: MAX_FIX_AGE_MS,
  assessCompassSamples,
  buildGuidance,
  calculateBearingDegrees,
  calculateDistanceMeters,
  normalizeSignedAngle
};
