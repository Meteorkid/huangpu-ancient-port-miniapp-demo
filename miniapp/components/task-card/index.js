Component({
  properties: {
    task: {
      type: Object,
      value: null
    }
  },
  methods: {
    toggleTask() {
      if (this.properties.task && this.properties.task.id) {
        this.triggerEvent('toggle', { id: this.properties.task.id });
      }
    },
    openLocation() {
      const task = this.properties.task;
      if (task && task.locationId) {
        wx.navigateTo({
          url: `/pages/heritage-detail/index?id=${task.locationId}`
        });
      }
    }
  }
});
