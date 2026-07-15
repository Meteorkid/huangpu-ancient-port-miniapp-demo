Component({
  properties: {
    item: {
      type: Object,
      value: null
    },
    showCategory: {
      type: Boolean,
      value: true
    }
  },
  methods: {
    openDetail() {
      const { item } = this.properties;
      if (!item || !item.id) {
        return;
      }

      wx.navigateTo({
        url: `/pages/heritage-detail/index?id=${item.id}`
      });
    }
  }
});
