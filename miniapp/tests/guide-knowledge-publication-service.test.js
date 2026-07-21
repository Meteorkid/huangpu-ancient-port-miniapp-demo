const assert = require('node:assert/strict');
const test = require('node:test');

const { knowledgeEntries, sourceCatalog } = require('../data/guide-knowledge');
const publicationService = require('../services/guide-knowledge-publication-service');

test('现有审核知识全部通过发布校验并可进入本地导览', () => {
  const result = publicationService.auditKnowledgeCatalog({
    entries: knowledgeEntries,
    sources: sourceCatalog
  });

  assert.equal(result.valid, true);
  assert.equal(result.issues.length, 0);
  assert.equal(result.publishableEntries.length, knowledgeEntries.length);
  assert.deepEqual(
    result.publishableEntries.map((entry) => entry.id),
    knowledgeEntries.map((entry) => entry.id)
  );
});

test('缺少双语字段、重复来源和无效追问的知识不会进入发布结果', () => {
  const invalidEntry = {
    ...knowledgeEntries[1],
    id: 'invalid-entry',
    question: { zh: '无效测试问题', en: 'Invalid test question' },
    aliases: { zh: ['无效测试问题'], en: ['invalid test question'] },
    answer: { ...knowledgeEntries[1].answer, en: '' },
    sourceIds: [knowledgeEntries[1].sourceIds[0], knowledgeEntries[1].sourceIds[0]],
    followUpEntryIds: ['missing-entry']
  };
  const result = publicationService.auditKnowledgeCatalog({
    entries: [...knowledgeEntries, invalidEntry],
    sources: sourceCatalog
  });

  assert.equal(result.valid, false);
  assert.deepEqual(
    result.publishableEntries.map((entry) => entry.id),
    knowledgeEntries.map((entry) => entry.id)
  );
  assert.deepEqual(
    result.issues.filter((issue) => issue.entryId === invalidEntry.id).map((issue) => issue.code).sort(),
    ['BILINGUAL_FIELD_MISSING', 'FOLLOW_UP_NOT_FOUND', 'SOURCE_ID_DUPLICATED']
  );
});

test('来源不是安全引用资料时关联知识必须停止发布', () => {
  const sources = {
    ...sourceCatalog,
    'source-heritage-inventory': {
      ...sourceCatalog['source-heritage-inventory'],
      rightsStatus: 'pending-review'
    }
  };
  const result = publicationService.auditKnowledgeCatalog({
    entries: knowledgeEntries,
    sources
  });

  assert.equal(result.valid, false);
  assert.equal(result.publishableEntries.some((entry) => entry.id === 'port-location'), false);
  assert.equal(
    result.issues.some((issue) => issue.entryId === 'port-location' && issue.code === 'SOURCE_NOT_CITATION_ONLY'),
    true
  );
});

test('缺少或伪造知识主题时条目必须停止发布', () => {
  const invalidEntries = [
    {
      ...knowledgeEntries[0],
      id: 'missing-topic',
      topicId: '',
      question: { zh: '缺少主题测试问题', en: 'Missing topic test question' },
      aliases: { zh: ['缺少主题测试问题'], en: ['missing topic test question'] }
    },
    {
      ...knowledgeEntries[0],
      id: 'forged-topic',
      topicId: '../trade',
      question: { zh: '伪造主题测试问题', en: 'Forged topic test question' },
      aliases: { zh: ['伪造主题测试问题'], en: ['forged topic test question'] }
    }
  ];
  const result = publicationService.auditKnowledgeCatalog({
    entries: [...knowledgeEntries, ...invalidEntries],
    sources: sourceCatalog
  });

  assert.equal(result.valid, false);
  assert.equal(result.publishableEntries.some((entry) => entry.id === 'missing-topic'), false);
  assert.equal(result.publishableEntries.some((entry) => entry.id === 'forged-topic'), false);
  assert.deepEqual(
    result.issues.filter((issue) => invalidEntries.some((entry) => entry.id === issue.entryId)),
    [
      { entryId: 'missing-topic', code: 'TOPIC_INVALID' },
      { entryId: 'forged-topic', code: 'TOPIC_INVALID' }
    ]
  );
});

test('跨条目的审核问题或别名冲突时相关知识全部停止发布', () => {
  const collidingEntry = {
    ...knowledgeEntries[0],
    id: 'colliding-question',
    question: { zh: '碰撞测试问题', en: 'Collision test question' },
    aliases: {
      zh: ['黄埔古港在哪里'],
      en: ['collision test question']
    },
    followUpEntryIds: []
  };
  const result = publicationService.auditKnowledgeCatalog({
    entries: [...knowledgeEntries, collidingEntry],
    sources: sourceCatalog
  });

  assert.equal(result.valid, false);
  assert.equal(result.publishableEntries.some((entry) => entry.id === 'port-location'), false);
  assert.equal(result.publishableEntries.some((entry) => entry.id === collidingEntry.id), false);
  assert.deepEqual(
    result.issues
      .filter((issue) => issue.code === 'QUESTION_MATCH_COLLISION')
      .map((issue) => issue.entryId)
      .sort(),
    ['colliding-question', 'port-location']
  );
});
