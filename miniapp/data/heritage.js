const heritageItems = [
  {
    id: 'ancient-port',
    category: 'port',
    tone: 'teal',
    title: {
      zh: '黄埔古港',
      en: 'Ancient Huangpu Port'
    },
    summary: {
      zh: '珠江北岸的海丝口岸节点，见证广州连接世界的航路记忆。',
      en: 'A Maritime Silk Road port on the Pearl River, connecting Guangzhou with the world.'
    },
    story: [
      {
        zh: '黄埔古港与黄埔村共同构成一处持续发展的港口型文化遗产聚落。这里不只是岭南古村，也是商船停泊、货物转运和人员往来的历史空间。',
        en: 'Ancient Huangpu Port and its village form a living port heritage settlement. It was more than a Lingnan village: ships anchored here, goods moved through it, and people from different places met here.'
      },
      {
        zh: '以港口、码头、行商、村落和贸易路线为线索，才能读懂古港如何参与海上丝绸之路的长时段交流。',
        en: 'Port, wharf, merchants, village, and trade routes together reveal how Huangpu participated in the Maritime Silk Road over time.'
      }
    ],
    address: {
      zh: '广州市海珠区黄埔村',
      en: 'Huangpu Village, Haizhu District, Guangzhou'
    },
    heritageLevel: {
      zh: '传统村落与海丝文化节点',
      en: 'Traditional village and Maritime Silk Road node'
    },
    imageUrl: '',
    gallery: [],
    routeIds: ['trade-route'],
    coordinates: [113.3949, 23.0922]
  },
  {
    id: 'ancient-wharf',
    category: 'wharf',
    tone: 'sand',
    title: {
      zh: '古港码头遗址',
      en: 'Ancient Wharf Site'
    },
    summary: {
      zh: '从水岸出发，理解商船停泊、货物装卸与贸易秩序。',
      en: 'A waterfront starting point for understanding anchorage, loading, and trade order.'
    },
    story: [
      {
        zh: '清代“一口通商”时期，外国商船在黄埔水域停泊，港口空间承担了衔接水路、查验与贸易活动的重要功能。',
        en: 'During the Qing-era Canton System, foreign ships anchored in Huangpu waters. The port linked waterways, inspection, and trade.'
      },
      {
        zh: '码头不应只被当作拍照背景。它是理解港口系统如何运转的第一处线索。',
        en: 'The wharf is more than a photo backdrop. It is the first clue to how the port system worked.'
      }
    ],
    address: {
      zh: '黄埔古港水岸区域',
      en: 'Waterfront area of Ancient Huangpu Port'
    },
    heritageLevel: {
      zh: '口岸遗迹',
      en: 'Port heritage'
    },
    imageUrl: '',
    gallery: [],
    routeIds: ['trade-route'],
    coordinates: [113.3947, 23.0919]
  },
  {
    id: 'yuehai-customs',
    category: 'wharf',
    tone: 'brick',
    title: {
      zh: '粤海第一关纪念馆',
      en: 'Yuehai First Customs Memorial Hall'
    },
    summary: {
      zh: '从制度与物品的流动，看见清代广州口岸的全球贸易网络。',
      en: 'Trace a global trade network through the customs system and circulating goods.'
    },
    story: [
      {
        zh: '黄埔是清代广州口岸体系的重要组成部分。纪念馆所呈现的通关、税务和贸易叙事，帮助观众把一处村落放回更广阔的世界史视野。',
        en: 'Huangpu was an important part of Qing-era Guangzhou’s port system. Customs, taxation, and trade stories place the village within a wider global history.'
      },
      {
        zh: '研学时可从“谁在查验、查验什么、货物去向何处”三个问题切入。',
        en: 'For study visits, start with three questions: who inspected, what was inspected, and where did the goods go?'
      }
    ],
    address: {
      zh: '黄埔村内，近古港码头',
      en: 'Inside Huangpu Village, near the ancient wharf'
    },
    heritageLevel: {
      zh: '海丝通商展示点',
      en: 'Maritime trade interpretation site'
    },
    imageUrl: '',
    gallery: [],
    routeIds: ['trade-route'],
    coordinates: [113.3952, 23.0924]
  },
  {
    id: 'huangpu-street',
    category: 'village',
    tone: 'jade',
    title: {
      zh: '黄埔直街',
      en: 'Huangpu Main Street'
    },
    summary: {
      zh: '沿古街行走，寻找港口贸易如何进入村落日常。',
      en: 'Walk the old street to see how port trade entered village life.'
    },
    story: [
      {
        zh: '黄埔直街连接码头与村内生活空间。街巷、宅院和店铺共同保留着港口贸易与岭南村落相互塑造的痕迹。',
        en: 'Huangpu Main Street connects the wharf with village life. Lanes, residences, and shops retain traces of the relationship between port trade and Lingnan settlement.'
      },
      {
        zh: '建议放慢脚步观察镬耳屋、巷道尺度与公共空间，并思考这些空间与商贸、人群往来的关系。',
        en: 'Slow down to observe wok-ear gables, lane scale, and shared spaces, then consider their links to commerce and mobility.'
      }
    ],
    address: {
      zh: '黄埔村核心街巷',
      en: 'Central lanes of Huangpu Village'
    },
    heritageLevel: {
      zh: '村落格局',
      en: 'Village fabric'
    },
    imageUrl: '',
    gallery: [],
    routeIds: ['trade-route'],
    coordinates: [113.3954, 23.0928]
  },
  {
    id: 'merchant-residence',
    category: 'merchant',
    tone: 'amber',
    title: {
      zh: '行商遗存',
      en: 'Merchant Heritage'
    },
    summary: {
      zh: '从商人与居所，看见贸易财富、侨乡网络和地方记忆。',
      en: 'Read trade wealth, overseas networks, and local memory through merchants and their residences.'
    },
    story: [
      {
        zh: '黄埔村内留存的行商关联建筑，是连接贸易制度与私人生活的重要线索。它们提示我们，港口的影响不仅存在于水岸，也进入了居住与宗族空间。',
        en: 'Merchant-related buildings in Huangpu connect trade institutions with private life. They show that the port’s influence reached beyond the waterfront into homes and clan spaces.'
      },
      {
        zh: '示例内容仅用于导览叙事，具体开放情况与建筑信息应以现场公示为准。',
        en: 'This sample is for interpretation only. Opening status and building information should follow on-site notices.'
      }
    ],
    address: {
      zh: '黄埔村历史建筑片区',
      en: 'Historic building area of Huangpu Village'
    },
    heritageLevel: {
      zh: '行商与侨乡记忆',
      en: 'Merchant and overseas-Chinese memory'
    },
    imageUrl: '',
    gallery: [],
    routeIds: ['trade-route'],
    coordinates: [113.3958, 23.0931]
  },
  {
    id: 'feng-ancestral-hall',
    category: 'village',
    tone: 'terracotta',
    title: {
      zh: '文堦冯公祠',
      en: 'Wenjia Feng Ancestral Hall'
    },
    summary: {
      zh: '一处清代祠堂建筑，呈现村落宗族空间与建筑技艺。',
      en: 'A Qing-era ancestral hall revealing clan space and architectural craft in the village.'
    },
    story: [
      {
        zh: '文堦冯公祠是黄埔古港遗迹和黄埔村早期建筑的组成部分，现有资料记载其建于清代。',
        en: 'Wenjia Feng Ancestral Hall is part of the Huangpu Port heritage and an early Huangpu Village building, recorded as dating from the Qing dynasty.'
      },
      {
        zh: '观看祠堂时，除观察屋顶、砖木石结构和灰塑，也可讨论宗族空间如何与村落的经济联系相互影响。',
        en: 'Beyond the roof, brick-wood-stone structure, and plaster decoration, consider how clan spaces and village economic ties influenced one another.'
      }
    ],
    address: {
      zh: '黄埔村乐善里附近',
      en: 'Near Leshanli, Huangpu Village'
    },
    heritageLevel: {
      zh: '广州市文物保护单位（示例资料）',
      en: 'Guangzhou cultural relic protection unit (sample data)'
    },
    imageUrl: '',
    gallery: [],
    routeIds: ['trade-route'],
    coordinates: [113.3961, 23.0933]
  },
  {
    id: 'trade-route',
    category: 'route',
    tone: 'navy',
    title: {
      zh: '一口通商贸易线',
      en: 'Canton Trade Trail'
    },
    summary: {
      zh: '用一条步行线串起停泊、查验、街市与村落记忆。',
      en: 'A walking trail linking anchorage, customs, market streets, and village memory.'
    },
    story: [
      {
        zh: '这是一条用于理解古港整体逻辑的叙事路线，而非实时导航。建议根据现场开放和交通情况调整步行顺序。',
        en: 'This is an interpretive route rather than live navigation. Adjust the walking order according to on-site access and traffic.'
      }
    ],
    address: {
      zh: '古港—直街—纪念馆—村落',
      en: 'Port – Main Street – Memorial Hall – Village'
    },
    heritageLevel: {
      zh: '推荐导览路线',
      en: 'Recommended interpretation route'
    },
    imageUrl: '',
    gallery: [],
    routeIds: ['trade-route'],
    coordinates: []
  }
];

module.exports = heritageItems;
