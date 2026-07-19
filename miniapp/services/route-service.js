const routes = require('../data/routes');
const localStateService = require('./local-state-service');
const { getLocalized } = require('../utils/i18n');

const VALID_LANGUAGES = ['zh', 'en'];
const VALID_AUDIENCE_MODES = ['visitor', 'study', 'international'];

const audienceLabels = {
  visitor: { zh: '普通游客', en: 'Visitors' },
  study: { zh: '中小学生', en: 'School learners' },
  international: { zh: '留学生', en: 'International students' }
};

const recommendationDuration = {
  visitor: 30,
  study: 60,
  international: 90
};

const actionLabels = {
  start: { zh: '开始路线', en: 'Start route' },
  arrive: { zh: '手动确认到达', en: 'Mark as arrived' }
};

function normalizeLanguage(language) {
  return VALID_LANGUAGES.includes(language) ? language : 'zh';
}

function normalizeAudienceMode(audienceMode) {
  return VALID_AUDIENCE_MODES.includes(audienceMode) ? audienceMode : 'visitor';
}

function formatDistance(distanceMeters, language) {
  if (!Number.isFinite(distanceMeters) || distanceMeters < 0) {
    return '';
  }

  if (distanceMeters < 1000) {
    return language === 'en' ? `${distanceMeters} m` : `${distanceMeters} 米`;
  }

  const distanceKilometers = Number((distanceMeters / 1000).toFixed(1));
  return language === 'en'
    ? `${distanceKilometers} km`
    : `${distanceKilometers} 公里`;
}

function localizeCheckpoint(checkpoint, language, index) {
  return {
    id: checkpoint.id,
    index: index + 1,
    sequence: index + 1,
    heritageId: checkpoint.heritageId,
    title: getLocalized(checkpoint.title, language),
    description: getLocalized(checkpoint.description, language),
    landmark: getLocalized(checkpoint.landmark, language),
    arrivalHint: getLocalized(checkpoint.arrivalHint, language),
    actionText: getLocalized(actionLabels.arrive, language)
  };
}

function localizeRoute(route, language) {
  if (!route) {
    return null;
  }

  const safeLanguage = normalizeLanguage(language);
  const audienceModes = (route.audienceModes || [])
    .filter((audienceMode) => VALID_AUDIENCE_MODES.includes(audienceMode));

  return {
    id: route.id,
    title: getLocalized(route.title, safeLanguage),
    summary: getLocalized(route.summary, safeLanguage),
    audienceModes,
    audiences: audienceModes.map((id) => ({
      id,
      label: getLocalized(audienceLabels[id], safeLanguage)
    })),
    themeId: route.themeId,
    theme: getLocalized(route.theme, safeLanguage),
    durationMinutes: route.durationMinutes,
    duration: getLocalized(route.duration, safeLanguage),
    distanceMeters: route.distanceMeters,
    distanceText: formatDistance(route.distanceMeters, safeLanguage),
    checkpointCount: route.steps.length,
    steps: route.steps.map((checkpoint, index) => localizeCheckpoint(checkpoint, safeLanguage, index)),
    actionText: getLocalized(actionLabels.start, safeLanguage)
  };
}

function listRoutes(language = 'zh') {
  return routes.map((route) => localizeRoute(route, language));
}

function getRouteById(routeId, language = 'zh') {
  if (typeof routeId !== 'string' || routeId.length === 0) {
    return null;
  }

  return localizeRoute(routes.find((route) => route.id === routeId), language);
}

function getRecommendedRoute(audienceMode = 'visitor', language = 'zh') {
  const safeAudienceMode = normalizeAudienceMode(audienceMode);
  const durationMinutes = recommendationDuration[safeAudienceMode];
  const route = routes.find((item) => item.durationMinutes === durationMinutes);

  return localizeRoute(route, language);
}

function getValidReachedCheckpointIds(route) {
  const storedIds = localStateService.getRouteCheckpointIds(route.id);
  const reachedIds = [];

  for (let index = 0; index < route.steps.length; index += 1) {
    if (storedIds[index] !== route.steps[index].id) {
      break;
    }
    reachedIds.push(route.steps[index].id);
  }

  return reachedIds;
}

function buildRouteProgress(route) {
  const reachedCheckpointIds = getValidReachedCheckpointIds(route);
  const reachedCount = reachedCheckpointIds.length;
  const totalCount = route.steps.length;
  const nextCheckpoint = route.steps[reachedCount] || null;

  return {
    routeId: route.id,
    reachedCheckpointIds,
    reachedCount,
    totalCount,
    nextCheckpointId: nextCheckpoint ? nextCheckpoint.id : '',
    completed: totalCount > 0 && reachedCount === totalCount
  };
}

function getRouteProgress(routeId) {
  const route = routes.find((item) => item.id === routeId);
  return route ? buildRouteProgress(route) : null;
}

function markCheckpointArrived(routeId, checkpointId) {
  const route = routes.find((item) => item.id === routeId);
  if (!route) {
    return {
      saved: false,
      status: 'invalid-route',
      progress: null
    };
  }

  const checkpoint = route.steps.find((item) => item.id === checkpointId);
  const progress = buildRouteProgress(route);
  if (!checkpoint) {
    return {
      saved: false,
      status: 'invalid-checkpoint',
      progress
    };
  }

  if (progress.reachedCheckpointIds.includes(checkpointId)) {
    return {
      saved: true,
      status: 'already-arrived',
      progress
    };
  }

  if (progress.nextCheckpointId !== checkpointId) {
    return {
      saved: false,
      status: 'out-of-order',
      progress
    };
  }

  const reachedCheckpointIds = [...progress.reachedCheckpointIds, checkpointId];
  const saved = localStateService.saveRouteCheckpointIds(routeId, reachedCheckpointIds);

  return {
    saved,
    status: saved ? 'arrived' : 'save-failed',
    progress: saved ? buildRouteProgress(route) : progress
  };
}

function resetRouteProgress(routeId) {
  if (!routes.some((route) => route.id === routeId)) {
    return false;
  }

  return localStateService.clearRouteProgress(routeId);
}

module.exports = {
  getRecommendedRoute,
  getRouteById,
  getRouteProgress,
  listRoutes,
  markCheckpointArrived,
  resetRouteProgress
};
