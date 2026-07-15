const contentService = require('../../services/content-service');

Page({
  data: {
    language: 'zh',
    activeType: 'story',
    items: [],
    selectedItem: null,
    labels: {}
  },

  onLoad() {
    this.renderPage();
  },

  onLanguageChange(event) {
    this.setData({ language: event.detail.language, selectedItem: null }, () => this.renderPage());
  },

  selectType(event) {
    this.setData({ activeType: event.currentTarget.dataset.type, selectedItem: null }, () => this.renderPage());
  },

  renderPage() {
    const isEnglish = this.data.language === 'en';
    this.setData({
      items: contentService.listStories(this.data.activeType, this.data.language),
      labels: {
        eyebrow: isEnglish ? 'VOICES AND GATHERINGS' : '声音与相遇',
        title: isEnglish ? 'Stories & Events' : '故事与活动',
        subtitle: isEnglish
          ? 'A place for approved oral histories, field notes, and public activities.'
          : '用于承载已授权口述史、田野笔记与公共活动的信息空间。',
        story: isEnglish ? 'Stories' : '故事',
        activity: isEnglish ? 'Events' : '活动',
        read: isEnglish ? 'Read more' : '阅读全文',
        close: isEnglish ? 'Close' : '收起',
        emptyTitle: isEnglish ? 'More content is coming' : '更多内容正在整理',
        emptyDescription: isEnglish ? 'Please return later.' : '欢迎稍后回来查看。'
      }
    });
  },

  openItem(event) {
    const selectedItem = this.data.items.find((item) => item.id === event.currentTarget.dataset.id);
    this.setData({ selectedItem: selectedItem || null });
  },

  closeItem() {
    this.setData({ selectedItem: null });
  }
});
