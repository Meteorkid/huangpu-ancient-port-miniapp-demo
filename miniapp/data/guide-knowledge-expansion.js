const expandedKnowledgeEntries = [
  {
    id: 'port-history-timeline',
    topicId: 'port',
    question: {
      zh: '黄埔古港历史可以怎样分阶段理解？',
      en: 'How can the history of Ancient Huangpu Port be read in stages?'
    },
    aliases: {
      zh: ['黄埔古港历史可以怎样分阶段理解', '黄埔古港有哪些重要时间点', '黄埔古港历史时间线'],
      en: ['how can the history of ancient huangpu port be read in stages', 'what are the key dates in huangpu port history', 'huangpu port history timeline']
    },
    answer: {
      zh: '现有官方资料给出几个可核对的节点：宋代以后黄埔村已与海外贸易发生联系；明清时期逐步成为广州外港；1685 年粤海关在黄埔设置挂号口；1757 年后黄埔成为广州一口通商体系的重要环节；鸦片战争后，贸易格局变化、港区淤塞与大型船舶需求共同推动古港衰落，清同治年间挂号口迁往长洲岛北岸。这是一条便于理解的阶段线索，不是逐年编年史。',
      en: 'The reviewed official sources provide several verifiable markers. Huangpu Village was connected with overseas trade after the Song period, gradually developed into an outer port of Guangzhou in the Ming and Qing periods, received a Yuehaiguan registration station in 1685, and became an important node in Guangzhou’s single-port trade system after 1757. After the Opium War, shifts in trade, silting, and the needs of larger ships contributed to decline; the registration station later moved to the north shore of Changzhou Island during the Tongzhi reign. This is a staged reading, not a year-by-year chronicle.'
    },
    keyPoint: {
      zh: '用“贸易联系—外港形成—海关管理—一口通商—港区迁移”理解主要变化。',
      en: 'Use five stages: trade connections, outer-port growth, customs administration, single-port trade, and port relocation.'
    },
    audienceNotes: {
      visitor: { zh: '参观时可把每个时间节点对应到水岸、纪念馆或村落中的一处线索。', en: 'Match each stage with one clue at the waterfront, memorial hall, or village.' },
      study: { zh: '研学提示：制作五节点时间轴，并为每个节点标出对应来源。', en: 'Study prompt: make a five-marker timeline and attach a source to each marker.' },
      international: { zh: '比较视角：港口地位会随制度、航道和船舶尺度共同变化。', en: 'Comparative lens: a port’s role changes with institutions, waterways, and vessel scale.' }
    },
    sourceIds: ['source-water-heritage', 'source-port-authority-history'],
    relatedPlaceIds: ['ancient-port', 'ancient-wharf', 'yuehai-customs'],
    followUpEntryIds: ['customs-registration', 'port-decline'],
    evidenceStatus: 'partially-supported',
    safetyNote: {
      zh: '时间线只概括现有来源明确提到的节点，不补写节点之间的具体事件。',
      en: 'The timeline summarises only markers stated in the reviewed sources and does not invent events between them.'
    },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-20'
  },
  {
    id: 'port-supporting-offices',
    topicId: 'trade',
    question: {
      zh: '黄埔挂号口周边有哪些管理设施？',
      en: 'Which administrative facilities were associated with the Huangpu registration station?'
    },
    aliases: {
      zh: ['黄埔挂号口周边有哪些管理设施', '黄埔税馆夷务所买办馆是什么', '黄埔古港有哪些海关设施'],
      en: ['which administrative facilities were associated with the huangpu registration station', 'what were the huangpu tax office foreign affairs office and comprador house', 'what customs facilities did huangpu port have']
    },
    answer: {
      zh: '广州市水务局资料提到，黄埔古港曾有黄埔税馆、夷务所和买办馆等设施，外国商船在相关管理体系中办理报关、卸转货物和缴税等手续。现有页面能够说明这些设施名称及其与口岸管理的关联，但不足以恢复每座建筑的准确位置、内部组织和完整办事流程。',
      en: 'A Guangzhou Water Affairs Bureau account names the Huangpu tax office, a foreign-affairs office, and a comprador house among facilities associated with the port. Foreign merchant ships completed customs declaration, cargo transfer, and tax procedures within the wider management system. The page supports the names and their port-administration context, but not the exact location, internal organisation, or complete workflow of each building.'
    },
    keyPoint: {
      zh: '设施名称有来源，具体空间和逐项流程仍需更细的档案。',
      en: 'The facility names are sourced; their precise spatial arrangement and procedures need more detailed archives.'
    },
    audienceNotes: {
      visitor: { zh: '在纪念馆中可先区分“税收、对外交涉、贸易协助”三类角色。', en: 'At the memorial hall, distinguish taxation, foreign liaison, and trade assistance.' },
      study: { zh: '研学提示：只依据展签和来源填写设施职能，未知处保留空白。', en: 'Study prompt: assign functions only when a label or source supports them; leave unknowns blank.' },
      international: { zh: '术语提示：comprador 是特定历史贸易语境中的中介角色，不等于现代采购员。', en: 'Term note: comprador describes an intermediary in a specific historical trade context, not simply a modern buyer.' }
    },
    sourceIds: ['source-water-heritage'],
    relatedPlaceIds: ['ancient-wharf', 'yuehai-customs'],
    followUpEntryIds: ['customs-registration', 'memorial-hall-composition'],
    evidenceStatus: 'partially-supported',
    safetyNote: {
      zh: '现有来源不支持复原各设施的准确位置、人员编制或逐项办事流程。',
      en: 'The current source does not support exact locations, staffing, or a step-by-step procedure for each facility.'
    },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-20'
  },
  {
    id: 'ship-count-scope',
    topicId: 'trade',
    question: {
      zh: '一口通商时期有多少外国商船停泊黄埔？',
      en: 'How many foreign merchant ships anchored at Huangpu during the single-port trade period?'
    },
    aliases: {
      zh: ['一口通商时期有多少外国商船停泊黄埔', '黄埔古港停过多少外国船', '五千多艘商船的数据怎么理解'],
      en: ['how many foreign merchant ships anchored at huangpu during the single port trade period', 'how many foreign ships stopped at ancient huangpu port', 'how should the figure of more than five thousand ships be understood']
    },
    answer: {
      zh: '广州市水务局的公开介绍写明，在广州一口通商的八十多年间，停泊黄埔古港的外国商船共计五千多艘。这个数字适合用来认识长期贸易规模；当前项目没有取得逐船清单或统计口径说明，因此不把它拆分成年均数量，也不据此推算船员、货值或国别比例。',
      en: 'A public account from the Guangzhou Water Affairs Bureau states that more than 5,000 foreign merchant ships anchored at Huangpu over the more than eighty years of Guangzhou’s single-port trade period. The figure is useful as an indicator of long-term scale. This project does not have a ship-by-ship register or an explanation of the counting method, so it does not derive annual averages, crew totals, cargo values, or national shares.'
    },
    keyPoint: {
      zh: '“五千多艘”用于理解长期规模，不应在缺少原始统计时继续推算。',
      en: '“More than 5,000” indicates long-term scale and should not be extended into unsupported calculations.'
    },
    audienceNotes: {
      visitor: { zh: '把这个数量与锚地范围联系起来，不要想象为五千艘船同时靠岸。', en: 'Relate the number to the wider anchorage; it does not mean 5,000 ships were docked at once.' },
      study: { zh: '研学提示：写出这个统计能回答和不能回答的问题各两项。', en: 'Study prompt: list two questions this statistic can answer and two it cannot.' },
      international: { zh: '证据提示：总量、统计时段与统计方法是解读港口数据的三个不同维度。', en: 'Evidence lens: total count, time span, and counting method are three separate dimensions of port statistics.' }
    },
    sourceIds: ['source-water-heritage'],
    relatedPlaceIds: ['ancient-port', 'ancient-wharf'],
    followUpEntryIds: ['why-ships-anchored', 'canton-system'],
    evidenceStatus: 'partially-supported',
    safetyNote: {
      zh: '当前来源未附逐船名录与统计方法，不据该数字进行二次推算。',
      en: 'The current source does not include a ship register or counting method, so no secondary calculations are made.'
    },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-20'
  },
  {
    id: 'gothenburg-landscape',
    topicId: 'evidence',
    question: {
      zh: '2006 年“哥德堡号”重访与今天的古港景观有什么关系？',
      en: 'How did the 2006 Götheborg visit relate to today’s port landscape?'
    },
    aliases: {
      zh: ['2006年哥德堡号重访与今天的古港景观有什么关系', '哥德堡号为什么和粤海第一关纪念馆有关', '黄埔古港景观区什么时候建设'],
      en: ['how did the 2006 gotheborg visit relate to todays port landscape', 'why is gotheborg connected with the memorial hall', 'when was the huangpu port scenic area developed']
    },
    answer: {
      zh: '海珠区文旅部门资料记载，为迎接瑞典“哥德堡号”仿古商船在 2006 年重访广州，广州和海珠对古黄埔港范围进行了综合整治，建设内容包括古港公园、重访纪念雕塑、亲水堤岸和粤海第一关纪念馆。因此，今天的景观同时包含历史遗址、后来的环境整治和面向公众的解释展示，不能全部当作清代原貌。',
      en: 'Haizhu’s cultural authority records that Guangzhou and Haizhu carried out a coordinated improvement project around the old port for the replica Götheborg’s return visit in 2006. The project included the port park, a commemorative sculpture, a waterfront embankment, and the Yuehai First Customs Memorial Hall. The present landscape therefore combines heritage remains, later landscape works, and public interpretation; it should not all be read as surviving Qing fabric.'
    },
    keyPoint: {
      zh: '今天的古港景观由遗址、2006 年前后整治和纪念展示共同组成。',
      en: 'Today’s landscape combines heritage remains, work undertaken around 2006, and commemorative interpretation.'
    },
    audienceNotes: {
      visitor: { zh: '观察时可尝试区分遗址标识、仿古建筑和现代亲水景观。', en: 'Try to distinguish heritage markers, historic-style buildings, and modern waterfront landscaping.' },
      study: { zh: '研学提示：给现场要素标注“遗址、展示、现代景观”三类，不确定时写待核查。', en: 'Study prompt: label features as remains, interpretation, or modern landscape; mark uncertainty for review.' },
      international: { zh: '比较视角：纪念性重访也会改变公众今天如何观看历史港口。', en: 'Comparative lens: a commemorative return visit can reshape how the public encounters a historic port.' }
    },
    sourceIds: ['source-memorial-hall', 'source-water-heritage'],
    relatedPlaceIds: ['ancient-port', 'yuehai-customs'],
    followUpEntryIds: ['memorial-hall-original', 'heritage-protection'],
    evidenceStatus: 'partially-supported',
    safetyNote: {
      zh: '本回答只说明 2006 年重访与景观建设关系，不扩写原船航行细节。',
      en: 'This answer covers the relationship between the 2006 visit and landscape development, not the original ship’s voyage details.'
    },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-20'
  },
  {
    id: 'haibang-east-inscription',
    topicId: 'evidence',
    question: {
      zh: '“海傍东约”石刻能说明什么？',
      en: 'What can the “Haibang East Ward” inscription tell us?'
    },
    aliases: {
      zh: ['海傍东约石刻能说明什么', '海傍东约是什么', '咸丰四年海傍东约石刻'],
      en: ['what can the haibang east ward inscription tell us', 'what is haibang east ward', 'haibang east ward inscription from the fourth xianfeng year']
    },
    answer: {
      zh: '海珠区档案资料记载，现存门楼石刻可见“海傍东约”和“咸丰四年仲秋”等文字；水务资料也提到这块标志在景观区仍可辨认。它能支持这里曾使用“海傍东约”这一社区空间名称，并留下咸丰四年的纪年线索，但仅凭这几个字不能还原门楼最初创建年代、完整重修经过或街区全部边界。',
      en: 'The Haizhu archive account records surviving gate inscriptions reading “Haibang East Ward” and “mid-autumn of the fourth Xianfeng year”; a Water Affairs Bureau account also notes that the marker remains legible in the scenic area. The inscription supports the use of “Haibang East Ward” as a local spatial name and preserves a dated clue, but these words alone cannot reconstruct the gate’s first construction, full rebuilding history, or every boundary of the ward.'
    },
    keyPoint: {
      zh: '石刻提供名称与纪年证据，不等于一份完整街区史。',
      en: 'The inscription provides a place name and dated evidence, not a complete history of the neighbourhood.'
    },
    audienceNotes: {
      visitor: { zh: '现场先辨认文字、位置和材料，不用想象补全缺失内容。', en: 'First record the words, location, and material without imaginatively filling gaps.' },
      study: { zh: '研学提示：分别记录“看见的文字”和“资料作出的解释”。', en: 'Study prompt: separate the words you see from the interpretation supplied by sources.' },
      international: { zh: '证据提示：dated inscription 是有纪年的题刻，但纪年未必等于建筑初建年份。', en: 'Evidence note: a dated inscription does not necessarily date the building’s first construction.' }
    },
    sourceIds: ['source-haizhu-port-archive', 'source-water-heritage'],
    relatedPlaceIds: ['huangpu-street', 'ancient-wharf'],
    followUpEntryIds: ['haibang-street', 'historic-stone-records'],
    evidenceStatus: 'partially-supported',
    safetyNote: {
      zh: '纪年文字不能单独证明门楼初建年份或完整修缮史。',
      en: 'The dated wording alone does not establish the gate’s first construction date or full repair history.'
    },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-20'
  },
  {
    id: 'historic-stone-records',
    topicId: 'evidence',
    question: {
      zh: '黄埔村现存石碑能提供哪些历史线索？',
      en: 'What historical clues can surviving steles in Huangpu Village provide?'
    },
    aliases: {
      zh: ['黄埔村现存石碑能提供哪些历史线索', '道光十七年石碑记录了什么', '黄埔古港英文石碑是什么'],
      en: ['what historical clues can surviving steles in huangpu village provide', 'what did the 1837 stele record', 'what is the english stele at ancient huangpu port']
    },
    answer: {
      zh: '海珠区档案资料提到，村内有一方道光十七年（1837）立石，文字涉及当时交通，另有英文石碑等遗物。这些信息说明碑刻可以成为研究交通与跨文化接触的入口；但当前审核页面没有提供完整释文、拓片或作者信息，所以本导览不复述碑文，也不判断英文碑的具体来历。',
      en: 'A Haizhu archive account mentions a stele erected in 1837 whose text concerns transport at the time, as well as an English-language stele among surviving remains. These references make inscriptions useful starting points for studying transport and cross-cultural contact. The reviewed page does not provide full transcriptions, rubbings, or authorship, so this guide neither quotes the text nor assigns a specific origin to the English stele.'
    },
    keyPoint: {
      zh: '碑刻是研究入口；没有完整释文时，不应替它补写内容。',
      en: 'Steles are research starting points; without full transcriptions, their contents should not be invented.'
    },
    audienceNotes: {
      visitor: { zh: '观察碑刻时不要触摸，可记录文字方向、材质和现场说明牌。', en: 'Do not touch inscriptions; record text direction, material, and nearby interpretation.' },
      study: { zh: '研学提示：拍摄或抄录须遵守现场规定，并把可辨文字与推测分开。', en: 'Study prompt: follow site rules for recording and separate legible text from conjecture.' },
      international: { zh: '比较视角：多语言碑刻可能提示交流，但语言本身不能证明作者身份。', en: 'Comparative lens: a multilingual inscription may indicate contact, but language alone does not identify its author.' }
    },
    sourceIds: ['source-haizhu-port-archive'],
    relatedPlaceIds: ['ancient-port', 'huangpu-street'],
    followUpEntryIds: ['haibang-east-inscription', 'fengpu-legend'],
    evidenceStatus: 'partially-supported',
    safetyNote: {
      zh: '缺少完整释文与实物复核，不确认碑文细节和英文碑来历。',
      en: 'Without a full transcription and object-level review, details of the texts and the English stele’s origin remain unconfirmed.'
    },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-20'
  },
  {
    id: 'port-temple-clues',
    topicId: 'architecture',
    question: {
      zh: '黄埔村的庙宇怎样帮助理解古港？',
      en: 'How can temples in Huangpu Village help us understand the port?'
    },
    aliases: {
      zh: ['黄埔村的庙宇怎样帮助理解古港', '北帝庙和黄埔古港有什么关系', '洪圣庙天后庙留下什么港口线索'],
      en: ['how can temples in huangpu village help us understand the port', 'how is the northern emperor temple connected with huangpu port', 'what port clues remain at the hongsheng and tin hau temples']
    },
    answer: {
      zh: '官方资料把黄埔直街原有庙宇与航海、海外贸易联系起来，并指出现存北帝庙碑记包含海外贸易征税史料；档案资料还提到洪圣庙、天后庙遗存具有古港特征。它们可以提示港口社区的信仰、航运和公共空间曾相互联系，但现有来源不足以还原每座庙宇的全部仪式、年代和原始建筑范围。',
      en: 'Official accounts connect former temples along Huangpu Main Street with navigation and overseas trade, and note that an inscription in the surviving Northern Emperor Temple contains material on taxation of overseas trade. The archive account also identifies remains of Hongsheng and Tin Hau temples as port-related clues. Together they suggest links among belief, shipping, and public space in a port community, but the current sources do not reconstruct every ritual, date, or original building extent.'
    },
    keyPoint: {
      zh: '庙宇是港口社区生活的证据之一，不能只当装饰或直接等同航海设施。',
      en: 'Temples are one form of evidence for port-community life; they are neither mere decoration nor navigation facilities themselves.'
    },
    audienceNotes: {
      visitor: { zh: '现场尊重宗教空间，先阅读碑记和说明，不影响正在进行的活动。', en: 'Respect active religious space; read inscriptions and labels without disrupting activities.' },
      study: { zh: '研学提示：记录建筑、碑记和地方活动三类证据，避免只凭名称下结论。', en: 'Study prompt: record architectural, inscriptional, and community-activity evidence rather than relying on names alone.' },
      international: { zh: '比较视角：港口宗教空间常同时承担信仰、社区和记忆功能。', en: 'Comparative lens: religious spaces in ports can carry devotional, community, and memory functions.' }
    },
    sourceIds: ['source-water-heritage', 'source-haizhu-port-archive'],
    relatedPlaceIds: ['huangpu-street', 'ancient-port'],
    followUpEntryIds: ['huangpu-street-layout', 'historic-stone-records'],
    evidenceStatus: 'partially-supported',
    safetyNote: {
      zh: '现有来源不支持还原各庙宇完整仪式、年代或历史建筑范围。',
      en: 'The current sources do not support a full reconstruction of each temple’s rituals, dates, or historic extent.'
    },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-20'
  },
  {
    id: 'overseas-chinese-village',
    topicId: 'village',
    question: {
      zh: '为什么黄埔村被称为广州早期侨乡？',
      en: 'Why is Huangpu Village described as an early hometown of overseas Chinese in Guangzhou?'
    },
    aliases: {
      zh: ['为什么黄埔村被称为广州早期侨乡', '黄埔村和华侨有什么关系', '胡璇泽和黄埔村有什么关系'],
      en: ['why is huangpu village described as an early hometown of overseas chinese in guangzhou', 'how is huangpu village connected with overseas chinese', 'how was hu xuanze connected with huangpu village']
    },
    answer: {
      zh: '海珠区档案资料记载，黄埔村居民在清代出洋者较多，并以原籍黄埔村的新加坡侨领胡璇泽为例，把这里称为广州较早的侨乡。传统村落资料也指出，航运发展使村民较早接触外来文化，不少人出洋谋生、留学或经商，归侨与侨眷的经历又影响了村内建筑和社会记忆。这个称谓说明群体性联系，不代表每个家庭都有海外经历。',
      en: 'The Haizhu archive account records that many Huangpu residents went overseas during the Qing period and cites Singapore community leader Hu Xuanze, a native of the village, when describing Huangpu as an early hometown of overseas Chinese in Guangzhou. Traditional-village material likewise links shipping with early contact, migration, study, and trade abroad, noting that returnees and overseas connections influenced buildings and social memory. The description indicates a community pattern, not an overseas history for every family.'
    },
    keyPoint: {
      zh: '港口流动不仅运送货物，也连接迁移、留学、经商和侨乡记忆。',
      en: 'Port mobility connected not only goods but also migration, study, trade, and overseas-community memory.'
    },
    audienceNotes: {
      visitor: { zh: '游览名人故居时，可关注人物经历与建筑风格之间是否有明确说明。', en: 'At former residences, look for explicit interpretation linking life histories and architectural style.' },
      study: { zh: '研学提示：区分个人传记证据、家庭记忆和村落整体概括。', en: 'Study prompt: distinguish personal biography, family memory, and village-wide generalisation.' },
      international: { zh: '比较视角：overseas Chinese hometown 强调长期迁移网络与地方社会的双向联系。', en: 'Comparative lens: an overseas Chinese hometown reflects two-way ties between migration networks and local society.' }
    },
    sourceIds: ['source-haizhu-port-archive', 'source-village-planning'],
    relatedPlaceIds: ['huangpu-street', 'merchant-residence'],
    followUpEntryIds: ['architecture-diversity', 'port-village'],
    evidenceStatus: 'partially-supported',
    safetyNote: {
      zh: '侨乡称谓反映整体历史联系，不适用于推断每个家庭的经历。',
      en: 'The overseas-hometown description reflects a wider historical pattern and cannot establish the history of every family.'
    },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-20'
  },
  {
    id: 'export-ordering',
    topicId: 'trade',
    question: {
      zh: '清代广州外销商品怎样按海外需求订制？',
      en: 'How were Guangzhou export goods customised for overseas demand?'
    },
    aliases: {
      zh: ['清代广州外销商品怎样按海外需求订制', '样板扇有什么作用', '看样订货和来样加工是什么意思'],
      en: ['how were guangzhou export goods customised for overseas demand', 'what was the purpose of a sample fan', 'what did ordering from samples and processing customer designs mean']
    },
    answer: {
      zh: '广州博物馆资料介绍，清代广州外销品可采用“看样订货”和“来样加工”两种方式。制扇商会制作样板扇，让外国客商选择材料、工艺和样式，再按需求加工。这说明外销生产并非只是把现成商品运走，也包含展示样品、沟通偏好和组织多种工艺的订制过程。',
      en: 'Guangzhou Museum describes two production methods for Qing-era export goods: ordering from producer samples and manufacturing from customer-provided designs. Fan makers prepared sample fans so foreign buyers could select materials, techniques, and styles before production. Export manufacture therefore involved samples, communication of preferences, and coordination of multiple crafts, rather than simply shipping ready-made goods.'
    },
    keyPoint: {
      zh: '样板扇既是商品样品，也是连接海外需求与广州工艺生产的订货工具。',
      en: 'A sample fan was both a product display and an ordering tool connecting overseas demand with Guangzhou craft production.'
    },
    audienceNotes: {
      visitor: { zh: '看展品时可寻找材料、图案和工艺被组合成“选择菜单”的线索。', en: 'Look for ways materials, motifs, and techniques formed a menu of choices for buyers.' },
      study: { zh: '研学提示：画出“样品—选择—加工—出口”四步流程。', en: 'Study prompt: diagram the four steps of sample, selection, production, and export.' },
      international: { zh: '比较视角：订制生产说明全球贸易也会改变地方工艺的设计与组织。', en: 'Comparative lens: custom production shows how global trade could reshape the design and organisation of local crafts.' }
    },
    sourceIds: ['source-guangzhou-museum-trade'],
    relatedPlaceIds: ['ancient-wharf', 'merchant-residence'],
    followUpEntryIds: ['export-fans', 'export-goods'],
    evidenceStatus: 'supported',
    safetyNote: { zh: '', en: '' },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-20'
  },
  {
    id: 'traditional-residence-details',
    topicId: 'architecture',
    question: {
      zh: '观察黄埔村传统民居时可以看哪些建筑细节？',
      en: 'Which architectural details can visitors observe in Huangpu Village residences?'
    },
    aliases: {
      zh: ['观察黄埔村传统民居时可以看哪些建筑细节', '黄埔村民居有什么岭南建筑特征', '青砖灰瓦灰塑在黄埔村哪里看'],
      en: ['which architectural details can visitors observe in huangpu village residences', 'what lingnan features appear in huangpu village homes', 'where can visitors see grey brick roof tiles and stucco in huangpu village']
    },
    answer: {
      zh: '传统村落资料以盘石大街 13 号和吉辰大街 9 号等民居为例，记录了青砖墙、花岗岩或麻石墙基、碌灰筒瓦、硬山顶、灰塑装饰，以及砖雕、雕花封檐板或陶制镂空花窗等细节。它们适合作为现场观察词汇，但这些是具体案例，不能推定村内每栋房屋都同时具备全部特征。',
      en: 'Traditional-village documentation uses residences such as No. 13 Panshi Street and No. 9 Jichen Street to record details including grey-brick walls, granite or dressed-stone bases, grey tubular tiles, hard-gable roofs, stucco ornament, brick carving, carved eave boards, and ceramic lattice windows. These are useful terms for field observation, but they are case examples and should not be assumed to appear together on every house.'
    },
    keyPoint: {
      zh: '先描述看见的材料和构造，再判断它是否属于某一建筑案例。',
      en: 'Describe visible materials and construction first, then determine whether they match a documented building case.'
    },
    audienceNotes: {
      visitor: { zh: '从屋顶、墙身、墙脚、门窗四个位置依次观察，避免进入私人住宅。', en: 'Observe roof, wall, base, and openings in order, without entering private homes.' },
      study: { zh: '研学提示：选择一栋可公开观察的建筑，画出四个细节并标注材料。', en: 'Study prompt: choose one publicly viewable building and sketch four details with material labels.' },
      international: { zh: '术语提示：hard-gable roof 是对硬山顶的说明性翻译，正式建筑术语仍需专业审校。', en: 'Term note: “hard-gable roof” is a working translation of 硬山顶 and still requires specialist terminology review.' }
    },
    sourceIds: ['source-village-planning'],
    relatedPlaceIds: ['huangpu-street', 'merchant-residence'],
    followUpEntryIds: ['architecture-diversity', 'ancestral-halls'],
    evidenceStatus: 'partially-supported',
    safetyNote: {
      zh: '列举特征来自具体建筑案例，不代表村内所有房屋，也不授权进入私人空间。',
      en: 'The listed features come from specific examples, not every village house, and do not authorise entry into private space.'
    },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-20'
  }
];

module.exports = {
  expandedKnowledgeEntries
};
