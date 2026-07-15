const contentService = require('../../services/content-service');
const localStateService = require('../../services/local-state-service');

Page({
  data: {
    language: 'zh',
    heritageId: '',
    heritage: null,
    routes: [],
    isFavorite: false,
    labels: {}
  },

  onLoad(options) {
    this.setData({ heritageId: options.id || '' }, () => this.renderPage());
  },

  onShow() {
    if (this.data.heritageId) {
      this.updateFavoriteState();
    }
  },

  onLanguageChange(event) {
    this.setData({ language: event.detail.language }, () => this.renderPage());
  },

  renderPage() {
    const { heritageId, language } = this.data;
    const heritage = contentService.getHeritageById(heritageId, language);
    const routes = heritage ? contentService.getRoutesByHeritageId(heritageId, language) : [];
    const isEnglish = language === 'en';

    this.setData({
      heritage,
      routes,
      labels: {
        category: isEnglish ? 'TYPE' : '类型',
        level: isEnglish ? 'HERITAGE NOTE' : '遗产信息',
        address: isEnglish ? 'LOCATION' : '位置',
        story: isEnglish ? 'Read the place' : '读懂这里',
        relatedRoute: isEnglish ? 'Related route' : '关联路线',
        pending: isEnglish ? 'Audio, video, VR, and map materials are being prepared.' : '音频、视频、VR 与地图资料正在整理中。',
        favorite: isEnglish ? 'Save' : '收藏',
        favorited: isEnglish ? 'Saved' : '已收藏',
        missingTitle: isEnglish ? 'This place is not open yet' : '内容暂未开放',
        missingDescription: isEnglish ? 'The requested heritage entry may be missing or is being prepared.' : '该点位可能不存在，或资料仍在整理中。',
        back: isEnglish ? 'Back to explore' : '返回导览'
      }
    }, () => this.updateFavoriteState());
  },

  updateFavoriteState() {
    const favoriteIds = localStateService.getFavoriteIds();
    this.setData({ isFavorite: favoriteIds.includes(this.data.heritageId) });
  },

  toggleFavorite() {
    if (!this.data.heritage) {
      return;
    }

    const result = localStateService.toggleFavorite(this.data.heritageId);
    if (!result.saved) {
      wx.showToast({
        title: this.data.language === 'en' ? 'Unable to save right now' : '暂时无法保存',
        icon: 'none'
      });
      return;
    }

    this.setData({ isFavorite: result.active });
    wx.showToast({
      title: result.active
        ? (this.data.language === 'en' ? 'Saved' : '已收藏')
        : (this.data.language === 'en' ? 'Removed' : '已取消收藏'),
      icon: 'none'
    });
  },

  backToExplore() {
    wx.switchTab({ url: '/pages/explore/index' });
  }
});
