const localStateService = require('./services/local-state-service');

App({
  onLaunch() {
    this.globalData.language = localStateService.getLanguage();
    this.globalData.audienceMode = localStateService.getAudienceMode();
    this.globalData.reducedMotion = localStateService.getReducedMotion();
  },

  globalData: {
    appName: '黄埔古港',
    language: 'zh',
    audienceMode: 'visitor',
    reducedMotion: false,
    pendingExploreFocus: ''
  }
});
