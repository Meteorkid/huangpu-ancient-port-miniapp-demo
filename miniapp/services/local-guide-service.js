const { knowledgeEntries, sourceCatalog } = require('../data/guide-knowledge');
const { getLocalized } = require('../utils/i18n');

function normalizeQuestion(value) {
  if (typeof value !== 'string') {
    return '';
  }

  const normalized = typeof value.normalize === 'function' ? value.normalize('NFKC') : value;
  return normalized
    .toLocaleLowerCase()
    .replace(/[\s?？!！。.,，'"“”‘’：:；;()（）\-—_]+/g, '');
}

function isPublishedEntry(entry) {
  return entry
    && entry.publicationStatus === 'published'
    && entry.reviewStatus === 'source-checked'
    && entry.aiCitationAllowed === true
    && Array.isArray(entry.sourceIds)
    && entry.sourceIds.length > 0
    && entry.sourceIds.every((sourceId) => Boolean(sourceCatalog[sourceId]));
}

function findEntryById(knowledgeId) {
  if (typeof knowledgeId !== 'string') {
    return null;
  }

  return knowledgeEntries.find((entry) => entry.id === knowledgeId && isPublishedEntry(entry)) || null;
}

function findEntryByQuestion(question) {
  const normalizedQuestion = normalizeQuestion(question);
  if (!normalizedQuestion) {
    return null;
  }

  return knowledgeEntries.find((entry) => {
    if (!isPublishedEntry(entry)) {
      return false;
    }

    const candidates = [
      entry.question.zh,
      entry.question.en,
      ...(entry.aliases.zh || []),
      ...(entry.aliases.en || [])
    ];
    return candidates.some((candidate) => normalizeQuestion(candidate) === normalizedQuestion);
  }) || null;
}

function localizeSource(source, language) {
  return {
    id: source.id,
    title: getLocalized(source.title, language),
    publisher: getLocalized(source.publisher, language),
    sourceType: source.sourceType,
    sourceLevel: source.sourceLevel,
    rightsStatus: source.rightsStatus,
    url: source.url,
    accessedAt: source.accessedAt,
    titleTranslationStatus: source.titleTranslationStatus || ''
  };
}

function localizeEntry(entry, language, audienceMode) {
  const safeAudienceMode = ['visitor', 'study', 'international'].includes(audienceMode)
    ? audienceMode
    : 'visitor';

  return {
    knowledgeId: entry.id,
    answer: getLocalized(entry.answer, language),
    keyPoint: getLocalized(entry.keyPoint, language),
    audienceNote: getLocalized(entry.audienceNotes[safeAudienceMode], language),
    sourceRefs: entry.sourceIds.map((sourceId) => localizeSource(sourceCatalog[sourceId], language)),
    relatedPlaceIds: entry.relatedPlaceIds.slice(),
    followUpQuestions: entry.followUpEntryIds
      .map((entryId) => findEntryById(entryId))
      .filter(Boolean)
      .map((followUpEntry) => getLocalized(followUpEntry.question, language)),
    evidenceStatus: entry.evidenceStatus,
    safetyNote: getLocalized(entry.safetyNote, language),
    reviewStatus: entry.reviewStatus,
    version: entry.version
  };
}

function getLocalAnswer(options = {}) {
  const entry = findEntryById(options.knowledgeId) || findEntryByQuestion(options.question);
  if (!entry) {
    return null;
  }

  return localizeEntry(entry, options.language === 'en' ? 'en' : 'zh', options.audienceMode);
}

function listReviewedQuestions(language = 'zh') {
  const safeLanguage = language === 'en' ? 'en' : 'zh';
  return knowledgeEntries
    .filter(isPublishedEntry)
    .map((entry) => ({
      id: entry.id,
      question: getLocalized(entry.question, safeLanguage),
      evidenceStatus: entry.evidenceStatus
    }));
}

module.exports = {
  findEntryById,
  getLocalAnswer,
  isPublishedEntry,
  listReviewedQuestions,
  normalizeQuestion
};
