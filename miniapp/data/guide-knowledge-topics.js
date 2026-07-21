const knowledgeTopics = [
  {
    id: 'all',
    label: { zh: '全部', en: 'All' },
    description: { zh: '浏览全部审核知识', en: 'Browse all reviewed knowledge' }
  },
  {
    id: 'port',
    label: { zh: '港口航路', en: 'Port & routes' },
    description: { zh: '锚泊、航道与港口变迁', en: 'Anchorage, navigation, and port change' }
  },
  {
    id: 'trade',
    label: { zh: '贸易制度', en: 'Trade' },
    description: { zh: '海关、商品与全球贸易', en: 'Customs, goods, and global trade' }
  },
  {
    id: 'village',
    label: { zh: '港村生活', en: 'Village life' },
    description: { zh: '街巷、聚落与日常联系', en: 'Lanes, settlement, and daily connections' }
  },
  {
    id: 'architecture',
    label: { zh: '建筑观察', en: 'Architecture' },
    description: { zh: '祠堂、民居与纪念展示', en: 'Halls, homes, and interpretation' }
  },
  {
    id: 'evidence',
    label: { zh: '证据边界', en: 'Evidence' },
    description: { zh: '保护名单、史料与传说辨析', en: 'Inventories, records, and evidence limits' }
  }
];

const validKnowledgeTopicIds = new Set(knowledgeTopics.slice(1).map((item) => item.id));

module.exports = {
  knowledgeTopics,
  validKnowledgeTopicIds
};
