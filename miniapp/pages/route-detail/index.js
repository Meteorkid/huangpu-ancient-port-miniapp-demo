const contentService = require('../../services/content-service');
const localStateService = require('../../services/local-state-service');
const navigationService = require('../../services/app-shell-navigation-service');
const routeService = require('../../services/route-service');

const ROUTE_ID_PATTERN = /^[a-z0-9-]{1,80}$/;

function getSafeRouteId(options = {}) {
  const routeId = typeof options.id === 'string' ? options.id.trim() : '';
  return ROUTE_ID_PATTERN.test(routeId) ? routeId : '';
}

Page({
  data: {
    language: localStateService.getLanguage(),
    reducedMotion: localStateService.getReducedMotion(),
    routeId: '',
    route: null,
    progress: null,
    labels: {}
  },

  onLoad(options) {
    this.setData({
      routeId: getSafeRouteId(options),
      language: localStateService.getLanguage(),
      reducedMotion: localStateService.getReducedMotion()
    }, () => this.renderPage());
  },

  onShow() {
    const language = localStateService.getLanguage();
    const reducedMotion = localStateService.getReducedMotion();
    navigationService.applyNavigationLanguage(language, 'route');
    this.setData({ language, reducedMotion }, () => this.renderPage());
  },

  onLanguageChange(event) {
    const language = event.detail.language;
    if (!localStateService.saveLanguage(language)) {
      return;
    }

    this.setData({ language }, () => this.renderPage());
  },

  renderPage() {
    const { routeId, language } = this.data;
    navigationService.applyNavigationLanguage(language, 'route');
    this.setData(contentService.getRouteDetailPage(
      routeId,
      language,
      routeService.getRouteProgress(routeId)
    ));
  },

  confirmCheckpoint(event) {
    const checkpointId = event.currentTarget.dataset.id;
    const checkpoint = this.data.route
      ? this.data.route.steps.find((item) => item.id === checkpointId)
      : null;
    if (!checkpoint) {
      return;
    }

    if (!checkpoint.current) {
      wx.showToast({ title: this.data.labels.orderRequired, icon: 'none' });
      return;
    }

    const result = routeService.markCheckpointArrived(this.data.routeId, checkpointId);
    if (!result.saved) {
      wx.showToast({
        title: result.status === 'out-of-order'
          ? this.data.labels.orderRequired
          : this.data.labels.saveFailed,
        icon: 'none'
      });
      return;
    }

    this.renderPage();
    wx.showToast({
      title: result.progress.completed
        ? this.data.labels.completedToast
        : this.data.labels.arrivedToast,
      icon: 'none'
    });
  },

  openPlace(event) {
    const heritageId = event.currentTarget.dataset.heritageId;
    const checkpoint = this.data.route
      ? this.data.route.steps.find((item) => item.heritageId === heritageId)
      : null;
    if (checkpoint) {
      wx.navigateTo({ url: `/pages/heritage-detail/index?id=${heritageId}` });
    }
  },

  openLandmarkGuide(event) {
    const checkpointId = event.currentTarget.dataset.id;
    const checkpoint = this.data.route
      ? this.data.route.steps.find((item) => item.id === checkpointId)
      : null;
    if (!checkpoint || !checkpoint.current || !checkpoint.landmarkGuideAvailable) {
      return;
    }

    wx.navigateTo({
      url: `/pages/landmark-guide/index?placeId=${encodeURIComponent(checkpoint.heritageId)}&routeId=${encodeURIComponent(this.data.routeId)}&checkpointId=${encodeURIComponent(checkpoint.id)}`
    });
  },

  resetProgress() {
    const { labels, routeId } = this.data;
    wx.showModal({
      title: labels.resetTitle,
      content: labels.resetContent,
      confirmText: labels.resetConfirm,
      cancelText: labels.cancel,
      success: (result) => {
        if (!result.confirm) {
          return;
        }

        if (!routeService.resetRouteProgress(routeId)) {
          wx.showToast({ title: labels.resetFailed, icon: 'none' });
          return;
        }

        this.renderPage();
        wx.showToast({ title: labels.resetDone, icon: 'none' });
      }
    });
  },

  backToRoutes() {
    wx.switchTab({ url: '/pages/explore/index' });
  }
});
