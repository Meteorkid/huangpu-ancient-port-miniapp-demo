const contentService = require('../../services/content-service');
const localStateService = require('../../services/local-state-service');
const navigationService = require('../../services/app-shell-navigation-service');

Page({
  data: {
    language: localStateService.getLanguage(),
    reducedMotion: localStateService.getReducedMotion(),
    categories: [],
    activeCategory: 'all',
    viewMode: 'list',
    mapFailed: false,
    heritageList: [],
    map: {
      center: { longitude: 113.3952, latitude: 23.0925 },
      markers: []
    },
    routes: [],
    labels: {}
  },

  onLoad() {
    this.syncLanguage();
  },

  onShow() {
    this.syncLanguage();
  },

  onLanguageChange(event) {
    const language = event.detail.language;
    if (!localStateService.saveLanguage(language)) {
      return;
    }

    navigationService.applyNavigationLanguage(language, 'explore');
    this.setData({ language }, () => this.renderPage());
  },

  selectCategory(event) {
    const category = event.currentTarget.dataset.category;
    if (!this.data.categories.some((item) => item.id === category)) {
      return;
    }

    this.setData({ activeCategory: category }, () => this.renderPage());
  },

  selectView(event) {
    const viewMode = event.currentTarget.dataset.view;
    if (!['list', 'map'].includes(viewMode) || viewMode === this.data.viewMode) {
      return;
    }

    if (viewMode === 'map' && this.data.mapFailed) {
      wx.showToast({ title: this.data.labels.mapFailed, icon: 'none' });
      return;
    }

    this.setData({ viewMode });
  },

  onMapError() {
    this.setData({ mapFailed: true, viewMode: 'list' });
    wx.showToast({ title: this.data.labels.mapFailed, icon: 'none' });
  },

  openMapMarker(event) {
    const markerId = Number(event.detail.markerId);
    const marker = this.data.map.markers.find((item) => item.id === markerId);
    if (!marker) {
      return;
    }

    wx.navigateTo({ url: `/pages/heritage-detail/index?id=${marker.heritageId}` });
  },

  openRoute(event) {
    const routeId = event.detail.id;
    if (!this.data.routes.some((item) => item.id === routeId)) {
      return;
    }

    wx.navigateTo({ url: `/pages/route-detail/index?id=${routeId}` });
  },

  syncLanguage() {
    const language = localStateService.getLanguage();
    const reducedMotion = localStateService.getReducedMotion();
    navigationService.applyNavigationLanguage(language, 'explore');

    if (language === this.data.language && reducedMotion === this.data.reducedMotion && this.data.categories.length) {
      this.applyPendingFocus();
      return;
    }

    this.setData({ language, reducedMotion }, () => this.renderPage());
  },

  renderPage() {
    const { language, activeCategory } = this.data;
    this.setData(contentService.getExplorePage(language, activeCategory), () => this.applyPendingFocus());
  },

  applyPendingFocus() {
    const app = getApp();
    if (!app.globalData || app.globalData.pendingExploreFocus !== 'routes') {
      return;
    }

    app.globalData.pendingExploreFocus = '';
    wx.nextTick(() => wx.pageScrollTo({
      selector: '#route-section',
      duration: this.data.reducedMotion ? 0 : 260
    }));
  }
});
