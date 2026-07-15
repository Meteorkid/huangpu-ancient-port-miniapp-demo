const contentService = require('../../services/content-service');
const localStateService = require('../../services/local-state-service');

Page({
  data: {
    language: 'zh',
    studyPage: null
  },

  onLoad() {
    this.renderPage();
  },

  onShow() {
    this.renderPage();
  },

  onLanguageChange(event) {
    this.setData({ language: event.detail.language }, () => this.renderPage());
  },

  renderPage() {
    const completedIds = localStateService.getCompletedTaskIds();
    this.setData({
      studyPage: contentService.getStudyPage(this.data.language, completedIds)
    });
  },

  onToggleTask(event) {
    const result = localStateService.toggleTaskCompleted(event.detail.id);
    if (!result.saved) {
      wx.showToast({
        title: this.data.language === 'en' ? 'Unable to save right now' : '暂时无法保存',
        icon: 'none'
      });
      return;
    }

    this.renderPage();
  }
});
