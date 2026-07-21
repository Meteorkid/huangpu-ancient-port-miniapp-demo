const { glossaryTerms } = require('../data/guide-glossary');
const { sourceCatalog } = require('../data/guide-knowledge');
const { getLocalized } = require('../utils/i18n');

function isPublishedTerm(term) {
  return Boolean(term)
    && term.publicationStatus === 'published'
    && term.reviewStatus === 'source-checked'
    && term.label
    && typeof term.label.zh === 'string'
    && term.label.zh.trim().length > 0
    && typeof term.label.en === 'string'
    && term.label.en.trim().length > 0
    && term.definition
    && typeof term.definition.zh === 'string'
    && term.definition.zh.trim().length > 0
    && typeof term.definition.en === 'string'
    && term.definition.en.trim().length > 0
    && Array.isArray(term.sourceIds)
    && term.sourceIds.length > 0
    && term.sourceIds.every((sourceId) => {
      const source = sourceCatalog[sourceId];
      return source && source.rightsStatus === 'citation-only';
    });
}

function localizeTerm(term, language) {
  return {
    id: term.id,
    label: getLocalized(term.label, language),
    definition: getLocalized(term.definition, language),
    sourceRefs: term.sourceIds.map((sourceId) => {
      const source = sourceCatalog[sourceId];
      return {
        id: source.id,
        title: getLocalized(source.title, language),
        publisher: getLocalized(source.publisher, language),
        rightsStatus: source.rightsStatus,
        url: source.url
      };
    }),
    version: term.version
  };
}

function listPublishedTerms(language = 'zh') {
  const safeLanguage = language === 'en' ? 'en' : 'zh';
  return glossaryTerms.filter(isPublishedTerm).map((term) => localizeTerm(term, safeLanguage));
}

function getPublishedTerm(termId, language = 'zh') {
  if (typeof termId !== 'string') {
    return null;
  }
  const term = glossaryTerms.find((item) => item.id === termId && isPublishedTerm(item));
  return term ? localizeTerm(term, language === 'en' ? 'en' : 'zh') : null;
}

module.exports = {
  getPublishedTerm,
  isPublishedTerm,
  listPublishedTerms
};
