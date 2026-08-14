const landmarkPageContentService = require('../../services/landmark-page-content-service');
const landmarkNavigationService = require('../../services/landmark-navigation-service');
const localStateService = require('../../services/local-state-service');
const navigationService = require('../../services/app-shell-navigation-service');
const routeService = require('../../services/route-service');
const { createNavigationSensor } = require('../../services/wechat-navigation-sensor-service');

const ID_PATTERN = /^[a-z0-9-]{1,80}$/;

function getSafeId(value) {
  const id = typeof value === 'string' ? value.trim() : '';
  return ID_PATTERN.test(id) ? id : '';
}

function getSafeOptions(options = {}) {
  return {
    placeId: getSafeId(options.placeId),
    routeId: getSafeId(options.routeId),
    checkpointId: getSafeId(options.checkpointId)
  };
}

Page({
  data: {
    language: localStateService.getLanguage(),
    reducedMotion: localStateService.getReducedMotion(),
    placeId: '',
    routeId: '',
    checkpointId: '',
    place: null,
    landmarkGuide: null,
    model: null,
    destination: null,
    labels: {},
    navigation: {},
    phase: 'idle',
    routeContext: {
      connected: false,
      confirmable: false,
      reached: false
    }
  },

  onLoad(options) {
    const safeOptions = getSafeOptions(options);
    this.sensor = createNavigationSensor();
    this.navigationVersion = 0;
    this.currentLocation = null;
    this.compassSamples = [];
    this.guidance = null;
    this.errorCode = '';
    this.isUnloaded = false;
    this.locationExpiryTimer = null;
    this.setData({
      ...safeOptions,
      language: localStateService.getLanguage(),
      reducedMotion: localStateService.getReducedMotion()
    }, () => this.renderPage());
  },

  onShow() {
    const language = localStateService.getLanguage();
    const reducedMotion = localStateService.getReducedMotion();
    navigationService.applyNavigationLanguage(language, 'landmark');
    this.setData({ language, reducedMotion }, () => this.renderPage());
  },

  onHide() {
    if (this.currentLocation || ['loading', 'active'].includes(this.data.phase)) {
      this.clearSensors('paused');
    }
  },

  onUnload() {
    this.isUnloaded = true;
    this.clearSensors('idle', false);
  },

  onLanguageChange(event) {
    const language = event.detail.language;
    if (!localStateService.saveLanguage(language)) {
      return;
    }
    navigationService.applyNavigationLanguage(language, 'landmark');
    this.setData({ language }, () => this.renderPage());
  },

  getRouteContext() {
    const { routeId, checkpointId, placeId } = this.data;
    if (!routeId || !checkpointId) {
      return { connected: false, confirmable: false, reached: false };
    }

    const route = routeService.getRouteById(routeId, this.data.language);
    const checkpoint = route
      ? route.steps.find((item) => item.id === checkpointId && item.heritageId === placeId)
      : null;
    const progress = checkpoint ? routeService.getRouteProgress(routeId) : null;
    if (!checkpoint || !progress) {
      return { connected: false, confirmable: false, reached: false };
    }

    return {
      connected: true,
      confirmable: progress.nextCheckpointId === checkpointId,
      reached: progress.reachedCheckpointIds.includes(checkpointId)
    };
  },

  renderPage() {
    const { placeId, language, phase } = this.data;
    const page = landmarkPageContentService.getLandmarkGuidePage(placeId, language);
    const effectivePhase = page.destination && page.destination.navigationReady
      ? (phase === 'blocked' ? 'idle' : phase)
      : 'blocked';
    const navigation = landmarkPageContentService.getLandmarkNavigationView({
      phase: effectivePhase,
      guidance: this.guidance,
      errorCode: this.errorCode
    }, language);

    navigationService.applyNavigationLanguage(language, 'landmark');
    this.setData({
      ...page,
      phase: effectivePhase,
      navigation,
      routeContext: this.getRouteContext()
    });
  },

  syncNavigation(phase, errorCode = '') {
    this.errorCode = errorCode;
    const navigation = landmarkPageContentService.getLandmarkNavigationView({
      phase,
      guidance: this.guidance,
      errorCode
    }, this.data.language);
    this.setData({ phase, navigation });
  },

  clearSensors(nextPhase = 'paused', updateView = true) {
    this.navigationVersion += 1;
    if (this.sensor) {
      this.sensor.stop();
    }
    if (this.locationExpiryTimer) {
      clearTimeout(this.locationExpiryTimer);
      this.locationExpiryTimer = null;
    }
    this.currentLocation = null;
    this.compassSamples = [];
    this.guidance = null;
    this.errorCode = '';
    if (updateView) {
      this.syncNavigation(nextPhase);
    }
  },

  scheduleLocationExpiry(requestVersion) {
    if (this.locationExpiryTimer) {
      clearTimeout(this.locationExpiryTimer);
    }
    const expiresAt = this.currentLocation.timestamp
      + landmarkNavigationService.LOCATION_FIX_MAX_AGE_MS
      + 50;
    const delay = Math.max(0, expiresAt - Date.now());
    this.locationExpiryTimer = setTimeout(() => {
      this.locationExpiryTimer = null;
      if (requestVersion !== this.navigationVersion || !this.currentLocation) {
        return;
      }
      this.guidance = landmarkNavigationService.buildGuidance({
        destination: this.data.destination,
        location: this.currentLocation,
        compassSamples: this.compassSamples
      });
      const phase = this.data.phase === 'error' ? 'error' : 'active';
      this.syncNavigation(phase, this.errorCode);
    }, delay);
  },

  async startNavigation() {
    if (!this.data.destination || !this.data.destination.navigationReady || !this.sensor) {
      return;
    }

    this.clearSensors('loading');
    const requestVersion = this.navigationVersion;

    try {
      const location = await this.sensor.getLocationOnce();
      if (requestVersion !== this.navigationVersion || this.isUnloaded) {
        return;
      }
      this.currentLocation = location;
      this.guidance = landmarkNavigationService.buildGuidance({
        destination: this.data.destination,
        location: this.currentLocation,
        compassSamples: this.compassSamples
      });
      this.scheduleLocationExpiry(requestVersion);
      this.syncNavigation('active');

      await this.sensor.startCompass((sample) => {
        if (requestVersion !== this.navigationVersion) {
          return;
        }
        this.compassSamples = [...this.compassSamples.slice(-7), sample];
        this.guidance = landmarkNavigationService.buildGuidance({
          destination: this.data.destination,
          location: this.currentLocation,
          compassSamples: this.compassSamples
        });
        this.syncNavigation('active');
      });
    } catch (error) {
      if (requestVersion !== this.navigationVersion || error.code === 'cancelled') {
        return;
      }
      const code = typeof error.code === 'string' ? error.code : 'location-unavailable';
      this.syncNavigation('error', code);
    }
  },

  stopNavigation() {
    this.clearSensors('paused');
  },

  async openSettings() {
    if (!this.sensor) {
      return;
    }
    try {
      const result = await this.sensor.openSettings();
      if (!this.isUnloaded && result.authSetting && result.authSetting['scope.userLocation']) {
        this.startNavigation();
      }
    } catch (error) {
      if (this.isUnloaded) {
        return;
      }
      this.syncNavigation('error', error.code || 'settings-unavailable');
    }
  },

  confirmArrival() {
    const { routeContext, routeId, checkpointId, labels } = this.data;
    if (!routeContext.connected || routeContext.reached) {
      return;
    }
    if (!routeContext.confirmable) {
      wx.showToast({ title: labels.routeConfirmUnavailable, icon: 'none' });
      return;
    }

    const result = routeService.markCheckpointArrived(routeId, checkpointId);
    if (!result.saved) {
      wx.showToast({ title: labels.saveFailed, icon: 'none' });
      return;
    }

    this.clearSensors('idle');
    this.renderPage();
    wx.showToast({
      title: result.progress.completed ? labels.routeCompleted : labels.routeArrived,
      icon: 'none'
    });
  },

  backToExplore() {
    wx.switchTab({ url: '/pages/explore/index' });
  }
});
