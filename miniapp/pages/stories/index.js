const storiesContentService = require('../../services/stories-content-service');
const localStateService = require('../../services/local-state-service');
const navigationService = require('../../services/app-shell-navigation-service');

Page({
  data: {
    language: localStateService.getLanguage(),
    reducedMotion: localStateService.getReducedMotion(),
    activeType: 'story',
    items: [],
    selectedItem: null,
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

    navigationService.applyNavigationLanguage(language, 'stories');
    this.setData({ language, selectedItem: null }, () => this.renderPage());
  },

  selectType(event) {
    const type = event.currentTarget.dataset.type;
    if (!['story', 'activity'].includes(type)) {
      return;
    }

    this.setData({ activeType: type, selectedItem: null }, () => this.renderPage());
  },

  syncLanguage() {
    const language = localStateService.getLanguage();
    const reducedMotion = localStateService.getReducedMotion();
    navigationService.applyNavigationLanguage(language, 'stories');

    if (language === this.data.language && reducedMotion === this.data.reducedMotion && this.data.labels.title) {
      return;
    }

    this.setData({ language, reducedMotion, selectedItem: null }, () => this.renderPage());
  },

  renderPage() {
    this.setData(storiesContentService.getStoriesPage(this.data.activeType, this.data.language));
  },

  openItem(event) {
    const selectedItem = this.data.items.find((item) => item.id === event.currentTarget.dataset.id);
    this.setData({ selectedItem: selectedItem || null });
  },

  closeItem() {
    this.setData({ selectedItem: null });
  }
});
