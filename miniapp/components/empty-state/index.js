Component({
  properties: {
    title: {
      type: String,
      value: ''
    },
    description: {
      type: String,
      value: ''
    },
    actionText: {
      type: String,
      value: ''
    },
    sealText: {
      type: String,
      value: '古'
    }
  },
  methods: {
    onAction() {
      this.triggerEvent('action');
    }
  }
});
