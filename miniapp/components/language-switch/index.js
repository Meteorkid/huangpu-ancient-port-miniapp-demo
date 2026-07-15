Component({
  properties: {
    language: {
      type: String,
      value: 'zh'
    }
  },
  methods: {
    selectLanguage(event) {
      const language = event.currentTarget.dataset.language;
      if (language !== this.properties.language) {
        this.triggerEvent('change', { language });
      }
    }
  }
});
