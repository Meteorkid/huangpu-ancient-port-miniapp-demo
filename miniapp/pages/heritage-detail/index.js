const contentService = require('../../services/content-service');
const localStateService = require('../../services/local-state-service');
const navigationService = require('../../services/app-shell-navigation-service');

const HERITAGE_ID_PATTERN = /^[a-z0-9-]{1,80}$/;

function getSafeHeritageId(options = {}) {
  const id = typeof options.id === 'string' ? options.id.trim() : '';
  return HERITAGE_ID_PATTERN.test(id) ? id : '';
}

function buildGalleryUrls(heritage) {
  if (!heritage) {
    return [];
  }

  return [heritage.imageUrl, ...(heritage.gallery || [])]
    .filter((url, index, urls) => typeof url === 'string' && url && urls.indexOf(url) === index);
}

Page({
  data: {
    language: localStateService.getLanguage(),
    reducedMotion: localStateService.getReducedMotion(),
    heritageId: '',
    heritage: null,
    galleryUrls: [],
    routes: [],
    landmarkGuideAvailable: false,
    isFavorite: false,
    labels: {}
  },

  onLoad(options) {
    this.setData({
      heritageId: getSafeHeritageId(options),
      language: localStateService.getLanguage(),
      reducedMotion: localStateService.getReducedMotion()
    }, () => this.renderPage());
  },

  onShow() {
    this.syncLanguage();
  },

  onLanguageChange(event) {
    const language = event.detail.language;
    if (!localStateService.saveLanguage(language)) {
      return;
    }

    navigationService.applyNavigationLanguage(language, 'detail');
    this.setData({ language }, () => this.renderPage());
  },

  syncLanguage() {
    const language = localStateService.getLanguage();
    const reducedMotion = localStateService.getReducedMotion();
    navigationService.applyNavigationLanguage(language, 'detail');

    if (language !== this.data.language || reducedMotion !== this.data.reducedMotion) {
      this.setData({ language, reducedMotion }, () => this.renderPage());
      return;
    }

    this.updateFavoriteState();
  },

  renderPage() {
    const { heritageId, language } = this.data;
    const pageContent = contentService.getHeritageDetailPage(heritageId, language);

    this.setData({
      ...pageContent,
      galleryUrls: buildGalleryUrls(pageContent.heritage)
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
        title: this.data.labels.saveFailed,
        icon: 'none'
      });
      return;
    }

    this.setData({ isFavorite: result.active });
    wx.showToast({
      title: result.active ? this.data.labels.saved : this.data.labels.removed,
      icon: 'none'
    });
  },

  previewGallery(event) {
    const { galleryUrls } = this.data;
    if (!galleryUrls.length) {
      return;
    }

    const current = event.currentTarget.dataset.url;
    wx.previewImage({
      current: galleryUrls.includes(current) ? current : galleryUrls[0],
      urls: galleryUrls
    });
  },

  backToExplore() {
    wx.switchTab({ url: '/pages/explore/index' });
  },

  openRoute(event) {
    const routeId = event.detail.id;
    if (this.data.routes.some((item) => item.id === routeId)) {
      wx.navigateTo({ url: `/pages/route-detail/index?id=${routeId}` });
    }
  },

  openLandmarkGuide() {
    if (!this.data.landmarkGuideAvailable || !this.data.heritage) {
      return;
    }
    wx.navigateTo({
      url: `/pages/landmark-guide/index?placeId=${encodeURIComponent(this.data.heritageId)}`
    });
  },

  openSmartGuide() {
    if (!this.data.heritage) {
      return;
    }
    const app = getApp();
    if (!app || !app.globalData) {
      return;
    }
    app.globalData.pendingGuideContext = { placeId: this.data.heritageId };
    wx.switchTab({ url: '/pages/guide/index' });
  }
});
