const contentService = require('../../services/content-service');
const localStateService = require('../../services/local-state-service');
const navigationService = require('../../services/app-shell-navigation-service');

Page({
  data: {
    language: localStateService.getLanguage(),
    audienceMode: localStateService.getAudienceMode(),
    reducedMotion: localStateService.getReducedMotion(),
    hero: null,
    audiences: [],
    activeAudience: null,
    audiencePromptTitle: '',
    audiencePromptSubtitle: '',
    quickActions: [],
    featured: [],
    route: null,
    featuredTitle: '',
    featuredSubtitle: '',
    featuredActionText: '',
    routeTitle: '',
    notice: ''
  },

  onLoad() {
    this.setData({
      language: localStateService.getLanguage(),
      audienceMode: localStateService.getAudienceMode(),
      reducedMotion: localStateService.getReducedMotion()
    }, () => this.renderPage());
  },

  onShow() {
    this.syncPreferences();
  },

  onLanguageChange(event) {
    const language = event.detail.language;
    if (!localStateService.saveLanguage(language)) {
      return;
    }

    navigationService.applyNavigationLanguage(language, 'home');
    this.setData({ language }, () => this.renderPage());
  },

  onAudienceChange(event) {
    const audienceMode = event.detail.mode;
    if (!localStateService.saveAudienceMode(audienceMode)) {
      return;
    }

    this.setData({ audienceMode }, () => this.renderPage());
  },

  syncPreferences() {
    const language = localStateService.getLanguage();
    const audienceMode = localStateService.getAudienceMode();
    const reducedMotion = localStateService.getReducedMotion();
    navigationService.applyNavigationLanguage(language, 'home');

    if (language !== this.data.language || audienceMode !== this.data.audienceMode || reducedMotion !== this.data.reducedMotion) {
      this.setData({ language, audienceMode, reducedMotion }, () => this.renderPage());
    }
  },

  renderPage() {
    const content = contentService.getHomeContent(this.data.language, this.data.audienceMode);
    this.setData(content);
  },

  onQuickAction(event) {
    const action = event.currentTarget.dataset.action;
    const destinations = {
      explore: () => wx.switchTab({ url: '/pages/explore/index' }),
      guide: () => wx.switchTab({ url: '/pages/guide/index' }),
      study: () => wx.switchTab({ url: '/pages/study/index' }),
      stories: () => wx.navigateTo({ url: '/pages/stories/index' })
    };

    if (destinations[action]) {
      destinations[action]();
    }
  },

  openExplore() {
    wx.switchTab({ url: '/pages/explore/index' });
  },

  openRoute(event) {
    const routeId = event.detail.id;
    if (this.data.route && routeId === this.data.route.id) {
      wx.navigateTo({ url: `/pages/route-detail/index?id=${routeId}` });
    }
  }
});
