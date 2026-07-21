const assert = require('node:assert/strict');
const test = require('node:test');

const glossaryService = require('../services/guide-glossary-service');

test('双语术语表只返回已审核且具有来源的统一术语', () => {
  const chineseTerms = glossaryService.listPublishedTerms('zh');
  const englishTerms = glossaryService.listPublishedTerms('en');

  assert.equal(chineseTerms.length >= 8, true);
  assert.equal(englishTerms.length, chineseTerms.length);
  assert.deepEqual(
    englishTerms.map((term) => term.id),
    chineseTerms.map((term) => term.id)
  );
  [...chineseTerms, ...englishTerms].forEach((term) => {
    assert.equal(term.label.length > 0, true);
    assert.equal(term.definition.length > 0, true);
    assert.equal(term.sourceRefs.length > 0, true);
    assert.equal(term.sourceRefs.every((source) => source.rightsStatus === 'citation-only'), true);
  });
  assert.match(glossaryService.getPublishedTerm('canton-system', 'en').definition, /not be reduced/i);
});
