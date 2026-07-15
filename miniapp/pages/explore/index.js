const contentService = require('../../services/content-service');

Page({
  data: {
    language: 'zh',
    categories: [],
    activeCategory: 'all',
    heritageList: [],
    routes: [],
    pageTitle: '',
    pageSubtitle: '',
    routeTitle: ''
  },

  onLoad() {
    this.renderPage();
  },

  onLanguageChange(event) {
    this.setData({ language: event.detail.language }, () => this.renderPage());
  },

  selectCategory(event) {
    this.setData({ activeCategory: event.currentTarget.dataset.category }, () => this.renderPage());
  },

  renderPage() {
    const { language, activeCategory } = this.data;
    this.setData({
      categories: contentService.getCategoryOptions(language),
      heritageList: contentService.listHeritage({ category: activeCategory, language }),
      routes: contentService.listRoutes(language),
      pageTitle: language === 'en' ? 'Explore the Ancient Port' : '游古港',
      pageSubtitle: language === 'en'
        ? 'Follow five connected clues: port, wharf, merchants, village, and trade trail.'
        : '沿着港口、码头、行商、村落与贸易路线，读懂一座古港。',
      routeTitle: language === 'en' ? 'Suggested route' : '推荐路线'
    });
  }
});
