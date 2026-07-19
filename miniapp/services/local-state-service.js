const FAVORITES_KEY = 'huangpu-favorite-ids';
const COMPLETED_TASKS_KEY = 'huangpu-completed-task-ids';
const LANGUAGE_KEY = 'huangpu-language';
const AUDIENCE_MODE_KEY = 'huangpu-audience-mode';
const REDUCED_MOTION_KEY = 'huangpu-reduced-motion';
const ROUTE_PROGRESS_KEY = 'huangpu-route-progress';

const VALID_LANGUAGES = ['zh', 'en'];
const VALID_AUDIENCE_MODES = ['visitor', 'study', 'international'];
const ROUTE_PROGRESS_VERSION = 1;
const MAX_STORED_IDS = 200;
const MAX_STORED_ROUTES = 50;

function isValidStorageId(value) {
  return typeof value === 'string'
    && /^[A-Za-z0-9][A-Za-z0-9_-]{0,99}$/.test(value);
}

function isPlainObject(value) {
  return Boolean(value)
    && typeof value === 'object'
    && !Array.isArray(value);
}

function sanitizeCheckpointIds(value) {
  const ids = Array.isArray(value)
    ? value
    : (isPlainObject(value) ? value.reachedCheckpointIds : []);

  if (!Array.isArray(ids)) {
    return [];
  }

  const result = [];
  const seenIds = new Set();
  for (const id of ids) {
    if (result.length >= MAX_STORED_IDS) {
      break;
    }
    if (isValidStorageId(id) && !seenIds.has(id)) {
      seenIds.add(id);
      result.push(id);
    }
  }
  return result;
}

function sanitizeRouteProgressState(value) {
  if (!isPlainObject(value)) {
    return {};
  }

  if (Object.prototype.hasOwnProperty.call(value, 'version')
    && value.version !== ROUTE_PROGRESS_VERSION) {
    return {};
  }

  const routeEntries = isPlainObject(value.routes)
    ? value.routes
    : (isPlainObject(value.progressByRoute) ? value.progressByRoute : value);

  const result = {};
  for (const routeId of Object.keys(routeEntries)) {
    if (Object.keys(result).length >= MAX_STORED_ROUTES) {
      break;
    }
    if (!isValidStorageId(routeId)) {
      continue;
    }

    const checkpointIds = sanitizeCheckpointIds(routeEntries[routeId]);
    if (checkpointIds.length > 0) {
      result[routeId] = checkpointIds;
    }
  }
  return result;
}

function readRouteProgressState() {
  try {
    return sanitizeRouteProgressState(wx.getStorageSync(ROUTE_PROGRESS_KEY));
  } catch (error) {
    return {};
  }
}

function writeRouteProgressState(routes) {
  try {
    wx.setStorageSync(ROUTE_PROGRESS_KEY, {
      version: ROUTE_PROGRESS_VERSION,
      routes
    });
    return true;
  } catch (error) {
    return false;
  }
}

function getPreference(key, allowedValues, fallbackValue) {
  try {
    const value = wx.getStorageSync(key);
    return allowedValues.includes(value) ? value : fallbackValue;
  } catch (error) {
    return fallbackValue;
  }
}

function savePreference(key, value, allowedValues) {
  if (!allowedValues.includes(value)) {
    return false;
  }

  try {
    wx.setStorageSync(key, value);
    return true;
  } catch (error) {
    return false;
  }
}

function getIds(key) {
  try {
    const ids = wx.getStorageSync(key);
    if (!Array.isArray(ids)) {
      return [];
    }

    const result = [];
    const seenIds = new Set();
    for (const id of ids) {
      if (result.length >= MAX_STORED_IDS) {
        break;
      }
      if (isValidStorageId(id) && !seenIds.has(id)) {
        seenIds.add(id);
        result.push(id);
      }
    }
    return result;
  } catch (error) {
    return [];
  }
}

