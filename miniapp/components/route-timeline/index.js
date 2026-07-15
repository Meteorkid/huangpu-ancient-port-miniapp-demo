Component({
  properties: {
    route: {
      type: Object,
      value: null
    }
  },
  methods: {
    openStep(event) {
      const heritageId = event.currentTarget.dataset.heritageId;
      if (!heritageId) {
        return;
      }

      wx.navigateTo({
        url: `/pages/heritage-detail/index?id=${heritageId}`
      });
    }
  }
});
