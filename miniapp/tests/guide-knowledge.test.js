const assert = require('node:assert/strict');
const test = require('node:test');

const { knowledgeEntries, sourceCatalog } = require('../data/guide-knowledge');
const localGuideService = require('../services/local-guide-service');
const mediaAssetService = require('../services/media-asset-service');

test('本地知识包含 30 条双语、已发布且可引用的来源核查内容', () => {
  assert.equal(knowledgeEntries.length, 30);
  assert.equal(knowledgeEntries.some((entry) => entry.id === 'heritage-inventory-scope'), true);
  assert.equal(knowledgeEntries.some((entry) => entry.id === 'fengpu-legend'), true);
  assert.equal(knowledgeEntries.some((entry) => entry.id === 'traditional-residence-details'), true);
  assert.equal(new Set(knowledgeEntries.map((entry) => entry.id)).size, knowledgeEntries.length);

  knowledgeEntries.forEach((entry) => {
    assert.equal(entry.publicationStatus, 'published');
    assert.equal(entry.reviewStatus, 'source-checked');
    assert.equal(entry.aiCitationAllowed, true);
    assert.match(entry.version, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(['supported', 'partially-supported'].includes(entry.evidenceStatus), true);
    [entry.question, entry.answer, entry.keyPoint].forEach((field) => {
      assert.equal(typeof field.zh, 'string');
      assert.equal(field.zh.length > 0, true);
      assert.equal(typeof field.en, 'string');
      assert.equal(field.en.length > 0, true);
    });
    ['visitor', 'study', 'international'].forEach((mode) => {
      assert.equal(entry.audienceNotes[mode].zh.length > 0, true);
      assert.equal(entry.audienceNotes[mode].en.length > 0, true);
    });
    assert.equal(entry.sourceIds.length > 0, true);
    entry.sourceIds.forEach((sourceId) => assert.equal(Boolean(sourceCatalog[sourceId]), true));
    if (entry.evidenceStatus === 'partially-supported') {
      assert.equal(entry.safetyNote.zh.length > 0, true);
      assert.equal(entry.safetyNote.en.length > 0, true);
    }
  });
});

test('来源使用 HTTPS、唯一 ID、完整中英标题和机构信息', () => {
  const sources = Object.values(sourceCatalog);
  assert.equal(new Set(sources.map((source) => source.id)).size, sources.length);
  sources.forEach((source) => {
    assert.match(source.url, /^https:\/\//);
    assert.equal(source.title.zh.length > 0, true);
    assert.equal(source.title.en.length > 0, true);
    assert.equal(source.publisher.zh.length > 0, true);
    assert.equal(source.publisher.en.length > 0, true);
    assert.equal(source.sourceLevel, 'A');
    assert.equal(source.titleTranslationStatus, 'project-translation');
    assert.equal(source.rightsStatus, 'citation-only');
    assert.equal(mediaAssetService.validateCitationSource(source).valid, true);
  });
});

test('本地回答只精确命中已核查问题或别名并完整展示来源', () => {
  const chinese = localGuideService.getLocalAnswer({
    question: '黄埔古港在哪里？',
    language: 'zh',
    audienceMode: 'visitor'
  });
  const english = localGuideService.getLocalAnswer({
    question: 'Is the memorial hall the original customs building?',
    language: 'en',
    audienceMode: 'international'
  });

  assert.equal(chinese.knowledgeId, 'port-location');
  assert.match(chinese.answer, /海珠区/);
  assert.equal(chinese.sourceRefs.length, 1);
  assert.equal(chinese.sourceRefs.every((source) => source.url.startsWith('https://')), true);
  assert.equal(english.knowledgeId, 'memorial-hall-original');
  assert.match(english.answer, /not an original Qing customs building/i);
  assert.match(english.audienceNote, /historic-style interpretive complex/i);
  assert.equal(localGuideService.getLocalAnswer({ question: '黄埔古港有什么好玩的？', language: 'zh' }), null);
});

test('问题标准化兼容中英文标点但不做模糊拼接', () => {
  assert.equal(
    localGuideService.normalizeQuestion('  Why did foreign ships anchor at Huangpu?  '),
    localGuideService.normalizeQuestion('why did foreign ships anchor at huangpu')
  );
  assert.notEqual(
    localGuideService.normalizeQuestion('黄埔古港在哪里'),
    localGuideService.normalizeQuestion('黄埔古港在哪里以及怎么去')
  );
});
