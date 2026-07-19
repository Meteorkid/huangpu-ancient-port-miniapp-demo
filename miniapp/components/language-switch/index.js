const contentService = require('../../services/content-service');

Component({
  properties: {
    language: {
      type: String,
      value: 'zh'
    }
  },

  data: {
    ariaLabel: ''
  },

  observers: {
    language() {
      this.updateContent();
    }
  },

  lifetimes: {
    attached() {
      this.updateContent();
    }
  },

  methods: {
    updateContent() {
      this.setData(contentService.getLanguageSwitchContent(this.properties.language));
    },

    selectLanguage(event) {
      const language = event.currentTarget.dataset.language;
      if (language !== this.properties.language) {
        this.triggerEvent('change', { language });
      }
    }
  }
});