function saveIds(key, ids) {
  if (!Array.isArray(ids) || ids.length > MAX_STORED_IDS) {
    return false;
  }

  const sanitizedIds = ids.filter((id, index) => isValidStorageId(id) && ids.indexOf(id) === index);
  if (sanitizedIds.length !== ids.length) {
    return false;
  }

  try {
    wx.setStorageSync(key, sanitizedIds);
    return true;
  } catch (error) {
    return false;
  }
}

function toggleId(key, id) {
  if (!isValidStorageId(id)) {
    return { saved: false, active: false, ids: getIds(key) };
  }

  const currentIds = getIds(key);
  const exists = currentIds.includes(id);
  const nextIds = exists
    ? currentIds.filter((currentId) => currentId !== id)
    : [...currentIds, id];

  return {
    saved: saveIds(key, nextIds),
    active: !exists,
    ids: nextIds
  };
}

function getFavoriteIds() {
  return getIds(FAVORITES_KEY);
}

function toggleFavorite(id) {
  return toggleId(FAVORITES_KEY, id);
}

function getCompletedTaskIds() {
  return getIds(COMPLETED_TASKS_KEY);
}

function toggleTaskCompleted(id) {
  return toggleId(COMPLETED_TASKS_KEY, id);
}

function getLanguage() {
  return getPreference(LANGUAGE_KEY, VALID_LANGUAGES, 'zh');
}

function saveLanguage(language) {
  return savePreference(LANGUAGE_KEY, language, VALID_LANGUAGES);
}

function getAudienceMode() {
  return getPreference(AUDIENCE_MODE_KEY, VALID_AUDIENCE_MODES, 'visitor');
}

function saveAudienceMode(audienceMode) {
  return savePreference(AUDIENCE_MODE_KEY, audienceMode, VALID_AUDIENCE_MODES);
}

function getReducedMotion() {
  try {
    return wx.getStorageSync(REDUCED_MOTION_KEY) === true;
  } catch (error) {
    return false;
  }
}

function saveReducedMotion(reducedMotion) {
  if (typeof reducedMotion !== 'boolean') {
    return false;
  }

  try {
    wx.setStorageSync(REDUCED_MOTION_KEY, reducedMotion);
    return true;
  } catch (error) {
    return false;
  }
}

function getRouteCheckpointIds(routeId) {
  if (!isValidStorageId(routeId)) {
    return [];
  }

  const routes = readRouteProgressState();
  return routes[routeId] ? [...routes[routeId]] : [];
}

function saveRouteCheckpointIds(routeId, checkpointIds) {
  if (!isValidStorageId(routeId) || !Array.isArray(checkpointIds)) {
    return false;
  }

  const sanitizedIds = sanitizeCheckpointIds(checkpointIds);
  if (sanitizedIds.length !== checkpointIds.length) {
    return false;
  }

  const routes = readRouteProgressState();
  if (sanitizedIds.length === 0) {
    delete routes[routeId];
  } else {
    routes[routeId] = sanitizedIds;
  }

  return writeRouteProgressState(routes);
}

function clearRouteProgress(routeId) {
  if (!isValidStorageId(routeId)) {
    return false;
  }

  const routes = readRouteProgressState();
  delete routes[routeId];
  return writeRouteProgressState(routes);
}

function clearDemoState() {
  try {
    wx.removeStorageSync(FAVORITES_KEY);
    wx.removeStorageSync(COMPLETED_TASKS_KEY);
    wx.removeStorageSync(ROUTE_PROGRESS_KEY);
    return true;
  } catch (error) {
    return false;
  }
}

module.exports = {
  clearDemoState,
  clearRouteProgress,
  getAudienceMode,
  getCompletedTaskIds,
  getFavoriteIds,
  getLanguage,
  getReducedMotion,
  getRouteCheckpointIds,
  saveAudienceMode,
  saveLanguage,
  saveReducedMotion,
  saveRouteCheckpointIds,
  toggleFavorite,
  toggleTaskCompleted
};
