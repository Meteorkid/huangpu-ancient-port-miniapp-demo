const contentService = require('../../services/content-service');
const localStateService = require('../../services/local-state-service');

Page({
  data: {
    language: 'zh',
    favoriteItems: [],
    completedTasks: [],
    labels: {}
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
    const { language } = this.data;
    const completedIds = localStateService.getCompletedTaskIds();
    const isEnglish = language === 'en';
    const completedTasks = contentService
      .listStudyTasks(language, completedIds)
      .filter((task) => task.completed);

    this.setData({
      favoriteItems: contentService.getFavorites(localStateService.getFavoriteIds(), language),
      completedTasks,
      labels: {
        eyebrow: isEnglish ? 'YOUR PORT NOTEBOOK' : '你的古港手账',
        title: isEnglish ? 'My Notes' : '我的',
        subtitle: isEnglish
          ? 'Saved places and completed tasks stay on this device only.'
          : '这里保存你收藏的点位和完成的任务，仅存储在当前设备。',
        favorites: isEnglish ? 'Saved places' : '我的收藏',
        tasks: isEnglish ? 'Completed tasks' : '已完成任务',
        clear: isEnglish ? 'Clear demo data' : '清除演示数据',
        noFavoritesTitle: isEnglish ? 'No saved places yet' : '还没有收藏点位',
        noFavoritesDescription: isEnglish ? 'Open a heritage detail page and tap Save.' : '进入任意遗产详情页，点击“收藏”即可保存。',
        explore: isEnglish ? 'Explore heritage' : '去逛逛',
        noTasksTitle: isEnglish ? 'No task completed yet' : '还没有完成任务',
        noTasksDescription: isEnglish ? 'Complete a task on the Study page to collect it here.' : '完成研学页的一项任务后，它会出现在这里。',
        study: isEnglish ? 'Start a study walk' : '开始研学'
      }
    });
  },

  goExplore() {
    wx.switchTab({ url: '/pages/explore/index' });
  },

  goStudy() {
    wx.switchTab({ url: '/pages/study/index' });
  },

  clearDemoState() {
    const isEnglish = this.data.language === 'en';
    wx.showModal({
      title: isEnglish ? 'Clear demo data?' : '清除演示数据？',
      content: isEnglish ? 'Saved places and completed tasks on this device will be removed.' : '当前设备中的收藏点位和已完成任务将被清除。',
      confirmText: isEnglish ? 'Clear' : '清除',
      success: (result) => {
        if (!result.confirm) {
          return;
        }

        if (!localStateService.clearDemoState()) {
          wx.showToast({
            title: isEnglish ? 'Unable to clear right now' : '暂时无法清除',
            icon: 'none'
          });
          return;
        }

        this.renderPage();
        wx.showToast({
          title: isEnglish ? 'Cleared' : '已清除',
          icon: 'none'
        });
      }
    });
  }
});
