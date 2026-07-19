const contentService = require('../../services/content-service');
const localStateService = require('../../services/local-state-service');
const navigationService = require('../../services/app-shell-navigation-service');

Page({
  data: {
    language: localStateService.getLanguage(),
    audienceMode: localStateService.getAudienceMode(),
    reducedMotion: localStateService.getReducedMotion(),
    studyPage: null
  },

  onShow() {
    this.syncLanguage();
  },

  onLanguageChange(event) {
    const language = event.detail.language;
    if (!localStateService.saveLanguage(language)) {
      return;
    }

    navigationService.applyNavigationLanguage(language, 'study');
    this.setData({ language }, () => this.renderPage());
  },

  syncLanguage() {
    const language = localStateService.getLanguage();
    const audienceMode = localStateService.getAudienceMode();
    const reducedMotion = localStateService.getReducedMotion();
    navigationService.applyNavigationLanguage(language, 'study');
    this.setData({ language, audienceMode, reducedMotion }, () => this.renderPage());
  },

  renderPage() {
    const completedIds = localStateService.getCompletedTaskIds();
    this.setData({
      studyPage: contentService.getStudyPage(this.data.language, completedIds, this.data.audienceMode)
    });
  },

  onToggleTask(event) {
    const result = localStateService.toggleTaskCompleted(event.detail.id);
    if (!result.saved) {
      wx.showToast({
        title: this.data.studyPage.saveFailed,
        icon: 'none'
      });
      return;
    }

    this.renderPage();
  }
});
