const studyTasks = [
  {
    id: 'canton-system',
    title: {
      zh: '认识“一口通商”',
      en: 'Understand the Canton System'
    },
    description: {
      zh: '在纪念馆或资料页找到三个关键词：停泊、查验、贸易。',
      en: 'Find three keywords in the memorial hall or reading materials: anchorage, inspection, and trade.'
    },
    duration: {
      zh: '15 分钟',
      en: '15 min'
    },
    audience: {
      zh: '留学生 / 高年级学生',
      en: 'International / senior learners'
    },
    difficulty: {
      zh: '进阶理解',
      en: 'Intermediate'
    },
    locationId: 'yuehai-customs',
    steps: [
      {
        zh: '阅读一段展陈或导览介绍。',
        en: 'Read one exhibit label or guide entry.'
      },
      {
        zh: '用自己的话解释黄埔为何重要。',
        en: 'Explain in your own words why Huangpu mattered.'
      }
    ],
    extension: {
      zh: '把答案说给同伴听，再请对方补充一个细节。',
      en: 'Tell your answer to a partner, then ask them to add one detail.'
    }
  },
  {
    id: 'spatial-clues',
    title: {
      zh: '寻找贸易空间线索',
      en: 'Find Trade-space Clues'
    },
    description: {
      zh: '沿古港与直街观察水岸、街巷和建筑如何彼此连接。',
      en: 'Observe how waterfront, lanes, and buildings connect along the port and main street.'
    },
    duration: {
      zh: '25 分钟',
      en: '25 min'
    },
    audience: {
      zh: '中小学生 / 普通游客',
      en: 'K-12 learners / visitors'
    },
    difficulty: {
      zh: '观察入门',
      en: 'Starter'
    },
    locationId: 'huangpu-street',
    steps: [
      {
        zh: '记录一处能看到水路或码头方向的节点。',
        en: 'Record one point where you can see the waterway or wharf direction.'
      },
      {
        zh: '画出港口到街巷的简易箭头图。',
        en: 'Sketch simple arrows from the port to the lanes.'
      }
    ],
    extension: {
      zh: '比较今天的步行体验与历史货物流动可能有何不同。',
      en: 'Compare today’s walking experience with the likely historic movement of goods.'
    }
  },
  {
    id: 'bilingual-guide',
    title: {
      zh: '双语讲解挑战',
      en: 'Bilingual Guide Challenge'
    },
    description: {
      zh: '选择一个点位，用中英文各说出一句核心信息。',
      en: 'Choose one site and introduce one key idea in both Chinese and English.'
    },
    duration: {
      zh: '10 分钟',
      en: '10 min'
    },
    audience: {
      zh: '中外学生结对',
      en: 'Chinese-international pairs'
    },
    difficulty: {
      zh: '表达挑战',
      en: 'Speaking challenge'
    },
    locationId: 'ancient-wharf',
    steps: [
      {
        zh: '从详情页选择一条你认为最重要的信息。',
        en: 'Choose one key fact from a detail page.'
      },
      {
        zh: '与同伴互相讲解并提出一个问题。',
        en: 'Guide a partner and ask each other one question.'
      }
    ],
    extension: {
      zh: '尝试把“海上丝绸之路”解释给第一次听到这个概念的人。',
      en: 'Try explaining the Maritime Silk Road to someone hearing the term for the first time.'
    }
  }
];

module.exports = studyTasks;
