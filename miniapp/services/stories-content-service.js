const stories = require('../data/stories');
const { getLocalized } = require('../utils/i18n');

const storiesPageContent = {
  eyebrow: { zh: '声音与相遇', en: 'VOICES AND GATHERINGS' },
  title: { zh: '故事与活动', en: 'Stories & Events' },
  subtitle: {
    zh: '用于承载已授权口述史、田野笔记与公共活动的信息空间。',
    en: 'A place for approved oral histories, field notes, and public activities.'
  },
  story: { zh: '故事', en: 'Stories' },
  activity: { zh: '活动', en: 'Events' },
  read: { zh: '阅读全文', en: 'Read more' },
  close: { zh: '收起', en: 'Close' },
  emptyTitle: { zh: '暂无可公开内容', en: 'No public content yet' },
  emptyDescription: { zh: '内容通过授权和资料审核后再发布。', en: 'Content will be published only after rights and source review.' },
  emptySeal: { zh: '忆', en: 'ST' }
};

function localizeFields(fields, language) {
  return Object.keys(fields).reduce((result, key) => {
    result[key] = getLocalized(fields[key], language);
    return result;
  }, {});
}

function listStories(type, language = 'zh') {
  return stories
    .filter((item) => !type || item.type === type)
    .map((item) => ({
      id: item.id,
      type: item.type,
      title: getLocalized(item.title, language),
      summary: getLocalized(item.summary, language),
      body: getLocalized(item.body, language),
      tag: getLocalized(item.tag, language)
    }));
}

function getStoriesPage(type, language = 'zh') {
  return {
    items: listStories(type, language),
    labels: localizeFields(storiesPageContent, language)
  };
}

module.exports = {
  getStoriesPage,
  listStories
};
