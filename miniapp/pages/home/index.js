const contentService = require('../../services/content-service');

Page({
  data: {
    language: 'zh',
    hero: null,
    quickActions: [],
    featured: [],
    route: null,
    featuredTitle: '',
    featuredSubtitle: '',
    notice: ''
  },

  onLoad() {
    this.renderPage();
  },

  onLanguageChange(event) {
    this.setData({ language: event.detail.language }, () => this.renderPage());
  },

  renderPage() {
    const content = contentService.getHomeContent(this.data.language);
    this.setData(content);
  },

  onQuickAction(event) {
    const action = event.currentTarget.dataset.action;
    const destinations = {
      explore: () => wx.switchTab({ url: '/pages/explore/index' }),
      study: () => wx.switchTab({ url: '/pages/study/index' }),
      stories: () => wx.navigateTo({ url: '/pages/stories/index' })
    };

    if (destinations[action]) {
      destinations[action]();
    }
  },

  openExplore() {
    wx.switchTab({ url: '/pages/explore/index' });
  }
});
