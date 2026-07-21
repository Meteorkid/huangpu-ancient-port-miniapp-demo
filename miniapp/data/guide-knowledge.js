const { additionalKnowledgeEntries } = require('./guide-knowledge-additions');
const { expandedKnowledgeEntries } = require('./guide-knowledge-expansion');

const sourceCatalog = {
  'source-heritage-inventory': {
    id: 'source-heritage-inventory',
    title: {
      zh: '黄埔古港遗迹和黄埔村早期建筑文物本体名单',
      en: 'Inventory of the Ancient Huangpu Port Site and Early Buildings in Huangpu Village'
    },
    publisher: {
      zh: '广州市文化广电旅游局',
      en: 'Guangzhou Municipal Culture, Radio, Television and Tourism Bureau'
    },
    sourceType: 'official',
    sourceLevel: 'A',
    titleTranslationStatus: 'project-translation',
    rightsStatus: 'citation-only',
    url: 'https://wglj.gz.gov.cn/mdjl/cjwt/whyww/content/post_8783118.html',
    accessedAt: '2026-07-19'
  },
  'source-haizhu-port-archive': {
    id: 'source-haizhu-port-archive',
    title: {
      zh: '黄埔村古港（图）',
      en: 'The Ancient Port of Huangpu Village'
    },
    publisher: {
      zh: '广州市海珠区档案局',
      en: 'Haizhu District Archives Bureau'
    },
    sourceType: 'archive',
    sourceLevel: 'A',
    titleTranslationStatus: 'project-translation',
    rightsStatus: 'citation-only',
    url: 'https://www.haizhu.gov.cn/zjhz/msgj/content/post_5733644.html',
    accessedAt: '2026-07-19'
  },
  'source-water-heritage': {
    id: 'source-water-heritage',
    title: {
      zh: '走进水务遗产：两千年长盛繁荣的见证',
      en: 'Exploring Water Heritage: A Witness to Two Millennia of Enduring Prosperity'
    },
    publisher: {
      zh: '广州市水务局',
      en: 'Guangzhou Municipal Water Affairs Bureau'
    },
    sourceType: 'official',
    sourceLevel: 'A',
    titleTranslationStatus: 'project-translation',
    rightsStatus: 'citation-only',
    url: 'https://swj.gz.gov.cn/xxgk/gzdt/content/post_10256916.html',
    accessedAt: '2026-07-19'
  },
  'source-guangzhou-museum-trade': {
    id: 'source-guangzhou-museum-trade',
    title: {
      zh: '见证清代广州外销扇盛况的样板扇',
      en: 'A Sample Fan Bearing Witness to Qing-Era Guangzhou Export-Fan Trade'
    },
    publisher: {
      zh: '广州博物馆',
      en: 'Guangzhou Museum'
    },
    sourceType: 'museum',
    sourceLevel: 'A',
    titleTranslationStatus: 'project-translation',
    rightsStatus: 'citation-only',
    url: 'https://www.guangzhoumuseum.cn/website_cn/web/Resource/findingsDetail.aspx?id=89',
    accessedAt: '2026-07-19'
  },
  'source-memorial-hall': {
    id: 'source-memorial-hall',
    title: {
      zh: '粤海第一关纪念馆',
      en: 'Yuehai First Customs Memorial Hall'
    },
    publisher: {
      zh: '海珠区文化广电旅游体育局',
      en: 'Haizhu District Bureau of Culture, Radio, Television, Tourism and Sports'
    },
    sourceType: 'official',
    sourceLevel: 'A',
    titleTranslationStatus: 'project-translation',
    rightsStatus: 'citation-only',
    url: 'https://www.haizhu.gov.cn/zwgk/zdlyxxgk/whxx/bwg/content/post_9363301.html',
    accessedAt: '2026-07-19'
  },
  'source-port-authority-history': {
    id: 'source-port-authority-history',
    title: {
      zh: '从黄埔古港看广州岁月变迁',
      en: 'Guangzhou’s Port History through Ancient Huangpu Port'
    },
    publisher: {
      zh: '广州市港务局',
      en: 'Guangzhou Port Authority'
    },
    sourceType: 'official',
    sourceLevel: 'A',
    titleTranslationStatus: 'project-translation',
    rightsStatus: 'citation-only',
    url: 'https://gwj.gz.gov.cn/ghzt/gkwh/content/post_10729565.html',
    accessedAt: '2026-07-19'
  },
  'source-village-planning': {
    id: 'source-village-planning',
    title: {
      zh: '海珠名城欢迎您来打卡：传统村落黄埔村',
      en: 'Welcome to Historic Haizhu — Stop 5: Traditional Huangpu Village'
    },
    publisher: {
      zh: '广州市规划和自然资源局海珠区分局',
      en: 'Haizhu Branch of Guangzhou Municipal Planning and Natural Resources Bureau'
    },
    sourceType: 'official',
    sourceLevel: 'A',
    titleTranslationStatus: 'project-translation',
    rightsStatus: 'citation-only',
    url: 'https://ghzyj.gz.gov.cn/sjb/zw/gzdt/content/post_10086409.html',
    accessedAt: '2026-07-19'
  }
};

