const contentService = require('../../services/content-service');
const guideService = require('../../services/guide-service');
const localStateService = require('../../services/local-state-service');
const navigationService = require('../../services/app-shell-navigation-service');

Page({
  data: {
    language: localStateService.getLanguage(),
    audienceMode: localStateService.getAudienceMode(),
    reducedMotion: localStateService.getReducedMotion(),
    labels: {},
    audiences: [],
    activeAudience: null,
    prompts: [],
    reviewedQuestions: [],
    glossary: [],
    knowledgeTopics: [],
    activeTopicId: 'all',
    knowledgeQuery: '',
    maxKnowledgeSearchLength: 60,
    knowledgeResultCount: 0,
    knowledgeResultCountLabel: '',
    knowledgeSearchEmpty: false,
    placeId: '',
    routeId: '',
    contextTitle: '',
    maxQuestionLength: 300,
    reviewedQuestionCount: 0,
    questionCountLabel: '',
    question: '',
    questionLength: 0,
    canSubmit: false,
    questionError: '',
    guideState: 'idle',
    response: null,
    canRetry: false,
    retryAfterText: '',
    hasRendered: false
  },

  onLoad() {
    this.syncPreferences();
  },

  onShow() {
    this.syncPreferences();
    this.consumePendingContext();
    this.resumeRetryCooldown();
  },

  onHide() {
    this.cancelActiveRequest();
    this.clearRetryTimer();
    this.requestSequence = (this.requestSequence || 0) + 1;
    if (this.data.guideState === 'loading') {
      this.setData({
        guideState: 'idle',
        canSubmit: this.data.question.trim().length > 0
      });
    }
  },

  onUnload() {
    this.cancelActiveRequest();
    this.clearRetryCooldown();
    this.requestSequence = (this.requestSequence || 0) + 1;
  },

  onLanguageChange(event) {
    const language = event.detail.language;
    if (!localStateService.saveLanguage(language)) {
      return;
    }

    this.clearGuideSession();
    this.setData({ language }, () => this.renderPage());
  },

  onAudienceChange(event) {
    const audienceMode = event.detail.mode;
    if (!localStateService.saveAudienceMode(audienceMode)) {
      return;
    }

    this.clearGuideSession();
    this.setData({ audienceMode }, () => this.renderPage());
  },

  syncPreferences() {
    const language = localStateService.getLanguage();
    const audienceMode = localStateService.getAudienceMode();
    const reducedMotion = localStateService.getReducedMotion();
    const contextChanged = language !== this.data.language || audienceMode !== this.data.audienceMode;
    navigationService.applyNavigationLanguage(language, 'guide');

    if (
      language === this.data.language
      && audienceMode === this.data.audienceMode
      && reducedMotion === this.data.reducedMotion
      && this.data.hasRendered
    ) {
      return;
    }

    if (contextChanged) {
      this.clearGuideSession();
    }
    this.setData({ language, audienceMode, reducedMotion }, () => this.renderPage());
  },

  renderPage() {
    navigationService.applyNavigationLanguage(this.data.language, 'guide');
    const contextPlace = this.data.placeId
      ? contentService.getHeritageDetailPage(this.data.placeId, this.data.language).heritage
      : null;
    const pageContent = contentService.getGuidePage(this.data.language, this.data.audienceMode);
    const knowledgeDiscovery = contentService.getGuideKnowledgeDiscovery(this.data.language, {
      topicId: this.data.activeTopicId,
      query: this.data.knowledgeQuery
    });
    this.setData({
      ...pageContent,
      ...knowledgeDiscovery,
      placeId: contextPlace ? contextPlace.id : '',
      contextTitle: contextPlace ? contextPlace.title : '',
      hasRendered: true
    });
  },

  consumePendingContext() {
    const app = getApp();
    const globalData = app && app.globalData;
    const pending = globalData && globalData.pendingGuideContext;
    if (!pending) {
      return;
    }
    delete globalData.pendingGuideContext;

    const place = contentService.getHeritageDetailPage(pending.placeId, this.data.language).heritage;
    if (!place) {
      return;
    }
    if (place.id !== this.data.placeId) {
      this.clearGuideSession();
    }
    this.setData({ placeId: place.id, routeId: '', contextTitle: place.title });
  },

  onQuestionInput(event) {
    const question = typeof event.detail.value === 'string' ? event.detail.value : '';
    const questionLength = Array.from(question).length;
    const isSameFailedQuestion = this.data.guideState === 'error'
      && this.lastQuestion
      && question.trim() === this.lastQuestion.question;
    this.setData({
      question,
      questionLength,
      canSubmit: question.trim().length > 0
        && questionLength <= this.data.maxQuestionLength
        && !this.isRetryCooldownActive()
        && (!isSameFailedQuestion || this.data.canRetry),
      questionError: ''
    });
  },

  submitQuestion() {
    if (this.isRetryCooldownActive()) {
      wx.showToast({ title: this.data.retryAfterText, icon: 'none' });
      return;
    }
    if (!this.data.canSubmit) {
      return;
    }
    if (
      this.data.guideState === 'error'
      && this.lastQuestion
      && this.data.question.trim() === this.lastQuestion.question
    ) {
      this.retryQuestion();
      return;
    }
    this.startQuestion(this.data.question, '');
  },

  retryQuestion() {
    if (!this.lastQuestion || !this.data.canRetry || this.isRetryCooldownActive()) {
      return;
    }
    this.startQuestion(
      this.lastQuestion.question,
      this.lastQuestion.knowledgeId,
      this.lastQuestion.clientRequestId
    );
  },

  startQuestion(question, knowledgeId, clientRequestId = '') {
    if (this.isRetryCooldownActive()) {
      wx.showToast({ title: this.data.retryAfterText, icon: 'none' });
      return;
    }
    const validation = guideService.normalizeQuestionInput(question, this.data.maxQuestionLength);
    if (!validation.valid) {
      const errorLabels = {
        QUESTION_EMPTY: this.data.labels.emptyQuestion,
        QUESTION_TOO_LONG: this.data.labels.longQuestion
      };
      this.setData({
        questionError: errorLabels[validation.errorCode] || this.data.labels.invalidQuestion
      });
      return;
    }

    this.cancelActiveRequest();
    this.clearRetryCooldown();
    const requestSequence = (this.requestSequence || 0) + 1;
    this.requestSequence = requestSequence;
    const requestController = guideService.startGuideRequest({
      question: validation.question,
      knowledgeId,
      clientRequestId,
      language: this.data.language,
      audienceMode: this.data.audienceMode,
      placeId: this.data.placeId,
      routeId: this.data.routeId
    });
    this.lastQuestion = {
      question: validation.question,
      knowledgeId,
      clientRequestId: requestController.clientRequestId
    };
    this.activeRequest = requestController;
    this.setData({
      question: validation.question,
      questionLength: Array.from(validation.question).length,
      canSubmit: false,
      questionError: '',
      guideState: 'loading',
      response: null,
      canRetry: false,
      retryAfterText: ''
    });

    requestController.promise
      .then((result) => {
        if (requestSequence !== this.requestSequence) {
          return;
        }
        this.activeRequest = null;
        if (result.outcome === 'invalid') {
          const errorLabels = {
            QUESTION_EMPTY: this.data.labels.emptyQuestion,
            QUESTION_TOO_LONG: this.data.labels.longQuestion
          };
          this.setData({
            guideState: 'idle',
            questionError: errorLabels[result.errorCode] || this.data.labels.invalidQuestion,
            canSubmit: true
          });
          return;
        }
        if (result.outcome === 'error') {
          this.applyErrorState(result);
          return;
        }

        const guideState = result.outcome === 'refused'
          ? 'refused'
          : (result.fallbackUsed ? 'fallback' : result.evidenceStatus);
        this.setData({
          guideState,
          response: this.buildViewResponse(result),
          canSubmit: true
        });
      })
      .catch((error) => {
        if (requestSequence !== this.requestSequence || (error && error.code === 'REQUEST_ABORTED')) {
          return;
        }
        this.activeRequest = null;
        this.applyErrorState({ retryable: true, retryAfterSeconds: 0 });
      });
  },

  applyErrorState(result) {
    const retryAfterSeconds = Number.isInteger(result.retryAfterSeconds)
      ? Math.min(300, Math.max(0, result.retryAfterSeconds))
      : 0;
    const canRetryImmediately = result.retryable === true && retryAfterSeconds === 0;
    this.setData({
      guideState: 'error',
      response: null,
      canRetry: canRetryImmediately,
      canSubmit: canRetryImmediately,
      retryAfterText: ''
    });
    if (result.retryable === true && retryAfterSeconds > 0) {
      this.startRetryCooldown(retryAfterSeconds);
    }
  },

  startRetryCooldown(seconds) {
    this.clearRetryTimer();
    this.retryNotBefore = Date.now() + (seconds * 1000);
    this.resumeRetryCooldown();
  },

  resumeRetryCooldown() {
    if (!this.retryNotBefore) {
      return;
    }
    const remainingMs = this.retryNotBefore - Date.now();
    if (remainingMs <= 0) {
      this.retryNotBefore = 0;
      this.clearRetryTimer();
      this.setData({
        canRetry: true,
        canSubmit: this.data.question.trim().length > 0,
        retryAfterText: ''
      });
      return;
    }

    const remainingSeconds = Math.ceil(remainingMs / 1000);
    this.setData({
      canRetry: false,
      canSubmit: false,
      retryAfterText: `${this.data.labels.retryAfterPrefix}${remainingSeconds}${this.data.labels.retryAfterSuffix}`
    });
    this.clearRetryTimer();
    this.retryTimer = setTimeout(() => this.resumeRetryCooldown(), remainingMs);
    if (this.retryTimer && typeof this.retryTimer.unref === 'function') {
      this.retryTimer.unref();
    }
  },

  isRetryCooldownActive() {
    return Boolean(this.retryNotBefore && this.retryNotBefore > Date.now());
  },

  clearRetryTimer() {
    if (this.retryTimer) {
      clearTimeout(this.retryTimer);
      this.retryTimer = null;
    }
  },

  clearRetryCooldown() {
    this.clearRetryTimer();
    this.retryNotBefore = 0;
  },

  buildViewResponse(result) {
    const evidenceLabels = {
      supported: this.data.labels.supported,
      'partially-supported': this.data.labels.partiallySupported,
      insufficient: this.data.labels.insufficient
    };
    const modeLabel = result.fallbackUsed
      ? this.data.labels.fallbackMode
      : (result.deliveryMode === 'remote' ? this.data.labels.remoteMode : this.data.labels.localMode);
    const sourceTypeLabels = this.data.labels.sourceTypes || {};
    const sourceRefs = (result.sourceRefs || []).map((source) => ({
      ...source,
      metadata: [
        source.publisher,
        sourceTypeLabels[source.sourceType],
        source.sourceLevel
          ? `${this.data.language === 'en' ? 'Level ' : ''}${source.sourceLevel}${this.data.language === 'en' ? '' : ' 级'}`
          : ''
      ].filter(Boolean).join(' · '),
      titleTranslationLabel: source.titleTranslationStatus === 'project-translation'
        ? this.data.labels.sourceTitleTranslation
        : ''
    }));

    return {
      ...result,
      sourceRefs,
      statusLabel: evidenceLabels[result.evidenceStatus] || this.data.labels.insufficient,
      modeLabel,
      hasSources: sourceRefs.length > 0,
      hasFollowUps: Array.isArray(result.followUpQuestions) && result.followUpQuestions.length > 0
    };
  },

  askFollowUp(event) {
    const question = event.currentTarget.dataset.question;
    if (typeof question !== 'string') {
      return;
    }
    this.setData({ question }, () => this.startQuestion(question, ''));
  },

  copySource(event) {
    if (!this.data.response) {
      return;
    }
    const source = this.data.response.sourceRefs.find((item) => item.id === event.currentTarget.dataset.id);
    if (!source || !guideService.canCopySourceUrl(source.url)) {
      wx.showToast({ title: this.data.labels.sourceUnavailable, icon: 'none' });
      return;
    }

    wx.setClipboardData({
      data: source.url,
      success: () => wx.showToast({ title: this.data.labels.sourceCopied, icon: 'none' }),
      fail: () => wx.showToast({ title: this.data.labels.sourceCopyFailed, icon: 'none' })
    });
  },

  clearGuideSession() {
    this.cancelActiveRequest();
    this.requestSequence = (this.requestSequence || 0) + 1;
    this.lastQuestion = null;
    this.clearRetryCooldown();
    this.setData({
      question: '',
      questionLength: 0,
      canSubmit: false,
      questionError: '',
      guideState: 'idle',
      response: null,
      canRetry: false,
      retryAfterText: ''
    });
  },

  clearGuideContext() {
    this.clearGuideSession();
    this.setData({ placeId: '', routeId: '', contextTitle: '' });
  },

  cancelActiveRequest() {
    if (this.activeRequest && typeof this.activeRequest.abort === 'function') {
      this.activeRequest.abort();
    }
    this.activeRequest = null;
  },

  openPrompt(event) {
    const prompt = this.data.prompts.find((item) => item.id === event.currentTarget.dataset.id);
    if (!prompt) {
      return;
    }

    if (prompt.action === 'question') {
      this.setData({ question: prompt.title }, () => this.startQuestion(prompt.title, prompt.target));
      return;
    }

    const tabDestinations = {
      explore: '/pages/explore/index',
      study: '/pages/study/index'
    };
    const url = tabDestinations[prompt.action];
    if (url) {
      if (prompt.action === 'explore' && prompt.target === 'routes') {
        getApp().globalData.pendingExploreFocus = 'routes';
      }
      wx.switchTab({ url });
    }
  },

  openReviewedQuestion(event) {
    const knowledgeId = event.currentTarget.dataset.id;
    const item = this.data.reviewedQuestions.find((question) => question.id === knowledgeId);
    if (!item) {
      return;
    }
    this.setData({ question: item.question }, () => this.startQuestion(item.question, item.id));
  },

  refreshKnowledgeDiscovery(topicId, query) {
    this.setData(contentService.getGuideKnowledgeDiscovery(this.data.language, {
      topicId,
      query
    }));
  },

  onKnowledgeTopicChange(event) {
    const topicId = event.currentTarget.dataset.id;
    if (!this.data.knowledgeTopics.some((topic) => topic.id === topicId)) {
      return;
    }
    this.refreshKnowledgeDiscovery(topicId, this.data.knowledgeQuery);
  },

  onKnowledgeSearchInput(event) {
    this.refreshKnowledgeDiscovery(this.data.activeTopicId, event.detail.value);
  },

  clearKnowledgeSearch() {
    this.refreshKnowledgeDiscovery(this.data.activeTopicId, '');
  }
});
