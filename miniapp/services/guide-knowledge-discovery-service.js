const { knowledgeEntries, sourceCatalog } = require('../data/guide-knowledge');
const { knowledgeTopics, validKnowledgeTopicIds } = require('../data/guide-knowledge-topics');
const { getLocalized } = require('../utils/i18n');
const { normalizeGuideQuestion } = require('../utils/guide-question-normalizer');
const publicationService = require('./guide-knowledge-publication-service');

const MAX_SEARCH_LENGTH = 60;
const publishedEntries = publicationService.auditKnowledgeCatalog({
  entries: knowledgeEntries,
  sources: sourceCatalog
}).publishableEntries;

function sanitizeSearchQuery(value) {
  if (typeof value !== 'string') {
    return '';
  }
  const normalized = typeof value.normalize === 'function' ? value.normalize('NFKC') : value;
  return Array.from(normalized.replace(/[\u0000-\u001F\u007F]/g, ''))
    .slice(0, MAX_SEARCH_LENGTH)
    .join('');
}

function normalizeSearchText(value) {
  return normalizeGuideQuestion(sanitizeSearchQuery(value));
}

function resolveKnowledgeTopicId(topicId) {
  return validKnowledgeTopicIds.has(topicId) ? topicId : 'all';
}

function searchReviewedQuestions(options = {}) {
  const language = options.language === 'en' ? 'en' : 'zh';
  const query = normalizeSearchText(options.query);
  const topicId = resolveKnowledgeTopicId(options.topicId);
  return publishedEntries
    .filter((entry) => topicId === 'all' || entry.topicId === topicId)
    .filter((entry) => {
      if (!query) {
        return true;
      }
      const candidates = [
        entry.question.zh,
        entry.question.en,
        ...(entry.aliases.zh || []),
        ...(entry.aliases.en || [])
      ];
      return candidates.some((candidate) => normalizeSearchText(candidate).includes(query));
    })
    .map((entry) => ({
      id: entry.id,
      question: getLocalized(entry.question, language),
      evidenceStatus: entry.evidenceStatus,
      topicId: entry.topicId || ''
    }));
}

function listKnowledgeTopics(language = 'zh') {
  const safeLanguage = language === 'en' ? 'en' : 'zh';
  return knowledgeTopics.map((topic) => ({
    id: topic.id,
    label: getLocalized(topic.label, safeLanguage),
    ariaLabel: `${getLocalized(topic.label, safeLanguage)}。${getLocalized(topic.description, safeLanguage)}`
  }));
}

module.exports = {
  MAX_SEARCH_LENGTH,
  listKnowledgeTopics,
  normalizeSearchText,
  resolveKnowledgeTopicId,
  sanitizeSearchQuery,
  searchReviewedQuestions
};