const baseKnowledgeEntries = [
  {
    id: 'why-ships-anchored',
    topicId: 'port',
    question: {
      zh: '外国商船为什么停泊在黄埔？',
      en: 'Why did foreign ships anchor at Huangpu?'
    },
    aliases: {
      zh: ['外国商船为什么停泊在黄埔', '商船为什么停在黄埔', '黄埔为什么适合停船'],
      en: [
        'why did foreign ships anchor at huangpu',
        'why did merchant ships stop at huangpu',
        'why was huangpu suitable for anchorage'
      ]
    },
    answer: {
      zh: '明代起，广州外港活动逐步转向黄埔洲、琵琶洲一带水域。黄埔水域东有长洲岛屏护，水面较开阔，具备锚泊条件。官方资料还记载，清代外国商船在黄埔水域锚泊、挂号，再由较小船只衔接广州城内贸易区域。这里应理解为一片锚地与口岸系统，而不是所有远洋船都直接靠在今天可见的石岸边。',
      en: 'From the Ming period onward, Guangzhou’s outer-port activity increasingly shifted toward the waters around Huangpuzhou and Pazhou. Sheltered by Changzhou Island to the east, the relatively open waters offered suitable anchorage conditions. Official records also describe foreign merchant ships anchoring and registering in Huangpu waters during the Qing period, with smaller craft linking them to the trading area in Guangzhou. Huangpu should therefore be understood as an anchorage and port system, not as a single stone quay where every ocean-going ship docked.'
    },
    keyPoint: {
      zh: '“停泊在黄埔”指黄埔水域的锚地与口岸系统，不等于全部远洋船直接靠岸。',
      en: '“Anchoring at Huangpu” refers to a wider anchorage and port system, not direct docking by every ocean-going ship.'
    },
    audienceNotes: {
      visitor: {
        zh: '现场可先看水面宽度、岸线与村落入口之间的关系。',
        en: 'At the site, first compare the open water, shoreline, and entrance into the village.'
      },
      study: {
        zh: '研学提示：分别记录“远洋船锚泊、驳船转运、陆上贸易”三种空间线索。',
        en: 'Study prompt: record separate clues for ocean-going anchorage, lighter transport, and land-based trade.'
      },
      international: {
        zh: '术语提示：anchorage 指锚地，lighter 指承担驳运的小型船只。',
        en: 'Term note: an anchorage is an area where ships lie at anchor, while a lighter is a smaller cargo-transfer vessel.'
      }
    },
    sourceIds: ['source-haizhu-port-archive', 'source-port-authority-history'],
    relatedPlaceIds: ['ancient-port', 'ancient-wharf'],
    followUpEntryIds: ['customs-registration', 'canton-system'],
    evidenceStatus: 'supported',
    safetyNote: { zh: '', en: '' },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  },
  {
    id: 'customs-registration',
    topicId: 'trade',
    question: {
      zh: '清代海关如何查验货物？',
      en: 'How did Qing customs inspect goods?'
    },
    aliases: {
      zh: ['清代海关如何查验货物', '黄埔挂号口做什么', '粤海关怎么检查货物'],
      en: [
        'how did qing customs inspect goods',
        'what did the huangpu registration station do',
        'how did yue maritime customs inspect cargo'
      ]
    },
    answer: {
      zh: '现有公开资料能够确认：1685 年粤海关设立后，黄埔村设有挂号口，外国商船在黄埔办理挂号、纳税和相关通关手续。不过，这批来源不足以可靠还原每一项查验步骤、人员编制或处罚规则，因此本导览不补写具体流程。',
      en: 'The reviewed public sources confirm that, after Yuehaiguan, the Qing customs authority administered from Guangzhou, was established in 1685, Huangpu Village had a registration station where foreign merchant ships completed registration, taxation, and related customs formalities. These sources do not reliably reconstruct every inspection step, staffing arrangement, or penalty, so this guide does not invent a detailed procedure.'
    },
    keyPoint: {
      zh: '可以确认挂号、纳税与通关职能，但不能据现有资料虚构逐项查验流程。',
      en: 'Registration, taxation, and customs functions are supported; a step-by-step inspection procedure is not.'
    },
    audienceNotes: {
      visitor: {
        zh: '参观纪念馆时，可围绕“谁管理、管理什么、如何留下记录”阅读展陈。',
        en: 'In the memorial hall, read the displays through three questions: who managed, what was managed, and how was it recorded?'
      },
      study: {
        zh: '研学提示：把史料能够确认的内容与尚不能确认的流程分成两栏记录。',
        en: 'Study prompt: make two columns for what the sources confirm and what remains uncertain.'
      },
      international: {
        zh: '术语提示：本导览暂以 Yuehaiguan 标示“粤海关”，英文译名仍需专业审校。',
        en: 'Term note: this guide uses the transliteration “Yuehaiguan” for 粤海关; an authoritative English rendering still requires specialist review.'
      }
    },
    sourceIds: ['source-water-heritage', 'source-guangzhou-museum-trade'],
    relatedPlaceIds: ['yuehai-customs', 'ancient-wharf'],
    followUpEntryIds: ['canton-system', 'memorial-hall-original'],
    evidenceStatus: 'partially-supported',
    safetyNote: {
      zh: '现有来源不支持还原逐项查验流程、人员编制或处罚细节。',
      en: 'The current sources do not support a step-by-step inspection process, staffing details, or penalties.'
    },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  },
  {
    id: 'canton-system',
    topicId: 'trade',
    question: {
      zh: '“一口通商”和黄埔古港是什么关系？',
      en: 'How was the 1757 single-port trade restriction connected with Ancient Huangpu Port?'
    },
    aliases: {
      zh: ['一口通商和黄埔古港是什么关系', '什么是一口通商', '广州一口通商为什么和黄埔有关'],
      en: [
        'how was the canton system connected with ancient huangpu port',
        'what was the canton system',
        'why was the canton system connected with huangpu'
      ]
    },
    answer: {
      zh: '1757 年清廷限制外国商船经广州一口贸易。这里的“唯一口岸”指广州，而不是说黄埔古港单独等同于整个广州口岸。黄埔水域承担外国商船锚泊、挂号及相关通关环节，是广州口岸体系中的重要节点。',
      en: 'In 1757, the Qing court restricted foreign maritime trade to Guangzhou. This answer addresses that specific single-port trade restriction rather than defining the full Canton System. The authorised port was Guangzhou as a whole; Ancient Huangpu Port was not identical to the entire port system. Huangpu waters served as an important node for anchorage, registration, and related customs procedures.'
    },
    keyPoint: {
      zh: '“一口”是广州口岸体系；黄埔是其中重要的锚泊和管理节点。',
      en: 'The “single port” was Guangzhou’s wider port system; Huangpu was a major anchorage and management node within it.'
    },
    audienceNotes: {
      visitor: {
        zh: '可把水岸锚地、粤海关管理与广州城内贸易区连成一条链理解。',
        en: 'Read the anchorage, customs administration, and Guangzhou trading area as one connected chain.'
      },
      study: {
        zh: '研学提示：画出“黄埔锚地—海关手续—广州贸易区”的流程图，并标出资料边界。',
        en: 'Study prompt: draw an anchorage–customs–trading-area flow and mark where evidence becomes uncertain.'
      },
      international: {
        zh: '本回答只解释 1757 年的一口通商限制，不定义 Canton System 的完整范围，也不把它简化为黄埔单一地点的制度。',
        en: 'This guide does not reduce the full Canton System to Huangpu or to the single-port restriction alone.'
      }
    },
    sourceIds: ['source-water-heritage', 'source-guangzhou-museum-trade'],
    relatedPlaceIds: ['ancient-port', 'ancient-wharf', 'yuehai-customs'],
    followUpEntryIds: ['why-ships-anchored', 'customs-registration'],
    evidenceStatus: 'supported',
    safetyNote: { zh: '', en: '' },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  },
  {
    id: 'memorial-hall-original',
    topicId: 'architecture',
    question: {
      zh: '粤海第一关纪念馆是清代原建筑吗？',
      en: 'Is Yuehai First Customs Memorial Hall an original Qing building?'
    },
    aliases: {
      zh: ['粤海第一关纪念馆是清代原建筑吗', '粤海第一关是原来的海关吗', '纪念馆是不是清代留下来的'],
      en: [
        'is yuehai first customs memorial hall an original qing building',
        'is the memorial hall the original customs building',
        'did the memorial hall survive from the qing dynasty'
      ]
    },
    answer: {
      zh: '不是。海珠区政府资料明确说明，今天的粤海第一关纪念馆是依据历史资料修建的仿古建筑群，并在 2006 年黄埔古港景观区建设中形成。它用于展示相关历史，不能当作从清代原址原样保存至今的海关建筑。',
      en: 'No. Haizhu District’s official account states that today’s Yuehai First Customs Memorial Hall is a historic-style complex built from historical reference material as part of the 2006 Ancient Huangpu Port scenic-area project. It interprets the history but is not an original Qing customs building preserved unchanged on the site.'
    },
    keyPoint: {
      zh: '纪念馆是依据历史资料修建的展示建筑，不是清代原建筑。',
      en: 'The memorial hall is a modern historic-style interpretive complex, not an original Qing building.'
    },
    audienceNotes: {
      visitor: {
        zh: '参观时可区分“历史发生地”“展示建筑”和“原存文物”三种概念。',
        en: 'During the visit, distinguish among a historic setting, an interpretive building, and surviving original fabric.'
      },
      study: {
        zh: '研学提示：寻找现场哪些信息在讲历史，哪些部分属于现代仿古建设或展示设计。',
        en: 'Study prompt: identify which elements communicate history and which belong to modern historic-style construction or exhibition design.'
      },
      international: {
        zh: '术语提示：historic-style interpretive complex 表示具有仿古风格的现代展示建筑群。',
        en: 'Term note: “historic-style interpretive complex” describes a modern exhibition complex designed in a historic style.'
      }
    },
    sourceIds: ['source-memorial-hall'],
    relatedPlaceIds: ['yuehai-customs'],
    followUpEntryIds: ['customs-registration', 'port-location'],
    evidenceStatus: 'supported',
    safetyNote: { zh: '', en: '' },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  },
  {
    id: 'port-location',
    topicId: 'port',
    question: {
      zh: '黄埔古港在哪里？',
      en: 'Where is Ancient Huangpu Port?'
    },
    aliases: {
      zh: ['黄埔古港在哪里', '黄埔古港在黄埔区吗', '黄埔古港属于哪个区'],
      en: [
        'where is ancient huangpu port',
        'is ancient huangpu port in huangpu district',
        'which district is ancient huangpu port in'
      ]
    },
    answer: {
      zh: '黄埔古港位于广州市海珠区黄埔村。官方文物本体名单把黄埔古港遗址登记在黄埔村石基渡口一带。它不在今天行政区划中的广州市黄埔区，规划行程时要注意名称相同造成的混淆。',
      en: 'Ancient Huangpu Port is in Huangpu Village, Haizhu District, Guangzhou. The official heritage inventory locates the port site around Shiji Ferry in Huangpu Village. It is not in today’s Huangpu District, so visitors should watch for the duplicate place name when planning a trip.'
    },
    keyPoint: {
      zh: '古港在海珠区黄埔村，不在黄埔区。',
      en: 'The ancient port is in Huangpu Village, Haizhu District—not Huangpu District.'
    },
    audienceNotes: {
      visitor: {
        zh: '出发前请按“海珠区黄埔古港”核对导航目的地，并以现场开放信息为准。',
        en: 'Before travelling, verify that your destination is Ancient Huangpu Port in Haizhu District and follow current on-site access notices.'
      },
      study: {
        zh: '研学提示：比较历史地名与今天行政区名，记录两者为何容易混淆。',
        en: 'Study prompt: compare the historical place name with today’s district name and note why they are easily confused.'
      },
      international: {
        zh: '英文检索时建议同时使用 Huangpu Village 与 Haizhu District 两个限定词。',
        en: 'When searching in English, include both “Huangpu Village” and “Haizhu District.”'
      }
    },
    sourceIds: ['source-heritage-inventory'],
    relatedPlaceIds: ['ancient-port'],
    followUpEntryIds: ['why-ships-anchored', 'port-village'],
    evidenceStatus: 'supported',
    safetyNote: { zh: '', en: '' },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  },
  {
    id: 'port-village',
    topicId: 'village',
    question: {
      zh: '港口贸易怎样影响黄埔村？',
      en: 'How did port trade shape Huangpu Village?'
    },
    aliases: {
      zh: ['港口贸易怎样影响黄埔村', '古港和黄埔村有什么关系', '贸易如何进入黄埔村生活'],
      en: [
        'how did port trade shape huangpu village',
        'what is the relationship between the port and huangpu village',
        'how did trade enter daily life in huangpu village'
      ]
    },
    answer: {
      zh: '黄埔古港不是脱离村落的单一景点。官方规划与文物资料把码头遗址、早期建筑和传统街巷放在同一保护语境中：水岸历史上承担锚泊与口岸活动，村内街巷、民居和宗族空间则留下人口往来与地方生活的线索。但不能据此断言今天每一栋建筑或商铺都直接延续自清代贸易。',
      en: 'Ancient Huangpu Port is not an isolated waterfront attraction. Official planning and heritage records place the port site, early buildings, and traditional lanes within one conservation setting: the waterfront supported anchorage and port activity, while village lanes, residences, and clan spaces preserve clues to movement and local life. This does not mean that every building or shop visible today is a direct survival of Qing-era trade.'
    },
    keyPoint: {
      zh: '读懂黄埔古港要把水岸、街巷和村落建筑放在一起，同时避免把所有现状都当成清代原貌。',
      en: 'Read the waterfront, lanes, and village buildings together, without assuming that everything visible today survives unchanged from the Qing period.'
    },
    audienceNotes: {
      visitor: {
        zh: '建议从水岸步行进入直街，用方向、尺度和建筑界面观察港村关系。',
        en: 'Walk from the waterfront into the main street and compare direction, scale, and building fronts.'
      },
      study: {
        zh: '研学提示：分别寻找一项水岸证据、一项街巷证据和一项建筑证据。',
        en: 'Study prompt: find one waterfront clue, one lane clue, and one building clue.'
      },
      international: {
        zh: '比较视角：把黄埔理解为港口与聚落相互联系的整体环境，而非单一纪念物。',
        en: 'Comparative lens: read Huangpu as an interconnected port-and-settlement setting rather than as a single monument.'
      }
    },
    sourceIds: ['source-heritage-inventory', 'source-village-planning'],
    relatedPlaceIds: ['ancient-port', 'huangpu-street', 'merchant-residence'],
    followUpEntryIds: ['port-location', 'canton-system'],
    evidenceStatus: 'partially-supported',
    safetyNote: {
      zh: '现有整体保护资料不能证明今天每一栋建筑或商铺都直接延续自清代贸易。',
      en: 'The current conservation sources do not prove that every present-day building or shop directly survives from Qing-era trade.'
    },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  }
];

const knowledgeEntries = [
  ...baseKnowledgeEntries,
  ...additionalKnowledgeEntries,
  ...expandedKnowledgeEntries
];

module.exports = {
  knowledgeEntries,
  sourceCatalog
};
