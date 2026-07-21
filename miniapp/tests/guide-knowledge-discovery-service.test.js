const assert = require('node:assert/strict');
const test = require('node:test');

const discoveryService = require('../services/guide-knowledge-discovery-service');

test('中英文关键词只筛选已审核问题而不生成新答案', () => {
  const english = discoveryService.searchReviewedQuestions({
    language: 'en',
    query: 'anchor'
  });
  const chinese = discoveryService.searchReviewedQuestions({
    language: 'zh',
    query: '祠堂'
  });

  assert.equal(english.some((item) => item.id === 'why-ships-anchored'), true);
  assert.equal(chinese.some((item) => item.id === 'ancestral-halls'), true);
  assert.equal([...english, ...chinese].every((item) => item.id && item.question), true);
  assert.equal([...english, ...chinese].every((item) => !Object.hasOwn(item, 'answer')), true);
});

test('主题筛选提供完整双语标签并对非法主题回退全部', () => {
  const chineseTopics = discoveryService.listKnowledgeTopics('zh');
  const englishTopics = discoveryService.listKnowledgeTopics('en');
  const tradeQuestions = discoveryService.searchReviewedQuestions({
    language: 'zh',
    topicId: 'trade'
  });
  const fallbackQuestions = discoveryService.searchReviewedQuestions({
    language: 'zh',
    topicId: '../invalid'
  });

  assert.deepEqual(chineseTopics.map((item) => item.id), ['all', 'port', 'trade', 'village', 'architecture', 'evidence']);
  assert.equal(englishTopics.every((item) => item.label && item.ariaLabel), true);
  assert.equal(tradeQuestions.length > 0, true);
  assert.equal(tradeQuestions.every((item) => item.topicId === 'trade'), true);
  assert.equal(fallbackQuestions.length, discoveryService.searchReviewedQuestions({ language: 'zh' }).length);
});

test('搜索输入移除控制字符并按 Unicode 字符限制长度', () => {
  const sanitized = discoveryService.sanitizeSearchQuery(`港口\u0000${'𠮷'.repeat(80)}`);

  assert.equal(sanitized.includes('\u0000'), false);
  assert.equal(Array.from(sanitized).length, discoveryService.MAX_SEARCH_LENGTH);
  assert.equal(discoveryService.normalizeSearchText(42), '');
});
