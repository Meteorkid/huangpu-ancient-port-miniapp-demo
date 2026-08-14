const contentService = require('../../services/content-service');
const localStateService = require('../../services/local-state-service');
const navigationService = require('../../services/app-shell-navigation-service');

Page({
  data: {
    language: localStateService.getLanguage(),
    audienceMode: localStateService.getAudienceMode(),
    reducedMotion: localStateService.getReducedMotion(),
    audiences: [],
    favoriteItems: [],
    completedTasks: [],
    labels: {}
  },

  onShow() {
    this.syncPreferences();
  },

  onLanguageChange(event) {
    const language = event.detail.language;
    if (!localStateService.saveLanguage(language)) {
      return;
    }

    navigationService.applyNavigationLanguage(language, 'profile');
    this.setData({ language }, () => this.renderPage());
  },

  onAudienceChange(event) {
    const audienceMode = event.detail.mode;
    if (!localStateService.saveAudienceMode(audienceMode)) {
      return;
    }

    this.setData({ audienceMode }, () => this.renderPage());
  },

  toggleReducedMotion() {
    const reducedMotion = !this.data.reducedMotion;
    if (!localStateService.saveReducedMotion(reducedMotion)) {
      return;
    }

    this.setData({ reducedMotion }, () => this.renderPage());
  },

  syncPreferences() {
    const language = localStateService.getLanguage();
    const audienceMode = localStateService.getAudienceMode();
    const reducedMotion = localStateService.getReducedMotion();
    navigationService.applyNavigationLanguage(language, 'profile');
    this.setData({ language, audienceMode, reducedMotion }, () => this.renderPage());
  },

  renderPage() {
    const { language } = this.data;
    this.setData(contentService.getProfilePage(language, {
      audienceMode: this.data.audienceMode,
      completedIds: localStateService.getCompletedTaskIds(),
      favoriteIds: localStateService.getFavoriteIds(),
      reducedMotion: this.data.reducedMotion
    }));
  },

  goExplore() {
    wx.switchTab({ url: '/pages/explore/index' });
  },

  goStudy() {
    wx.switchTab({ url: '/pages/study/index' });
  },

  clearDemoState() {
    const { labels } = this.data;
    wx.showModal({
      title: labels.clearTitle,
      content: labels.clearContent,
      confirmText: labels.clearConfirm,
      cancelText: labels.cancel,
      success: (result) => {
        if (!result.confirm) {
          return;
        }

        if (!localStateService.clearDemoState()) {
          wx.showToast({
            title: labels.clearFailed,
            icon: 'none'
          });
          return;
        }

        this.renderPage();
        wx.showToast({
          title: labels.cleared,
          icon: 'none'
        });
      }
    });
  },

  copyIcpLink() {
    wx.setClipboardData({
      data: 'https://beian.miit.gov.cn',
      success: () => {
        wx.showToast({ title: this.data.labels.icpCopied, icon: 'none' });
      }
    });
  }
});
