Component({
  properties: {
    route: {
      type: Object,
      value: null
    }
  },
  methods: {
    openRoute() {
      const { route } = this.properties;
      if (route && route.id) {
        this.triggerEvent('open', { id: route.id });
      }
    },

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
