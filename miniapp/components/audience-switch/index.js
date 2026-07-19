Component({
  properties: {
    activeMode: {
      type: String,
      value: 'visitor'
    },
    items: {
      type: Array,
      value: []
    },
    reducedMotion: {
      type: Boolean,
      value: false
    }
  },

  methods: {
    selectMode(event) {
      const mode = event.currentTarget.dataset.mode;
      if (!mode || mode === this.properties.activeMode) {
        return;
      }

      this.triggerEvent('change', { mode });
    }
  }
});
