const mediaAssetService = require('./media-asset-service');
const { validKnowledgeTopicIds } = require('../data/guide-knowledge-topics');
const { normalizeGuideQuestion } = require('../utils/guide-question-normalizer');

function hasPublishedSource(entry, sources) {
  return Array.isArray(entry.sourceIds)
    && entry.sourceIds.length > 0
    && entry.sourceIds.every((sourceId) => {
      const source = sources[sourceId];
      return source && mediaAssetService.validateCitationSource(source).valid;
    });
}

function hasBilingualText(value) {
  return Boolean(value)
    && typeof value.zh === 'string'
    && value.zh.trim().length > 0
    && typeof value.en === 'string'
    && value.en.trim().length > 0;
}

function listQuestionKeys(entry) {
  if (!entry || !entry.question) {
    return [];
  }
  const aliases = entry.aliases || {};
  return [
    entry.question.zh,
    entry.question.en,
    ...(Array.isArray(aliases.zh) ? aliases.zh : []),
    ...(Array.isArray(aliases.en) ? aliases.en : [])
  ].map(normalizeGuideQuestion).filter(Boolean);
}

function findQuestionCollisionEntryIds(entries) {
  const ownersByQuestion = new Map();
  entries.filter(Boolean).forEach((entry) => {
    new Set(listQuestionKeys(entry)).forEach((questionKey) => {
      const owners = ownersByQuestion.get(questionKey) || new Set();
      owners.add(entry.id);
      ownersByQuestion.set(questionKey, owners);
    });
  });
  const collisionEntryIds = new Set();
  ownersByQuestion.forEach((owners) => {
    if (owners.size > 1) {
      owners.forEach((entryId) => collisionEntryIds.add(entryId));
    }
  });
  return collisionEntryIds;
}

function auditEntry(entry, sources, entryIds) {
  const issues = [];
  const bilingualFields = entry ? [entry.question, entry.answer, entry.keyPoint] : [];
  const audienceNotes = entry && entry.audienceNotes
    ? ['visitor', 'study', 'international'].map((mode) => entry.audienceNotes[mode])
    : [];
  if (!entry || [...bilingualFields, ...audienceNotes].some((field) => !hasBilingualText(field))) {
    issues.push('BILINGUAL_FIELD_MISSING');
  }
  if (!entry || !validKnowledgeTopicIds.has(entry.topicId)) {
    issues.push('TOPIC_INVALID');
  }

  if (entry && Array.isArray(entry.sourceIds) && new Set(entry.sourceIds).size !== entry.sourceIds.length) {
    issues.push('SOURCE_ID_DUPLICATED');
  }
  if (entry && Array.isArray(entry.sourceIds)) {
    const referencedSources = entry.sourceIds.map((sourceId) => sources[sourceId]);
    if (referencedSources.some((source) => !source)) {
      issues.push('SOURCE_NOT_FOUND');
    }
    if (referencedSources.some((source) => source && source.rightsStatus !== 'citation-only')) {
      issues.push('SOURCE_NOT_CITATION_ONLY');
    }
    if (referencedSources.some((source) => source && !mediaAssetService.validateCitationSource(source).valid)) {
      issues.push('SOURCE_INVALID');
    }
  }
  if (entry && Array.isArray(entry.followUpEntryIds)) {
    const hasMissingFollowUp = entry.followUpEntryIds.some((entryId) => !entryIds.has(entryId));
    if (hasMissingFollowUp) {
      issues.push('FOLLOW_UP_NOT_FOUND');
    }
  }

  if (!entry
    || entry.publicationStatus !== 'published'
    || entry.reviewStatus !== 'source-checked'
    || entry.aiCitationAllowed !== true
    || !hasPublishedSource(entry, sources)) {
    issues.push('ENTRY_NOT_PUBLISHABLE');
  }
  return issues;
}

function isPublishableEntry(entry, sources, entries = [entry]) {
  const entryIds = new Set(entries.filter(Boolean).map((item) => item.id));
  const collisionEntryIds = findQuestionCollisionEntryIds(entries);
  return auditEntry(entry, sources, entryIds).length === 0
    && !collisionEntryIds.has(entry && entry.id);
}

function auditKnowledgeCatalog(options = {}) {
  const entries = Array.isArray(options.entries) ? options.entries : [];
  const sources = options.sources && typeof options.sources === 'object' ? options.sources : {};
  const entryIds = new Set(entries.filter(Boolean).map((entry) => entry.id));
  const collisionEntryIds = findQuestionCollisionEntryIds(entries);
  const entryAudits = entries.map((entry) => ({
    entry,
    issueCodes: [
      ...auditEntry(entry, sources, entryIds),
      ...(collisionEntryIds.has(entry && entry.id) ? ['QUESTION_MATCH_COLLISION'] : [])
    ]
  }));
  const publishableEntries = entryAudits
    .filter((item) => item.issueCodes.length === 0)
    .map((item) => item.entry);
  const issues = entryAudits.flatMap((item) => item.issueCodes.map((code) => ({
    entryId: item.entry && item.entry.id ? item.entry.id : '',
    code
  })));

  return {
    valid: issues.length === 0,
    issues,
    publishableEntries
  };
}

module.exports = {
  auditKnowledgeCatalog,
  isPublishableEntry
};
