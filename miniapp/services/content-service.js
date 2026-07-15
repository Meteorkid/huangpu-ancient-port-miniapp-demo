const heritageItems = require('../data/heritage');
const routes = require('../data/routes');
const studyTasks = require('../data/study');
const stories = require('../data/stories');
const { getLocalized } = require('../utils/i18n');

const categoryLabels = {
  all: { zh: '全部', en: 'All' },
  port: { zh: '港口', en: 'Port' },
  wharf: { zh: '码头与海关', en: 'Wharf & Customs' },
  merchant: { zh: '行商', en: 'Merchants' },
  village: { zh: '村落', en: 'Village' },
  route: { zh: '贸易路线', en: 'Trade Trail' }
};

function localizeHeritage(item, language) {
  if (!item) {
    return null;
  }

  return {
    id: item.id,
    category: item.category,
    categoryLabel: getLocalized(categoryLabels[item.category], language),
    tone: item.tone,
    title: getLocalized(item.title, language),
    summary: getLocalized(item.summary, language),
    story: (item.story || []).map((paragraph) => getLocalized(paragraph, language)),
    address: getLocalized(item.address, language),
    heritageLevel: getLocalized(item.heritageLevel, language),
    imageUrl: item.imageUrl || '',
    gallery: item.gallery || [],
    routeIds: item.routeIds || [],
    coordinates: item.coordinates || []
  };
}

function localizeRoute(route, language) {
  if (!route) {
    return null;
  }

  return {
    id: route.id,
    title: getLocalized(route.title, language),
    summary: getLocalized(route.summary, language),
    duration: getLocalized(route.duration, language),
    steps: (route.steps || []).map((step, index) => ({
      index: index + 1,
      heritageId: step.heritageId || '',
      title: getLocalized(step.title, language),
      description: getLocalized(step.description, language)
    }))
  };
}

function localizeTask(task, language, completedIds) {
  const completed = completedIds.includes(task.id);

  return {
    id: task.id,
    title: getLocalized(task.title, language),
    description: getLocalized(task.description, language),
    duration: getLocalized(task.duration, language),
    locationId: task.locationId,
    steps: (task.steps || []).map((step) => getLocalized(step, language)),
    extension: getLocalized(task.extension, language),
    completed,
    statusText: completed
      ? (language === 'en' ? 'Completed' : '已完成')
      : (language === 'en' ? 'Mark complete' : '标记完成')
  };
}

function localizeStory(item, language) {
  return {
    id: item.id,
    type: item.type,
    title: getLocalized(item.title, language),
    summary: getLocalized(item.summary, language),
    body: getLocalized(item.body, language),
    tag: getLocalized(item.tag, language)
  };
}

function listHeritage(options = {}) {
  const { category = 'all', language = 'zh', limit } = options;
  const filteredItems = category === 'all'
    ? heritageItems
    : heritageItems.filter((item) => item.category === category);
  const localizedItems = filteredItems.map((item) => localizeHeritage(item, language));

  return typeof limit === 'number' ? localizedItems.slice(0, limit) : localizedItems;
}

function getHeritageById(id, language = 'zh') {
  return localizeHeritage(heritageItems.find((item) => item.id === id), language);
}

function getCategoryOptions(language = 'zh') {
  return Object.keys(categoryLabels).map((id) => ({
    id,
    label: getLocalized(categoryLabels[id], language)
  }));
}

function listRoutes(language = 'zh') {
  return routes.map((route) => localizeRoute(route, language));
}

function getRoutesByHeritageId(heritageId, language = 'zh') {
  return routes
    .filter((route) => route.steps.some((step) => step.heritageId === heritageId))
    .map((route) => localizeRoute(route, language));
}

function listStudyTasks(language = 'zh', completedIds = []) {
  return studyTasks.map((task) => localizeTask(task, language, completedIds));
}

function getStudyPage(language = 'zh', completedIds = []) {
  const completedCount = completedIds.length;

  return {
    eyebrow: language === 'en' ? 'LEARN BY WALKING' : '边走边学',
    title: language === 'en' ? 'Study in the Ancient Port' : '在古港里学习',
    subtitle: language === 'en'
      ? 'Short bilingual tasks turn a walk into a small field study.'
      : '把一段步行变成一次轻量、双语的田野探究。',
    progress: language === 'en'
      ? `${completedCount}/${studyTasks.length} tasks completed`
      : `已完成 ${completedCount}/${studyTasks.length} 项任务`,
    tasks: listStudyTasks(language, completedIds)
  };
}

function listStories(type, language = 'zh') {
  return stories
    .filter((item) => !type || item.type === type)
    .map((item) => localizeStory(item, language));
}

function getFavorites(ids, language = 'zh') {
  return ids
    .map((id) => getHeritageById(id, language))
    .filter(Boolean);
}

function getHomeContent(language = 'zh') {
  const isEnglish = language === 'en';

  return {
    hero: {
      eyebrow: isEnglish ? 'MARITIME SILK ROAD · GUANGZHOU' : '海上丝绸之路 · 广州',
      title: isEnglish ? 'A port village where the world once arrived' : '世界曾在这里靠岸',
      subtitle: isEnglish
        ? 'Walk through Ancient Huangpu Port and read the stories of anchorage, trade, and village life.'
        : '走进黄埔古港，从停泊、通商到村落日常，读懂一座海丝古港的故事。'
    },
    quickActions: [
      {
        id: 'explore',
        label: isEnglish ? 'Explore heritage' : '游古港',
        description: isEnglish ? 'Sites and walking trail' : '点位与步行路线',
        symbol: '⌁'
      },
      {
        id: 'study',
        label: isEnglish ? 'Study walk' : '研学行',
        description: isEnglish ? 'Bilingual field tasks' : '双语田野任务',
        symbol: '◎'
      },
      {
        id: 'stories',
        label: isEnglish ? 'Stories & events' : '故事与活动',
        description: isEnglish ? 'Voices from the village' : '聆听古港记忆',
        symbol: '◇'
      }
    ],
    featuredTitle: isEnglish ? 'Start with these places' : '从这些地方开始',
    featuredSubtitle: isEnglish ? 'A shared route for visitors and learners' : '适合游客与研学团队的共同起点',
    featured: listHeritage({ language, limit: 3 }),
    route: listRoutes(language)[0],
    notice: isEnglish
      ? 'Images and media are being prepared. This demo uses replaceable placeholders.'
      : '图片与多媒体资料正在整理中，本 Demo 使用可替换占位样式。'
  };
}

module.exports = {
  getCategoryOptions,
  getFavorites,
  getHeritageById,
  getHomeContent,
  getRoutesByHeritageId,
  getStudyPage,
  listHeritage,
  listRoutes,
  listStories,
  listStudyTasks
};
