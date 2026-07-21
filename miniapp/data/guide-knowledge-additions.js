const additionalKnowledgeEntries = [
  {
    id: 'heritage-inventory-scope',
    topicId: 'evidence',
    question: {
      zh: '黄埔古港文物本体名单包括什么？',
      en: 'What is included in the Huangpu heritage inventory?'
    },
    aliases: {
      zh: ['黄埔古港文物本体名单包括什么', '黄埔村有哪些登记文物', '官方文物名单有多少处'],
      en: ['what is included in the huangpu heritage inventory', 'which heritage places are listed in huangpu village', 'how many places are in the official huangpu inventory']
    },
    answer: {
      zh: '广州市文化广电旅游局公布的本体名单共列出 31 处，包括 16 处祠堂、2 处家塾、2 处庙宇、8 处民居，以及黄埔古港遗址、大南门遗址和冯氏祖墓。名单说明保护对象不仅是水岸码头，也包括村内建筑与空间遗存。',
      en: 'The inventory published by Guangzhou’s culture and tourism authority lists 31 places: 16 ancestral halls, two family schools, two temples, eight residences, the Ancient Huangpu Port site, the South Gate site, and the Feng clan tomb. It shows that the heritage setting extends beyond the waterfront into the village.'
    },
    keyPoint: {
      zh: '官方名单把港口遗址与村内建筑放在同一组保护对象中。',
      en: 'The official inventory places the port site and village buildings within one heritage group.'
    },
    audienceNotes: {
      visitor: { zh: '游览时不要只看码头，可沿街巷辨认祠堂、家塾和民居。', en: 'Look beyond the wharf and use the lanes to identify ancestral halls, family schools, and residences.' },
      study: { zh: '研学提示：把 31 处按“港口、公共建筑、居住建筑、宗族空间”重新分类。', en: 'Study prompt: regroup the 31 places into port, public, residential, and clan spaces.' },
      international: { zh: '比较视角：这里的遗产对象是港口与聚落共同形成的文化景观。', en: 'Comparative lens: the heritage object is a port-and-settlement cultural landscape rather than one monument.' }
    },
    sourceIds: ['source-heritage-inventory'],
    relatedPlaceIds: ['ancient-port', 'ancient-wharf', 'feng-ancestral-hall'],
    followUpEntryIds: ['port-village', 'ancestral-halls'],
    evidenceStatus: 'supported',
    safetyNote: { zh: '', en: '' },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  },
  {
    id: 'haibang-street',
    topicId: 'village',
    question: {
      zh: '海傍街和古港码头有什么关系？',
      en: 'How was Haibang Street connected with the old wharf?'
    },
    aliases: {
      zh: ['海傍街和古港码头有什么关系', '海傍街以前做什么', '海傍街为什么靠近码头'],
      en: ['how was haibang street connected with the old wharf', 'what was haibang street used for', 'why was haibang street close to the wharf']
    },
    answer: {
      zh: '广州市水务局资料记载，海傍街从前紧靠码头，是商铺集中的市场空间。它把水上运输与村内交易连接起来，但今天看到的街道和商铺不能全部当作清代原状。',
      en: 'A Guangzhou Water Affairs Bureau account records that Haibang Street once stood close to the wharf and functioned as a market lined with shops. It linked water transport with trade inside the village, although today’s street and shops should not all be treated as unchanged Qing-era fabric.'
    },
    keyPoint: {
      zh: '海傍街是理解“水岸运输如何进入村内市场”的重要空间线索。',
      en: 'Haibang Street is a spatial clue to how waterfront transport connected with the village market.'
    },
    audienceNotes: {
      visitor: { zh: '从水岸走向街内时，留意道路方向、店面界面和码头之间的距离。', en: 'Walk inland from the waterfront and compare street direction, shop fronts, and distance from the wharf.' },
      study: { zh: '研学提示：画一条“码头—海傍街—村内街巷”的空间剖面。', en: 'Study prompt: sketch a wharf–Haibang Street–village lane section.' },
      international: { zh: '可把海傍街理解为连接港口物流与地方市场的过渡空间。', en: 'Read Haibang Street as a transition between port logistics and a local market.' }
    },
    sourceIds: ['source-water-heritage'],
    relatedPlaceIds: ['ancient-wharf', 'huangpu-street'],
    followUpEntryIds: ['huangpu-street-layout', 'port-daily-functions'],
    evidenceStatus: 'partially-supported',
    safetyNote: {
      zh: '资料支持其历史市场功能，但不支持把今天所有街面建筑认定为清代原物。',
      en: 'The source supports its historical market role, not the claim that every present-day frontage is original Qing fabric.'
    },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  },
  {
    id: 'huangpu-street-layout',
    topicId: 'village',
    question: {
      zh: '黄埔直街为什么值得观察？',
      en: 'Why is Huangpu Main Street worth observing?'
    },
    aliases: {
      zh: ['黄埔直街为什么值得观察', '黄埔直街以前是什么地方', '黄埔直街有什么历史线索'],
      en: ['why is huangpu main street worth observing', 'what was huangpu main street used for', 'what historical clues remain on huangpu main street']
    },
    answer: {
      zh: '官方资料把黄埔直街记录为重要贸易区域，并指出其大体仍可看出清末街道特色。传统村落资料还说明，村内街巷按“坊—街—里—巷”形成层级，因此直街适合用来观察港口贸易与村落空间怎样衔接。',
      en: 'Official accounts describe Huangpu Main Street as an important trading area and note that its broad late-Qing street character remains legible. Traditional-village material also records a lane hierarchy of ward, street, neighbourhood, and alley, making the main street useful for reading how port trade connected with village space.'
    },
    keyPoint: {
      zh: '黄埔直街既是贸易线索，也是进入村落街巷层级的主轴。',
      en: 'Huangpu Main Street is both a trade clue and a main axis into the village lane hierarchy.'
    },
    audienceNotes: {
      visitor: { zh: '沿直街步行时，可比较主街与里巷的宽度、转折和建筑界面。', en: 'Compare the width, turns, and building fronts of the main street with the smaller lanes.' },
      study: { zh: '研学提示：记录主街、里和巷各一处，并说明它们承担的不同空间角色。', en: 'Study prompt: record one street, neighbourhood lane, and alley, then describe their different spatial roles.' },
      international: { zh: '比较视角：街巷层级体现港口市镇与宗族村落的叠加。', en: 'Comparative lens: the lane hierarchy overlays the functions of a port town and a clan-based village.' }
    },
    sourceIds: ['source-water-heritage', 'source-village-planning'],
    relatedPlaceIds: ['huangpu-street'],
    followUpEntryIds: ['lane-gates', 'port-village'],
    evidenceStatus: 'supported',
    safetyNote: { zh: '', en: '' },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  },
  {
    id: 'lane-gates',
    topicId: 'village',
    question: {
      zh: '黄埔村的巷门有什么作用？',
      en: 'What did the lane gates in Huangpu Village do?'
    },
    aliases: {
      zh: ['黄埔村的巷门有什么作用', '巷门为什么建在街口', '永康里松庆里巷门有什么意义'],
      en: ['what did the lane gates in huangpu village do', 'why were lane gates built at junctions', 'what is the significance of huangpu lane gates']
    },
    answer: {
      zh: '广州市规划和自然资源局资料说明，巷门多位于街巷交汇和醒目位置，既承担通行，也作为地理标志，帮助识别“家”与街巷单元的位置。它们还与村落布局、交通和地方习俗相联系。',
      en: 'Guangzhou’s planning authority explains that lane gates often stand at visible junctions. They support passage, mark locations, and help identify neighbourhood units associated with home, while also relating to village layout, movement, and local custom.'
    },
    keyPoint: {
      zh: '巷门既是通行设施，也是村落内部的空间标识。',
      en: 'A lane gate is both a passage structure and a spatial marker within the village.'
    },
    audienceNotes: {
      visitor: { zh: '经过巷门时观察匾额、朝向和它所连接的街巷。', en: 'At a lane gate, observe its inscription, orientation, and the lanes it connects.' },
      study: { zh: '研学提示：用一张小图记录巷门前后空间如何变化。', en: 'Study prompt: sketch how the space changes before and after a lane gate.' },
      international: { zh: '可把巷门与其他港村的街区入口、社区边界标记进行比较。', en: 'Compare the gates with neighbourhood entrances and boundary markers in other port settlements.' }
    },
    sourceIds: ['source-village-planning'],
    relatedPlaceIds: ['huangpu-street'],
    followUpEntryIds: ['huangpu-street-layout', 'ancestral-halls'],
    evidenceStatus: 'supported',
    safetyNote: { zh: '', en: '' },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  },
  {
    id: 'ancestral-halls',
    topicId: 'architecture',
    question: {
      zh: '黄埔村为什么有这么多祠堂？',
      en: 'Why are there so many ancestral halls in Huangpu Village?'
    },
    aliases: {
      zh: ['黄埔村为什么有这么多祠堂', '祠堂和黄埔村布局有什么关系', '黄埔村祠堂代表什么'],
      en: ['why are there so many ancestral halls in huangpu village', 'how do ancestral halls relate to huangpu village layout', 'what do the ancestral halls represent']
    },
    answer: {
      zh: '官方文物名单列出 16 处祠堂，传统村落资料则把黄埔村描述为具有“梳式”片段的宗族村落，多个空间单元以祠堂为重要建筑。祠堂因此既是建筑遗产，也是理解家族组织和村落空间的线索。',
      en: 'The official heritage inventory lists 16 ancestral halls. Traditional-village material describes Huangpu as a clan-based settlement with comb-like spatial units organised around ancestral halls. The halls are therefore both architectural heritage and clues to family organisation and village form.'
    },
    keyPoint: {
      zh: '祠堂数量与宗族村落的空间组织密切相关。',
      en: 'The number of ancestral halls is closely related to the spatial organisation of a clan-based village.'
    },
    audienceNotes: {
      visitor: { zh: '可观察祠堂与前方空地、街巷和相邻民居的关系。', en: 'Observe how an ancestral hall relates to its forecourt, lanes, and nearby residences.' },
      study: { zh: '研学提示：比较祠堂的公共性与普通民居的私密性。', en: 'Study prompt: compare the public role of an ancestral hall with the privacy of a residence.' },
      international: { zh: '术语提示：ancestral hall 是宗族祭祀与公共活动相关的建筑，不等同于一般住宅。', en: 'Term note: an ancestral hall supports clan ritual and communal activity; it is not an ordinary residence.' }
    },
    sourceIds: ['source-heritage-inventory', 'source-village-planning'],
    relatedPlaceIds: ['feng-ancestral-hall'],
    followUpEntryIds: ['heritage-inventory-scope', 'architecture-diversity'],
    evidenceStatus: 'supported',
    safetyNote: { zh: '', en: '' },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  },
  {
    id: 'architecture-diversity',
    topicId: 'architecture',
    question: {
      zh: '黄埔村为什么会有不同风格的建筑？',
      en: 'Why does Huangpu Village contain different architectural styles?'
    },
    aliases: {
      zh: ['黄埔村为什么会有不同风格的建筑', '黄埔村建筑为什么有中外特色', '侨乡经历怎样影响建筑'],
      en: ['why does huangpu village contain different architectural styles', 'why do huangpu buildings show mixed influences', 'how did overseas connections affect village buildings']
    },
    answer: {
      zh: '传统村落资料指出，航运和贸易使部分村民较早接触外来文化，并有人出洋谋生、留学或经商。归侨及相关家庭的居所由此留下特定时代和经历的建筑特色，但每栋建筑仍应按自身年代和保护资料分别判断。',
      en: 'Traditional-village material notes that shipping and trade exposed some residents to overseas cultures and supported travel for work, study, or commerce. Homes associated with returnees and their families therefore preserve styles linked to particular periods and experiences, but each building still requires its own dated heritage evidence.'
    },
    keyPoint: {
      zh: '多样建筑风格与港口、侨乡经历有关，但不能用一个故事解释所有建筑。',
      en: 'Architectural diversity relates to port and migration histories, but one story cannot explain every building.'
    },
    audienceNotes: {
      visitor: { zh: '观察门窗、山墙、材料和装饰差异，不要仅凭外观猜年代。', en: 'Compare windows, gables, materials, and ornament without dating a building from appearance alone.' },
      study: { zh: '研学提示：为一栋建筑记录“观察到的特征”和“资料确认的年代”两栏。', en: 'Study prompt: separate observed features from the date confirmed by records.' },
      international: { zh: '比较视角：港口聚落常通过迁移、贸易和教育形成多层文化影响。', en: 'Comparative lens: migration, trade, and education often produce layered influences in port settlements.' }
    },
    sourceIds: ['source-village-planning'],
    relatedPlaceIds: ['merchant-residence', 'huangpu-street'],
    followUpEntryIds: ['ancestral-halls', 'port-village'],
    evidenceStatus: 'partially-supported',
    safetyNote: {
      zh: '不同建筑的具体年代、设计来源和居住者经历必须逐栋核验。',
      en: 'The date, design source, and resident history of each building must be checked individually.'
    },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  },
  {
    id: 'port-daily-functions',
    topicId: 'port',
    question: {
      zh: '黄埔古港除了贸易还有什么日常功能？',
      en: 'What everyday functions did Huangpu Port have besides trade?'
    },
    aliases: {
      zh: ['黄埔古港除了贸易还有什么日常功能', '古港和村民生活有什么关系', '黄埔古港以前可以取水吗'],
      en: ['what everyday functions did huangpu port have besides trade', 'how was the port connected with daily village life', 'was water collected at huangpu port']
    },
    answer: {
      zh: '广州市水务局资料记载，古港水岸还承担生产物资装卸、人员上下、饮用水源和生活取水等功能；饮用水功能在 1981 年通自来水后停止。古港因此既是对外贸易节点，也是村民日常生活的一部分。',
      en: 'A Guangzhou Water Affairs Bureau account records that the waterfront also supported loading of production supplies, passenger movement, drinking-water collection, and other domestic water use. Drinking-water use ended after piped water arrived in 1981. The port was therefore part of village life as well as foreign trade.'
    },
    keyPoint: {
      zh: '古港同时连接全球贸易和村民的日常生产生活。',
      en: 'The port connected global trade with the village’s everyday work and domestic life.'
    },
    audienceNotes: {
      visitor: { zh: '面对水岸时，除了想象商船，也可思考取水、装卸和人员往来。', en: 'At the waterfront, consider water collection, loading, and passenger movement as well as merchant ships.' },
      study: { zh: '研学提示：列出“国际贸易功能”和“村落生活功能”，比较两者的空间需求。', en: 'Study prompt: list international-trade and village-life functions, then compare their spatial needs.' },
      international: { zh: '比较视角：港口基础设施常同时服务跨区域网络与本地社区。', en: 'Comparative lens: port infrastructure often serves both long-distance networks and local communities.' }
    },
    sourceIds: ['source-water-heritage'],
    relatedPlaceIds: ['ancient-port', 'ancient-wharf'],
    followUpEntryIds: ['why-ships-anchored', 'haibang-street'],
    evidenceStatus: 'supported',
    safetyNote: { zh: '', en: '' },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  },
  {
    id: 'heritage-protection',
    topicId: 'evidence',
    question: {
      zh: '黄埔古港现在有哪些保护和景区身份？',
      en: 'What heritage and visitor-site status does Ancient Huangpu Port have?'
    },
    aliases: {
      zh: ['黄埔古港现在有哪些保护和景区身份', '黄埔古港是哪一级文物保护单位', '黄埔古港是几A景区'],
      en: ['what heritage and visitor site status does ancient huangpu port have', 'what protection status does huangpu port have', 'what visitor attraction grade does huangpu ancient port have']
    },
    answer: {
      zh: '广州市水务局 2025 年资料记录：黄埔古港遗迹和黄埔村早期建筑于 2002 年列入广州市第六批文物保护单位，黄埔古港于 2023 年创建国家 3A 级旅游景区。出行前仍应以最新官方开放和管理信息为准。',
      en: 'A 2025 Guangzhou Water Affairs Bureau account records that the Ancient Huangpu Port remains and early Huangpu Village buildings entered Guangzhou’s sixth batch of protected cultural heritage sites in 2002, and that the port visitor area became a national 3A attraction in 2023. Check current official access and management notices before visiting.'
    },
    keyPoint: {
      zh: '文物保护身份与旅游景区身份是两套不同的管理概念。',
      en: 'Heritage protection and visitor-attraction grading are two different management systems.'
    },
    audienceNotes: {
      visitor: { zh: '开放时间、施工和展馆安排可能变化，请以现场与官方通知为准。', en: 'Opening hours, works, and exhibition arrangements may change; follow current official notices.' },
      study: { zh: '研学提示：比较“保护对象”和“旅游服务范围”有什么不同。', en: 'Study prompt: compare the protected heritage object with the visitor-service area.' },
      international: { zh: '术语提示：3A 是中国旅游景区等级，不是文物价值等级。', en: 'Term note: 3A is a Chinese visitor-attraction grade, not a rank of heritage significance.' }
    },
    sourceIds: ['source-water-heritage'],
    relatedPlaceIds: ['ancient-port'],
    followUpEntryIds: ['heritage-inventory-scope', 'memorial-hall-composition'],
    evidenceStatus: 'supported',
    safetyNote: { zh: '', en: '' },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  },
  {
    id: 'memorial-hall-composition',
    topicId: 'architecture',
    question: {
      zh: '粤海第一关纪念馆有哪些主要建筑？',
      en: 'What are the main buildings of Yuehai First Customs Memorial Hall?'
    },
    aliases: {
      zh: ['粤海第一关纪念馆有哪些主要建筑', '纪念馆包括税馆和兵营吗', '粤海第一关有什么展馆建筑'],
      en: ['what are the main buildings of yuehai first customs memorial hall', 'does the memorial hall include a tax house and barracks', 'which buildings form the customs memorial hall']
    },
    answer: {
      zh: '海珠区官方资料列出的主体包括黄埔税馆、永靖兵营、买办馆和“古港遗风”纪念牌坊。它们属于 2006 年景观区建设中依据历史资料营造的展示建筑，适合用来理解职能分工，但不能当作清代原建筑群。',
      en: 'Haizhu District’s official account lists the Huangpu tax house, Yongjing barracks, comprador house, and the “Ancient Port Legacy” memorial archway. They are interpretive structures created from historical reference material during the 2006 scenic-area project and should not be presented as an original Qing complex.'
    },
    keyPoint: {
      zh: '这些建筑用于展示税务、守卫、买办等职能线索，建筑本身是现代仿古展示。',
      en: 'The buildings interpret functions such as taxation, security, and comprador services, but the structures themselves are modern historic-style displays.'
    },
    audienceNotes: {
      visitor: { zh: '可按“税务—守卫—服务—纪念入口”顺序阅读建筑名称。', en: 'Read the building names as taxation, security, services, and commemorative entrance.' },
      study: { zh: '研学提示：区分建筑名称所指的历史职能与今天建筑的建造年代。', en: 'Study prompt: separate the historical function named by a building from the date of the present structure.' },
      international: { zh: '术语提示：comprador 在广州贸易语境中指参与中外商贸衔接的买办角色。', en: 'Term note: in the Guangzhou trade context, a comprador acted as an intermediary in Sino-foreign commerce.' }
    },
    sourceIds: ['source-memorial-hall'],
    relatedPlaceIds: ['yuehai-customs'],
    followUpEntryIds: ['memorial-hall-original', 'customs-registration'],
    evidenceStatus: 'supported',
    safetyNote: { zh: '', en: '' },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  },
  {
    id: 'export-goods',
    topicId: 'trade',
    question: {
      zh: '清代广州有哪些商品经海外贸易输出？',
      en: 'What goods left Qing-era Guangzhou through overseas trade?'
    },
    aliases: {
      zh: ['清代广州有哪些商品经海外贸易输出', '广州外销商品有哪些', '黄埔商船运走什么货物'],
      en: ['what goods left qing era guangzhou through overseas trade', 'which goods were exported from guangzhou', 'what cargo did foreign ships carry from guangzhou']
    },
    answer: {
      zh: '广州博物馆资料列举茶叶、陶瓷、漆器、象牙制品和家具等外销商品，并以外销扇说明广州手工业如何回应海外订单。本导览只用这些商品理解贸易网络，不展示或鼓励今天受限制材料的交易。',
      en: 'Guangzhou Museum lists tea, ceramics, lacquerware, ivory products, furniture, and other export goods, using export fans to show how local craft production responded to overseas orders. The guide uses these objects to explain historical trade and does not promote present-day trade in restricted materials.'
    },
    keyPoint: {
      zh: '港口连接的不只是船舶，也包括广州制造、订单和海外消费。',
      en: 'The port connected ships with Guangzhou manufacturing, ordering, and overseas consumption.'
    },
    audienceNotes: {
      visitor: { zh: '在展陈中可寻找商品材质、用途和目的市场的信息。', en: 'In displays, look for information about material, use, and destination market.' },
      study: { zh: '研学提示：选择一种商品，画出“制作—订货—装运—消费”的链条。', en: 'Study prompt: choose one product and map making, ordering, shipping, and consumption.' },
      international: { zh: '比较视角：外销商品反映生产者如何适应跨文化市场。', en: 'Comparative lens: export goods show how producers adapted to cross-cultural markets.' }
    },
    sourceIds: ['source-guangzhou-museum-trade'],
    relatedPlaceIds: ['ancient-wharf', 'merchant-residence'],
    followUpEntryIds: ['export-fans', 'why-ships-anchored'],
    evidenceStatus: 'supported',
    safetyNote: { zh: '', en: '' },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  },
  {
    id: 'export-fans',
    topicId: 'trade',
    question: {
      zh: '为什么外销扇适合用来理解广州贸易？',
      en: 'Why are export fans useful for understanding Guangzhou trade?'
    },
    aliases: {
      zh: ['为什么外销扇适合用来理解广州贸易', '什么是样板扇', '外销扇怎样反映中外交流'],
      en: ['why are export fans useful for understanding guangzhou trade', 'what is a sample fan', 'how do export fans show cross cultural exchange']
    },
    answer: {
      zh: '广州博物馆资料指出，扇子兼具实用、观赏和便携特点，成为重要外销工艺品。样板扇把不同材质和工艺集中展示，供客商选择后订货，说明生产者会根据海外市场的需求组织设计与制作。',
      en: 'Guangzhou Museum explains that fans combined practical use, decoration, and portability, making them important export crafts. A sample fan brought different materials and techniques together so merchants could select features before ordering, showing how producers organised design and manufacture for overseas markets.'
    },
    keyPoint: {
      zh: '样板扇既是工艺品，也是跨文化订货与生产方式的证据。',
      en: 'A sample fan is both a crafted object and evidence of cross-cultural ordering and production.'
    },
    audienceNotes: {
      visitor: { zh: '观察展品时，可从材质、工艺、图像和订货用途四方面阅读。', en: 'Read an object through material, technique, imagery, and ordering purpose.' },
      study: { zh: '研学提示：设计一张样板卡，让不同客户选择材质和图案。', en: 'Study prompt: design a sample card that lets different customers choose materials and motifs.' },
      international: { zh: '比较视角：样板扇类似面向国际客户的产品目录或样品册。', en: 'Comparative lens: a sample fan worked rather like a product catalogue or sample book for international clients.' }
    },
    sourceIds: ['source-guangzhou-museum-trade'],
    relatedPlaceIds: ['merchant-residence', 'ancient-wharf'],
    followUpEntryIds: ['export-goods', 'canton-system'],
    evidenceStatus: 'supported',
    safetyNote: { zh: '', en: '' },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  },
  {
    id: 'navigation-pagodas',
    topicId: 'port',
    question: {
      zh: '远洋商船进入广州时怎样辨认航道？',
      en: 'How did ocean-going ships identify the approach to Guangzhou?'
    },
    aliases: {
      zh: ['远洋商船进入广州时怎样辨认航道', '琶洲塔是不是航标', '广州外港有哪些导航标志'],
      en: ['how did ocean going ships identify the approach to guangzhou', 'was pazhou pagoda a navigation landmark', 'which landmarks guided ships into guangzhou']
    },
    answer: {
      zh: '广州市港务局资料把莲花塔、琶洲塔和赤岗塔记录为明代海舶进港的导航标志，并指出 18 至 19 世纪的西方人常以琶洲塔为视觉中心认识黄埔古港和广州贸易。这里说的是视觉地标，不等同于现代精密航海导航。',
      en: 'A Guangzhou Port Authority account identifies Lianhua, Pazhou, and Chigang pagodas as visual navigation landmarks for ships approaching the port in the Ming period. It also notes that many eighteenth- and nineteenth-century Western observers used Pazhou Pagoda as a visual reference for Huangpu and Guangzhou trade. These were landmarks, not modern precision-navigation systems.'
    },
    keyPoint: {
      zh: '高塔通过远距离可见性帮助船员辨认港口水域。',
      en: 'Tall pagodas helped mariners recognise the port waters from a distance.'
    },
    audienceNotes: {
      visitor: { zh: '现场可思考水面视线、地标高度和航行方向之间的关系。', en: 'Consider the relationship among water views, landmark height, and direction of travel.' },
      study: { zh: '研学提示：比较历史视觉地标与今天地图定位的优缺点。', en: 'Study prompt: compare historical visual landmarks with today’s map positioning.' },
      international: { zh: '比较视角：世界许多港口都使用塔、灯塔或山体作为进港视觉标志。', en: 'Comparative lens: ports worldwide have used towers, lighthouses, or hills as visual approach markers.' }
    },
    sourceIds: ['source-port-authority-history'],
    relatedPlaceIds: ['ancient-port', 'ancient-wharf'],
    followUpEntryIds: ['why-ships-anchored', 'port-location'],
    evidenceStatus: 'supported',
    safetyNote: { zh: '', en: '' },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  },
  {
    id: 'port-decline',
    topicId: 'port',
    question: {
      zh: '黄埔古港后来为什么衰落？',
      en: 'Why did Ancient Huangpu Port later decline?'
    },
    aliases: {
      zh: ['黄埔古港后来为什么衰落', '黄埔古港什么时候退出贸易中心', '黄埔挂号口后来搬到哪里'],
      en: ['why did ancient huangpu port later decline', 'when did huangpu cease to be a major trade port', 'where was the huangpu registration station moved']
    },
    answer: {
      zh: '广州市港务局资料把衰落与鸦片战争后广州贸易地位变化、港区淤塞和近代大型船舶需求联系起来。清同治年间，黄埔挂号口迁往东面的长洲岛北岸；此后“黄埔港”名称继续沿用，但港口空间逐步向新的港区转移。',
      en: 'A Guangzhou Port Authority account links the port’s decline to changes in Guangzhou’s trading position after the Opium War, silting, and the needs of larger modern vessels. During the Tongzhi period, the Huangpu registration station moved east to the north bank of Changzhou Island. The name Huangpu Port continued, while port activity shifted toward newer facilities.'
    },
    keyPoint: {
      zh: '港口衰落不是突然消失，而是贸易格局、航道条件和港区位置共同变化。',
      en: 'The port did not simply vanish; trade patterns, navigation conditions, and port locations changed together.'
    },
    audienceNotes: {
      visitor: { zh: '观察今天较安静的水岸时，可把它与港口功能向东转移联系起来。', en: 'Relate today’s quieter waterfront to the eastward shift of port functions.' },
      study: { zh: '研学提示：用时间轴记录“古港—长洲—老港—新港”的空间转移。', en: 'Study prompt: map the shift from the ancient port to Changzhou, the old port, and the new port on a timeline.' },
      international: { zh: '比较视角：许多历史港口都会因淤积、船型和贸易网络变化而迁移。', en: 'Comparative lens: many historic ports relocate as silting, vessel size, and trade networks change.' }
    },
    sourceIds: ['source-port-authority-history'],
    relatedPlaceIds: ['ancient-port'],
    followUpEntryIds: ['why-ships-anchored', 'port-daily-functions'],
    evidenceStatus: 'supported',
    safetyNote: { zh: '', en: '' },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  },
  {
    id: 'fengpu-legend',
    topicId: 'evidence',
    question: {
      zh: '“凤浦”传说可以当作黄埔地名的历史事实吗？',
      en: 'Can the Fengpu legend be treated as established place-name history?'
    },
    aliases: {
      zh: ['凤浦传说可以当作黄埔地名的历史事实吗', '黄埔是不是外国人读错凤浦', '黄埔地名来自凤凰传说吗'],
      en: ['can the fengpu legend be treated as established place name history', 'did huangpu come from foreigners mispronouncing fengpu', 'does the huangpu name come from a phoenix legend']
    },
    answer: {
      zh: '不能直接当作已证实事实。海珠区档案与规划资料都把凤凰来临、古称“凤浦”或“凰洲”等内容以传说或地名叙述呈现；“外国人发音不准使凤浦变成黄埔”的说法也应保留为地方传说，不能在缺少更直接文献时写成确定结论。',
      en: 'No. Haizhu archive and planning accounts present the phoenix story and the older names Fengpu or Huangzhou as legend or place-name tradition. The claim that foreign pronunciation transformed Fengpu into Huangpu should also remain a local story rather than a settled conclusion without more direct documentary evidence.'
    },
    keyPoint: {
      zh: '传说有文化价值，但“流传甚广”不等于“历史上已证实”。',
      en: 'A legend can have cultural value without becoming an established historical fact.'
    },
    audienceNotes: {
      visitor: { zh: '可把牌坊与地名故事作为地方记忆阅读，同时留意“传说”标识。', en: 'Read the archways and place-name story as local memory while keeping the legend label visible.' },
      study: { zh: '研学提示：把“资料明确记载”“资料转述传说”和“现场口述”分成三类。', en: 'Study prompt: separate documented statements, source-reported legends, and on-site oral accounts.' },
      international: { zh: '比较视角：港口地名常有多种语言解释，需要区分语言故事与文献证据。', en: 'Comparative lens: port place names often attract multilingual origin stories that must be separated from documentary evidence.' }
    },
    sourceIds: ['source-haizhu-port-archive', 'source-village-planning', 'source-port-authority-history'],
    relatedPlaceIds: ['ancient-port', 'huangpu-street'],
    followUpEntryIds: ['port-location', 'port-village'],
    evidenceStatus: 'partially-supported',
    safetyNote: {
      zh: '现有公开资料把相关说法作为传说或地名叙述，不能证明外语发音演变是唯一来源。',
      en: 'The reviewed public sources present the story as legend or place-name tradition and do not prove foreign pronunciation as the sole origin.'
    },
    reviewStatus: 'source-checked',
    publicationStatus: 'published',
    aiCitationAllowed: true,
    version: '2026-07-19'
  }
];

module.exports = {
  additionalKnowledgeEntries
};
