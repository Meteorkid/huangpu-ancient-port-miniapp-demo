const heritageItems = require('../data/heritage');
const studyTasks = require('../data/study');
const stories = require('../data/stories');
const routeService = require('./route-service');
const guideGlossaryService = require('./guide-glossary-service');
const guideKnowledgeDiscoveryService = require('./guide-knowledge-discovery-service');
const landmarkGuideService = require('./landmark-guide-service');
const modelAssetService = require('./model-asset-service');
const mediaAssetService = require('./media-asset-service');
const guideApiConfig = require('../config/guide-api-config');
const { getLocalized } = require('../utils/i18n');

const categoryLabels = {
  all: { zh: '全部', en: 'All' },
  port: { zh: '港口', en: 'Port' },
  wharf: { zh: '码头与海关', en: 'Wharf & Customs' },
  merchant: { zh: '行商', en: 'Merchants' },
  village: { zh: '村落', en: 'Village' }
};

const audienceModes = [
  {
    id: 'visitor',
    label: { zh: '普通游客', en: 'Visitor' },
    description: { zh: '快速导览与轻量步行', en: 'Quick orientation and an easy walk' },
    guidance: {
      zh: '已优先展示简明介绍、推荐路线与现场辨认点。',
      en: 'Concise stories, suggested routes, and field landmarks are prioritised.'
    }
  },
  {
    id: 'study',
    label: { zh: '中小学生', en: 'School learner' },
    description: { zh: '观察任务与田野记录', en: 'Observation tasks and field notes' },
    guidance: {
      zh: '已优先展示观察问题、研学提示与表达任务。',
      en: 'Observation prompts, study tips, and speaking tasks are prioritised.'
    }
  },
  {
    id: 'international',
    label: { zh: '留学生', en: 'International' },
    description: { zh: '双语理解全球贸易背景', en: 'Bilingual global trade context' },
    guidance: {
      zh: '已优先展示双语术语与全球口岸史比较视角。',
      en: 'Bilingual terms and a comparative global-port perspective are prioritised.'
    }
  }
];

const explorePageContent = {
  eyebrow: { zh: '港村漫游', en: 'EXPLORE THE PORT' },
  title: { zh: '游古港', en: 'Explore the Ancient Port' },
  subtitle: {
    zh: '沿着港口、码头、行商、村落与贸易路线，读懂一座古港。',
    en: 'Follow five connected clues: port, wharf, merchants, village, and trade trail.'
  },
  viewTitle: { zh: '浏览方式', en: 'VIEW MODE' },
  listView: { zh: '列表', en: 'List' },
  mapView: { zh: '地图', en: 'Map' },
  mapHint: {
    zh: '地图以古港为固定中心，无需定位权限；点击标记可查看点位。',
    en: 'The map uses a fixed port centre and needs no location permission. Tap a marker to open a place.'
  },
  mapEmpty: { zh: '当前分类没有可显示的地图点位。', en: 'No mappable place is available in this category.' },
  mapFailed: { zh: '地图暂不可用，已切换到列表', en: 'Map unavailable. Showing the list instead.' },
  routeTitle: { zh: '推荐路线', en: 'Suggested route' },
  routeSubtitle: { zh: '按时间选择路线，拒绝定位也能手动完成检查点。', en: 'Choose by time and complete checkpoints manually without location access.' },
  emptyTitle: { zh: '内容正在整理', en: 'Content is being prepared' },
  emptyDescription: {
    zh: '可尝试切换分类，或稍后再来查看。',
    en: 'Try another category or return later.'
  },
  emptySeal: { zh: '港', en: 'HP' }
};

const guidePageContent = {
  eyebrow: { zh: '可信知识 · 在地探索', en: 'TRUSTED KNOWLEDGE · FIELD EXPLORATION' },
  title: { zh: '智慧导览', en: 'Smart Guide' },
  subtitle: {
    zh: '从有出处的本地知识出发，提问、查证，再把答案带回现场观察。',
    en: 'Start with sourced local knowledge, ask and verify, then take the answer back into field observation.'
  },
  statusLabel: { zh: '当前能力', en: 'CURRENT CAPABILITY' },
  statusTitle: { zh: '来源核查问答已可用', en: 'Source-checked answers are ready' },
  statusDescription: {
    zh: '当前使用 6 条双语本地知识；只有精确命中审核问题才展示答案与全部来源，其他问题会明确说明资料边界。远端 AI 接口默认关闭。',
    en: 'This version uses six bilingual local knowledge entries. It shows an answer and every source only for an exact reviewed match; other questions receive a clear evidence boundary. The remote AI endpoint is off by default.'
  },
  promptTitle: { zh: '你想先了解什么？', en: 'What would you like to explore first?' },
  promptSubtitle: { zh: '问题卡直接检索审核知识；路线与研学卡仍进入对应页面。', en: 'Question cards search reviewed knowledge; route and study cards open their dedicated pages.' },
  glossaryTitle: { zh: '核心双语术语', en: 'Key terms' },
  glossarySubtitle: {
    zh: '先统一概念，再理解港口、制度与村落之间的关系。',
    en: 'Align the vocabulary before connecting port, institutions, and village life.'
  },
  libraryTitle: { zh: '审核知识索引', en: 'Reviewed question library' },
  librarySubtitle: {
    zh: '搜索或按主题缩小范围，点击审核问题后查看回答、证据边界与来源。',
    en: 'Search or filter by topic, then tap a reviewed question to see its answer, evidence boundary, and sources.'
  },
  knowledgeSearchPlaceholder: { zh: '搜索审核问题或术语', en: 'Search reviewed questions or terms' },
  knowledgeSearchAriaLabel: { zh: '搜索审核知识索引', en: 'Search the reviewed knowledge library' },
  clearKnowledgeSearch: { zh: '清除搜索', en: 'Clear search' },
  knowledgeBoundaryLabel: { zh: '来源优先索引', en: 'SOURCE-FIRST INDEX' },
  knowledgeOpenAction: { zh: '查看回答 ↗', en: 'ASK ↗' },
  knowledgeNoResultsTitle: { zh: '没有匹配的审核问题', en: 'No reviewed question matches' },
  knowledgeNoResultsDescription: {
    zh: '尝试缩短关键词、切换主题或清除搜索。这里不会根据模糊输入生成新结论。',
    en: 'Shorten the query, change topic, or clear the search. The library does not generate a new claim from a fuzzy input.'
  },
  contextLabel: { zh: '当前点位', en: 'CURRENT PLACE' },
  clearContext: { zh: '清除点位', en: 'Clear place' },
  modeTitle: { zh: '按你的身份调整引导', en: 'Tailor the guidance to your role' },
  composerTitle: { zh: '向导览提问', en: 'Ask the guide' },
  composerPlaceholder: { zh: '例如：黄埔古港在哪里？', en: 'For example: Where is Ancient Huangpu Port?' },
  composerStatus: {
    zh: '只在内存保留本次问答。远端开启时会发送你输入的当前问题与所选点位或路线；小程序不会自动附加姓名、学校、精确位置或历史对话，请勿在问题中填写个人信息。',
    en: 'This Q&A stays only in memory. When the remote endpoint is enabled, it sends your current question and selected place or route. The app does not automatically add your name, school, precise location, or chat history. Do not enter personal information.'
  },
  inputAriaLabel: { zh: '输入黄埔古港导览问题', en: 'Enter a question about Ancient Huangpu Port' },
  send: { zh: '查找答案', en: 'Find answer' },
  clear: { zh: '清除本次问答', en: 'Clear this Q&A' },
  retry: { zh: '重新尝试', en: 'Try again' },
  retryAfterPrefix: { zh: '请等待 ', en: 'Try again in ' },
  retryAfterSuffix: { zh: ' 秒后重试', en: ' seconds' },
  loadingTitle: { zh: '正在核对审核资料', en: 'Checking reviewed sources' },
  loadingDescription: {
    zh: '先确认问题范围和证据状态，再一次性显示回答与来源。',
    en: 'The guide checks scope and evidence before showing the answer and sources together.'
  },
  answerTitle: { zh: '导览回答', en: 'Guide answer' },
  keyPointTitle: { zh: '核心知识点', en: 'Key point' },
  audienceNoteTitle: { zh: '适合你的观察提示', en: 'Observation lens for you' },
  sourcesTitle: { zh: '资料来源', en: 'Sources' },
  followUpTitle: { zh: '继续追问', en: 'Continue exploring' },
  supported: { zh: '资料支持', en: 'Supported' },
  partiallySupported: { zh: '部分支持 · 已标明边界', en: 'Partially supported · limits shown' },
  insufficient: { zh: '资料不足 · 不作推断', en: 'Insufficient evidence · no inference' },
  localMode: { zh: '本地审核内容', en: 'Local reviewed content' },
  remoteMode: { zh: '安全接口回答', en: 'Secure endpoint answer' },
  fallbackMode: { zh: '网络异常 · 已回退本地内容', en: 'Network issue · local fallback shown' },
  reviewNote: {
    zh: '内容已按公开来源核查，仍待文博与英文术语专家复核后正式发布。',
    en: 'Content has been checked against public sources and still awaits formal museum-history and English terminology review.'
  },
  safetyNoteTitle: { zh: '证据边界', en: 'Evidence boundary' },
  copySource: { zh: '复制来源链接', en: 'Copy source link' },
  sourceCopied: { zh: '来源链接已复制', en: 'Source link copied' },
  sourceUnavailable: { zh: '该来源暂未提供可复制链接', en: 'No copyable link is available for this source' },
  sourceCopyFailed: { zh: '复制失败，请稍后再试', en: 'Unable to copy the link. Try again later.' },
  sourceTitleTranslation: { zh: '', en: 'Project translation' },
  sourceTypes: {
    zh: {
      official: '政府资料',
      archive: '档案资料',
      museum: '博物馆资料',
      publication: '出版物',
      academic: '学术资料',
      oral_history: '口述史',
      teaching: '教学资料'
    },
    en: {
      official: 'Government source',
      archive: 'Archive source',
      museum: 'Museum source',
      publication: 'Publication',
      academic: 'Academic source',
      oral_history: 'Oral history',
      teaching: 'Teaching source'
    }
  },
  emptyQuestion: { zh: '请先输入一个问题', en: 'Enter a question first' },
  longQuestion: { zh: '问题不能超过 300 个字符', en: 'Keep the question within 300 characters' },
  invalidQuestion: { zh: '问题包含不支持的字符，请修改后再试', en: 'The question contains unsupported characters' },
  errorTitle: { zh: '暂时无法取得回答', en: 'The answer is unavailable' },
  errorDescription: {
    zh: '安全接口未返回有效结果，本地审核问题也没有匹配。你可以稍后重试或选择下方问题。',
    en: 'The secure endpoint returned no valid result and no local reviewed question matched. Try again later or choose a question below.'
  }
};

const guidePrompts = [
  {
    id: 'why-anchor',
    symbol: '⌁',
    title: { zh: '外国商船为什么停泊在黄埔？', en: 'Why did foreign ships anchor at Huangpu?' },
    description: { zh: '从水岸与码头空间开始理解。', en: 'Begin with the waterfront and wharf.' },
    action: 'question',
    target: 'why-ships-anchored'
  },
  {
    id: 'how-customs-worked',
    symbol: '◇',
    title: { zh: '清代海关如何查验货物？', en: 'How did Qing customs inspect goods?' },
    description: { zh: '进入粤海第一关的制度线索。', en: 'Open the customs-system clues at Yuehai First Customs.' },
    action: 'question',
    target: 'customs-registration'
  },
  {
    id: 'is-memorial-original',
    symbol: '▦',
    title: { zh: '纪念馆是清代原建筑吗？', en: 'Is the memorial hall an original Qing building?' },
    description: { zh: '辨别历史发生地、复建展示与原存文物。', en: 'Distinguish historic setting, reconstruction, and surviving fabric.' },
    action: 'question',
    target: 'memorial-hall-original'
  },
  {
    id: 'choose-route',
    symbol: '↗',
    title: { zh: '我有多少时间，应该怎么走？', en: 'Which route fits the time I have?' },
    description: { zh: '比较 30、60 与 90 分钟路线。', en: 'Compare the 30, 60, and 90-minute routes.' },
    action: 'explore',
    target: 'routes'
  },
  {
    id: 'study-challenge',
    symbol: '✦',
    title: { zh: '怎样把参观变成一次研学？', en: 'How can I turn this visit into field study?' },
    description: { zh: '打开双语观察与表达任务。', en: 'Open bilingual observation and reflection tasks.' },
    action: 'study',
    target: 'tasks'
  }
];

const routeDetailContent = {
  eyebrow: { zh: '路线检查点', en: 'ROUTE CHECKPOINTS' },
  duration: { zh: '时长', en: 'DURATION' },
  distance: { zh: '距离', en: 'DISTANCE' },
  audience: { zh: '适合人群', en: 'AUDIENCE' },
  progress: { zh: '路线进度', en: 'ROUTE PROGRESS' },
  manualMode: { zh: '手动导览模式', en: 'Manual guide mode' },
  manualDescription: {
    zh: '本阶段不申请持续定位。请根据现场地标依次确认到达，拒绝定位也能完成路线。',
    en: 'This stage does not request continuous location access. Follow field landmarks and confirm each arrival in order.'
  },
  landmark: { zh: '寻找地标', en: 'FIND THE LANDMARK' },
  arrivalHint: { zh: '到达提示', en: 'ARRIVAL CHECK' },
  openPlace: { zh: '查看点位详情', en: 'Open place details' },
  openLandmarkGuide: { zh: '打开地标罗盘', en: 'Open landmark compass' },
  smartGuide: { zh: '智慧导览', en: 'Smart guide' },
  smartGuideDescription: {
    zh: '带着当前景点进入审核知识问答，不上传位置坐标。',
    en: 'Ask source-checked questions with this place as context. No location coordinates are uploaded.'
  },
  openSmartGuide: { zh: '向智慧导览提问', en: 'Ask the smart guide' },
  confirmArrival: { zh: '手动确认到达', en: 'Mark as arrived' },
  reached: { zh: '已到达', en: 'Arrived' },
  current: { zh: '当前检查点', en: 'Current checkpoint' },
  locked: { zh: '完成上一站后解锁', en: 'Complete the previous stop to unlock' },
  completedTitle: { zh: '路线已完成', en: 'Route completed' },
  completedDescription: { zh: '你已依次完成全部检查点。', en: 'You have completed every checkpoint in order.' },
  saveFailed: { zh: '暂时无法保存路线进度', en: 'Unable to save route progress' },
  orderRequired: { zh: '请先完成当前检查点', en: 'Complete the current checkpoint first' },
  arrivedToast: { zh: '已记录到达', en: 'Arrival recorded' },
  completedToast: { zh: '路线完成', en: 'Route completed' },
  reset: { zh: '重新开始路线', en: 'Restart route' },
  resetTitle: { zh: '重新开始这条路线？', en: 'Restart this route?' },
  resetContent: { zh: '当前检查点进度将被清除。', en: 'Current checkpoint progress will be cleared.' },
  resetConfirm: { zh: '重置', en: 'Yes' },
  cancel: { zh: '取消', en: 'No' },
  resetFailed: { zh: '暂时无法重置', en: 'Unable to restart right now' },
  resetDone: { zh: '路线已重置', en: 'Route restarted' },
  missingTitle: { zh: '路线暂不可用', en: 'Route unavailable' },
  missingDescription: { zh: '路线参数可能无效，或内容仍在整理。', en: 'The route may be invalid or its content is still being prepared.' },
  back: { zh: '返回路线列表', en: 'Back to routes' },
  emptySeal: { zh: '路', en: 'RT' }
};

// 微信地图使用 GCJ-02；当前坐标均按此接口解释，正式数据接入时必须保持一致。
const MAP_COORDINATE_SYSTEM = 'gcj02';

const heritageDetailContent = {
  category: { zh: '类型', en: 'TYPE' },
  level: { zh: '遗产信息', en: 'HERITAGE NOTE' },
  address: { zh: '位置', en: 'LOCATION' },
  gallery: { zh: '图片资料', en: 'Gallery' },
  story: { zh: '读懂这里', en: 'Read the place' },
  learningTips: { zh: '研学提示', en: 'Study prompts' },
  relatedRoute: { zh: '关联路线', en: 'Related route' },
  landmarkGuide: { zh: '地标罗盘', en: 'Landmark compass' },
  landmarkGuideDescription: {
    zh: '先使用文字地标；定位与朝向会在完成现场核验后启用。',
    en: 'Start with field landmarks. Location and heading will unlock after on-site validation.'
  },
  openLandmarkGuide: { zh: '打开地标罗盘', en: 'Open landmark compass' },
  smartGuide: { zh: '智慧导览', en: 'Smart guide' },
  smartGuideDescription: {
    zh: '带着当前景点进入审核知识问答，不上传位置坐标。',
    en: 'Ask source-checked questions with this place as context. No location coordinates are uploaded.'
  },
  openSmartGuide: { zh: '向智慧导览提问', en: 'Ask the smart guide' },
  pending: {
    zh: '音频、视频、VR 与地图资料正在整理中。',
    en: 'Audio, video, VR, and map materials are being prepared.'
  },
  favorite: { zh: '收藏', en: 'Save' },
  favorited: { zh: '已收藏', en: 'Saved' },
  missingTitle: { zh: '内容暂未开放', en: 'This place is not open yet' },
  missingDescription: {
    zh: '该点位可能不存在，或资料仍在整理中。',
    en: 'The requested heritage entry may be missing or is being prepared.'
  },
  back: { zh: '返回导览', en: 'Back to explore' },
  saveFailed: { zh: '暂时无法保存', en: 'Unable to save right now' },
  saved: { zh: '已收藏', en: 'Saved' },
  removed: { zh: '已取消收藏', en: 'Removed' },
  emptySeal: { zh: '港', en: 'HP' }
};

const landmarkGuideContent = {
  eyebrow: { zh: '地标罗盘 · 试验功能', en: 'LANDMARK COMPASS · BETA' },
  intro: {
    zh: '用单次定位、设备朝向与现场地标辅助辨认方向，不提供转弯级步行导航。',
    en: 'Use a one-time location check, device heading, and field landmarks for orientation. This is not turn-by-turn walking navigation.'
  },
  privacyTitle: { zh: '位置只留在当前页面', en: 'Location stays on this page' },
  privacyDescription: {
    zh: '仅在你点击开始后申请一次定位；不保存、不上传、不发给 AI，离开页面立即停止罗盘。',
    en: 'Location is requested once only after you tap Start. It is not saved, uploaded, or sent to AI, and the compass stops when you leave.'
  },
  modelTitle: { zh: '3D 建筑模型', en: '3D building model' },
  modelPreparing: { zh: '移动模型准备中', en: 'Mobile model in preparation' },
  modelPreparingDescription: {
    zh: '原创低模已完成授权、来源和本地预算核验；在 CDN 托管、运行时接入与真机性能验收完成前，仍只提供文字地标。',
    en: 'The original low-poly model has passed rights, provenance, and local budget checks. Text landmarks remain in place until CDN hosting, runtime integration, and device performance validation are complete.'
  },
  modelAccuracy: { zh: '精度说明', en: 'Accuracy statement' },
  modelBudget: { zh: '移动端预算', en: 'Mobile budget' },
  modelBudgetValue: { zh: 'Low ≤ 2 MB · Standard ≤ 5 MB', en: 'Low ≤ 2 MB · Standard ≤ 5 MB' },
  hotspotTitle: { zh: '未来 3D 热点与现场观察点', en: 'Future 3D hotspots and field observation points' },
  compassTitle: { zh: '开始现场辨向', en: 'Orient yourself on site' },
  idleTitle: { zh: '尚未使用位置', en: 'Location has not been used' },
  idleDescription: {
    zh: '你也可以完全忽略罗盘，直接按下方文字地标继续路线。',
    en: 'You can ignore the compass and continue using the text landmark below.'
  },
  loadingTitle: { zh: '正在获取一次位置', en: 'Getting one location fix' },
  loadingDescription: {
    zh: '请在室外或较开阔位置短暂停留；本页不会持续记录轨迹。',
    en: 'Pause briefly outdoors or in an open area. This page does not record a continuous trail.'
  },
  activeTitle: { zh: '约略方位可用', en: 'Approximate bearing available' },
  manualTitle: { zh: '已切换文字地标', en: 'Using field landmarks' },
  navigationPendingTitle: { zh: '现场核验后启用定位', en: 'Location unlocks after field validation' },
  navigationPendingDescription: {
    zh: '当前目标坐标仍是 Demo 样例，不申请你的位置，也不显示数值距离或目标方向。请使用下方文字地标。',
    en: 'The destination coordinate is still a demo sample. Your location is not requested, and no numeric distance or target bearing is shown. Use the field landmark below.'
  },
  pausedTitle: { zh: '罗盘已暂停', en: 'Compass paused' },
  pausedDescription: {
    zh: '页面离开或导航结束后不会自动恢复；需要时请重新开始。',
    en: 'It does not resume automatically after leaving or ending navigation. Start again when needed.'
  },
  start: { zh: '开始定位导览', en: 'Start location guide' },
  restart: { zh: '重新获取位置', en: 'Get location again' },
  stop: { zh: '停止并清除', en: 'Stop and clear' },
  openSettings: { zh: '前往设置', en: 'Open settings' },
  locationLabel: { zh: '直线距离', en: 'STRAIGHT-LINE DISTANCE' },
  headingLabel: { zh: '设备朝向', en: 'DEVICE HEADING' },
  directionLabel: { zh: '目标方位', en: 'TARGET BEARING' },
  distanceUnavailable: { zh: '当前不显示', en: 'Not shown' },
  headingUnavailable: { zh: '等待稳定读数', en: 'Waiting for a stable reading' },
  directionUnavailable: { zh: '按文字地标辨认', en: 'Use the field landmark' },
  approximatePrefix: { zh: '约 ', en: 'about ' },
  approximateMeterSuffix: { zh: ' 米', en: ' m' },
  approximateKilometerSuffix: { zh: ' 公里', en: ' km' },
  bearingNotice: {
    zh: '方位扇区仅表示景点中心的大致直线方向，不代表道路可通行。',
    en: 'The bearing sector shows only the approximate straight-line direction to the place centre. It does not indicate a walkable path.'
  },
  landmarkTitle: { zh: '始终可用的文字地标', en: 'FIELD LANDMARK · ALWAYS AVAILABLE' },
  arrivalTitle: { zh: '到达判断', en: 'ARRIVAL CHECK' },
  routeConfirm: { zh: '我已在现场确认到达', en: 'I have confirmed arrival on site' },
  routeConfirmUnavailable: { zh: '请先完成路线中的上一检查点', en: 'Complete the previous route checkpoint first' },
  routeArrived: { zh: '已记录到达', en: 'Arrival recorded' },
  routeCompleted: { zh: '路线完成', en: 'Route completed' },
  saveFailed: { zh: '暂时无法保存路线进度', en: 'Unable to save route progress' },
  missingTitle: { zh: '地标导览暂不可用', en: 'Landmark guide unavailable' },
  missingDescription: {
    zh: '页面参数可能无效，或该点位还没有地标配置。',
    en: 'The page parameter may be invalid, or this place has no landmark configuration yet.'
  },
  back: { zh: '返回游古港', en: 'Back to Explore' }
};

const navigationReasonContent = {
  'field-unverified': {
    zh: '当前坐标只用于 Demo，尚未完成现场步行核验，因此隐藏距离和目标方位；请按匾额、石狮与现场标识辨认。',
    en: 'The sample coordinate has not passed an on-site walking check, so distance and target bearing are hidden. Use the plaque, stone lions, and on-site signs.'
  },
  'navigation-not-ready': { zh: '现场发布验证尚未完成，已隐藏距离和目标方位。', en: 'Field release validation is incomplete, so distance and target bearing are hidden.' },
  'location-approximate': {
    zh: '位置误差较大，只显示约略距离；请按文字地标继续。',
    en: 'Location accuracy is limited, so only an approximate distance is shown. Continue with the field landmark.'
  },
  'location-poor': { zh: '当前定位不可靠，已隐藏距离和方向。', en: 'The current location fix is unreliable, so distance and direction are hidden.' },
  'location-stale': { zh: '位置读数已过期，请重新获取或使用文字地标。', en: 'The location fix is stale. Get a new fix or use the field landmark.' },
  'location-invalid': { zh: '没有可用的位置读数，请使用文字地标。', en: 'No valid location fix is available. Use the field landmark.' },
  'outside-site': { zh: '你可能不在古港现场，已隐藏距离和方向。', en: 'You may be away from the port site, so distance and direction are hidden.' },
  'coordinate-system-mismatch': { zh: '目标坐标系尚未确认，已隐藏目标方向。', en: 'The destination coordinate system is not confirmed, so the target bearing is hidden.' },
  'target-nearby': { zh: '已经接近景点中心，方向容易跳动；请寻找现场入口与标识。', en: 'You are close to the place centre, where bearings can jump. Look for the entrance and on-site signs.' },
  'compass-missing': { zh: '等待罗盘读数；你可以直接使用文字地标。', en: 'Waiting for a compass reading. You can continue with the field landmark.' },
  'compass-warming': { zh: '正在判断罗盘稳定性，请平稳握持手机。', en: 'Checking compass stability. Hold the phone steady.' },
  'compass-unreliable': { zh: '罗盘精度不可靠，已隐藏目标方向。', en: 'Compass accuracy is unreliable, so the target bearing is hidden.' },
  'compass-unstable': { zh: '罗盘读数波动较大，已隐藏目标方向。', en: 'Compass readings are unstable, so the target bearing is hidden.' }
};

const navigationErrorContent = {
  'permission-denied': { zh: '位置权限已被拒绝。仍可使用文字地标；如需定位，请从设置中重新允许。', en: 'Location permission was denied. Field landmarks still work; allow location in Settings if needed.' },
  'privacy-required': { zh: '正式 AppID 尚需完成微信隐私授权接入，当前请使用文字地标。', en: 'The formal AppID still needs WeChat privacy-consent integration. Use the field landmark for now.' },
  'system-location-disabled': { zh: '系统定位服务不可用，请开启后重试，或使用文字地标。', en: 'System location services are unavailable. Enable them and try again, or use the field landmark.' },
  'location-unsupported': { zh: '当前设备或环境不支持定位，请使用文字地标。', en: 'Location is not supported in this device or environment. Use the field landmark.' },
  'location-invalid': { zh: '定位返回了无效数据，请使用文字地标。', en: 'Location returned invalid data. Use the field landmark.' },
  'location-unavailable': { zh: '暂时无法获取位置，请稍后重试或使用文字地标。', en: 'Location is temporarily unavailable. Try again later or use the field landmark.' },
  'compass-unavailable': { zh: '罗盘暂不可用，已保留距离与文字地标。', en: 'The compass is unavailable. Distance and field landmarks remain available.' },
  'compass-unsupported': { zh: '当前设备不支持罗盘，已切换文字地标。', en: 'This device does not support a compass. Field landmarks are shown instead.' },
  'settings-unavailable': { zh: '暂时无法打开设置，请从微信设置中手动调整权限。', en: 'Settings cannot be opened right now. Adjust the permission manually in WeChat Settings.' }
};

const directionContent = {
  ahead: { zh: '大致在前方', en: 'Roughly ahead' },
  'slight-right': { zh: '大致在右前方', en: 'Roughly ahead-right' },
  right: { zh: '大致在右侧', en: 'Roughly to the right' },
  behind: { zh: '大致在后方', en: 'Roughly behind' },
  left: { zh: '大致在左侧', en: 'Roughly to the left' },
  'slight-left': { zh: '大致在左前方', en: 'Roughly ahead-left' }
};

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
  emptyTitle: { zh: '更多内容正在整理', en: 'More content is coming' },
  emptyDescription: { zh: '欢迎稍后回来查看。', en: 'Please return later.' },
  emptySeal: { zh: '忆', en: 'ST' }
};

const profilePageContent = {
  eyebrow: { zh: '你的古港手账', en: 'YOUR PORT NOTEBOOK' },
  title: { zh: '我的', en: 'My Notes' },
  subtitle: {
    zh: '这里保存你收藏的点位和完成的任务，仅存储在当前设备。',
    en: 'Saved places and completed tasks stay on this device only.'
  },
  audienceTitle: { zh: '我的游览方式', en: 'My experience mode' },
  audienceSubtitle: { zh: '可随时切换，不会清除收藏和任务。', en: 'Switch at any time without losing saved items or tasks.' },
  motionTitle: { zh: '页面动效', en: 'Page motion' },
  motionDescription: { zh: '如对动态效果敏感，可关闭页面进入动画。', en: 'Turn off page entrance motion if you are sensitive to animation.' },
  motionOn: { zh: '已减少', en: 'Reduced' },
  motionOff: { zh: '标准', en: 'Standard' },
  favorites: { zh: '我的收藏', en: 'Saved places' },
  tasks: { zh: '已完成任务', en: 'Completed tasks' },
  clear: { zh: '清除演示数据', en: 'Clear demo data' },
  noFavoritesTitle: { zh: '还没有收藏点位', en: 'No saved places yet' },
  noFavoritesDescription: {
    zh: '进入任意遗产详情页，点击“收藏”即可保存。',
    en: 'Open a heritage detail page and tap Save.'
  },
  explore: { zh: '去逛逛', en: 'Explore heritage' },
  noTasksTitle: { zh: '还没有完成任务', en: 'No task completed yet' },
  noTasksDescription: {
    zh: '完成研学页的一项任务后，它会出现在这里。',
    en: 'Complete a task on the Study page to collect it here.'
  },
  study: { zh: '开始研学', en: 'Start a study walk' },
  clearTitle: { zh: '清除演示数据？', en: 'Clear demo data?' },
  clearContent: {
    zh: '当前设备中的收藏点位、已完成任务和路线进度将被清除。',
    en: 'Saved places, completed tasks, and route progress on this device will be removed.'
  },
  clearConfirm: { zh: '确认', en: 'Yes' },
  cancel: { zh: '取消', en: 'No' },
  clearFailed: { zh: '暂时无法清除', en: 'Unable to clear right now' },
  cleared: { zh: '已清除', en: 'Cleared' },
  emptySeal: { zh: '记', en: 'ME' }
};

function localizeList(items, language) {
  return (items || [])
    .map((item) => getLocalized(item, language))
    .filter(Boolean);
}

function localizeFields(fields, language) {
  return Object.keys(fields).reduce((result, key) => {
    result[key] = getLocalized(fields[key], language);
    return result;
  }, {});
}

function formatApproximateDistance(distanceMeters, language) {
  if (!Number.isFinite(distanceMeters) || distanceMeters < 0) {
    return '';
  }

  if (distanceMeters < 1000) {
    const roundedMeters = distanceMeters < 100
      ? Math.max(5, Math.round(distanceMeters / 5) * 5)
      : Math.round(distanceMeters / 10) * 10;
    return `${getLocalized(landmarkGuideContent.approximatePrefix, language)}${roundedMeters}${getLocalized(landmarkGuideContent.approximateMeterSuffix, language)}`;
  }

  const roundedKilometers = Number((distanceMeters / 1000).toFixed(1));
  return `${getLocalized(landmarkGuideContent.approximatePrefix, language)}${roundedKilometers}${getLocalized(landmarkGuideContent.approximateKilometerSuffix, language)}`;
}

function getCardinalDirection(heading, language) {
  if (!Number.isFinite(heading)) {
    return '';
  }
  const chinese = ['北', '东北', '东', '东南', '南', '西南', '西', '西北'];
  const english = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round((((heading % 360) + 360) % 360) / 45) % 8;
  return language === 'en' ? english[index] : chinese[index];
}

function canShowGuidanceDistance(guidance) {
  return Boolean(
    guidance
    && guidance.distanceAvailable
    && !['field-unverified', 'navigation-not-ready', 'coordinate-system-mismatch']
      .includes(guidance.manualReason)
  );
}

function getLandmarkNavigationView(state = {}, language = 'zh') {
  const safeLanguage = language === 'en' ? 'en' : 'zh';
  const labels = localizeFields(landmarkGuideContent, safeLanguage);
  const guidance = state.guidance || null;

  if (state.phase === 'blocked') {
    return {
      tone: 'manual',
      title: labels.navigationPendingTitle,
      description: labels.navigationPendingDescription,
      distanceText: labels.distanceUnavailable,
      headingText: labels.headingUnavailable,
      directionText: labels.directionUnavailable,
      dialRotation: 0,
      arrowRotation: 0,
      showDirection: false,
      showSettings: false
    };
  }

  if (state.phase === 'loading') {
    return {
      tone: 'loading',
      title: labels.loadingTitle,
      description: labels.loadingDescription,
      distanceText: labels.distanceUnavailable,
      headingText: labels.headingUnavailable,
      directionText: labels.directionUnavailable,
      dialRotation: 0,
      arrowRotation: 0,
      showDirection: false,
      showSettings: false
    };
  }

  if (state.phase === 'paused') {
    return {
      tone: 'paused',
      title: labels.pausedTitle,
      description: labels.pausedDescription,
      distanceText: labels.distanceUnavailable,
      headingText: labels.headingUnavailable,
      directionText: labels.directionUnavailable,
      dialRotation: 0,
      arrowRotation: 0,
      showDirection: false,
      showSettings: false
    };
  }

  if (state.phase === 'error') {
    const errorContent = navigationErrorContent[state.errorCode]
      || navigationErrorContent['location-unavailable'];
    return {
      tone: 'warning',
      title: labels.manualTitle,
      description: getLocalized(errorContent, safeLanguage),
      distanceText: canShowGuidanceDistance(guidance)
        ? formatApproximateDistance(guidance.distanceMeters, safeLanguage)
        : labels.distanceUnavailable,
      headingText: guidance && Number.isFinite(guidance.heading)
        ? `${Math.round(guidance.heading)}° · ${getCardinalDirection(guidance.heading, safeLanguage)}`
        : labels.headingUnavailable,
      directionText: labels.directionUnavailable,
      dialRotation: guidance && Number.isFinite(guidance.heading) ? -guidance.heading : 0,
      arrowRotation: 0,
      showDirection: false,
      showSettings: ['permission-denied', 'system-location-disabled'].includes(state.errorCode)
    };
  }

  if (state.phase === 'active' && guidance) {
    const showDirection = guidance.directionMode === 'sector';
    const reasonContent = navigationReasonContent[guidance.manualReason]
      || navigationReasonContent['compass-missing'];
    return {
      tone: showDirection ? 'ready' : 'manual',
      title: showDirection ? labels.activeTitle : labels.manualTitle,
      description: showDirection
        ? labels.bearingNotice
        : getLocalized(reasonContent, safeLanguage),
      distanceText: canShowGuidanceDistance(guidance)
        ? formatApproximateDistance(guidance.distanceMeters, safeLanguage)
        : labels.distanceUnavailable,
      headingText: Number.isFinite(guidance.heading)
        ? `${Math.round(guidance.heading)}° · ${getCardinalDirection(guidance.heading, safeLanguage)}`
        : labels.headingUnavailable,
      directionText: showDirection
        ? getLocalized(directionContent[guidance.directionBucket], safeLanguage)
        : labels.directionUnavailable,
      dialRotation: Number.isFinite(guidance.heading) ? -guidance.heading : 0,
      arrowRotation: showDirection ? guidance.relativeDirection : 0,
      showDirection,
      showSettings: false
    };
  }

  return {
    tone: 'idle',
    title: labels.idleTitle,
    description: labels.idleDescription,
    distanceText: labels.distanceUnavailable,
    headingText: labels.headingUnavailable,
    directionText: labels.directionUnavailable,
    dialRotation: 0,
    arrowRotation: 0,
    showDirection: false,
    showSettings: false
  };
}

function getAudienceOptions(language = 'zh', activeMode = 'visitor') {
  const safeMode = audienceModes.some((item) => item.id === activeMode) ? activeMode : 'visitor';

  return audienceModes.map((item) => ({
    id: item.id,
    label: getLocalized(item.label, language),
    description: getLocalized(item.description, language),
    guidance: getLocalized(item.guidance, language),
    active: item.id === safeMode
  }));
}

function getActiveAudience(language = 'zh', activeMode = 'visitor') {
  return getAudienceOptions(language, activeMode).find((item) => item.active);
}

function resolveMediaPath(assetId, expectedType) {
  const asset = mediaAssetService.resolveMediaAsset(assetId, {
    expectedType,
    intendedUse: 'miniapp'
  });
  return asset ? asset.pathOrUrl : '';
}

function resolveGallery(assetIds) {
  if (!Array.isArray(assetIds)) {
    return [];
  }
  return assetIds
    .map((assetId) => resolveMediaPath(assetId, 'image'))
    .filter(Boolean);
}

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
    imageUrl: resolveMediaPath(item.imageAssetId, 'image'),
    gallery: resolveGallery(item.galleryAssetIds),
    imageFallbackText: language === 'en' ? 'Image pending' : '图片待补充',
    mediaNote: getLocalized(item.mediaNote, language),
    learningTips: localizeList(item.learningTips, language),
    routeIds: item.routeIds || [],
    coordinates: item.coordinates || []
  };
}

function isValidCoordinates(coordinates) {
  if (!Array.isArray(coordinates) || coordinates.length !== 2) {
    return false;
  }

  const [longitude, latitude] = coordinates;
  return Number.isFinite(longitude)
    && Number.isFinite(latitude)
    && longitude >= -180
    && longitude <= 180
    && latitude >= -90
    && latitude <= 90;
}

function buildMapData(items) {
  const markers = items
    .filter((item) => isValidCoordinates(item.coordinates))
    .map((item, index) => ({
      id: index + 1,
      heritageId: item.id,
      latitude: item.coordinates[1],
      longitude: item.coordinates[0],
      title: item.title,
      callout: {
        content: item.title,
        display: 'BYCLICK',
        padding: 8,
        borderRadius: 8,
        color: '#173C3C',
        bgColor: '#FFFDF8'
      }
    }));

  if (!markers.length) {
    return {
      center: { longitude: 113.3952, latitude: 23.0925 },
      coordinateSystem: MAP_COORDINATE_SYSTEM,
      markers: []
    };
  }

  const total = markers.reduce((result, marker) => ({
    longitude: result.longitude + marker.longitude,
    latitude: result.latitude + marker.latitude
  }), { longitude: 0, latitude: 0 });

  return {
    center: {
      longitude: total.longitude / markers.length,
      latitude: total.latitude / markers.length
    },
    coordinateSystem: MAP_COORDINATE_SYSTEM,
    markers
  };
}

function localizeTask(task, language, completedIds) {
  const completed = completedIds.includes(task.id);

  return {
    id: task.id,
    title: getLocalized(task.title, language),
    description: getLocalized(task.description, language),
    duration: getLocalized(task.duration, language),
    audience: getLocalized(task.audience, language),
    difficulty: getLocalized(task.difficulty, language),
    locationId: task.locationId,
    steps: (task.steps || []).map((step) => getLocalized(step, language)),
    extension: getLocalized(task.extension, language),
    completed,
    indexLabel: language === 'en' ? 'TASK' : '任务',
    extensionLabel: language === 'en' ? 'Try more' : '延伸',
    locationActionText: language === 'en' ? 'Open place' : '查看点位',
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
  return routeService.listRoutes(language);
}

function getRoutesByHeritageId(heritageId, language = 'zh') {
  return listRoutes(language)
    .filter((route) => route.steps.some((step) => step.heritageId === heritageId));
}

function listStudyTasks(language = 'zh', completedIds = []) {
  return studyTasks.map((task) => localizeTask(task, language, completedIds));
}

function getStudyPage(language = 'zh', completedIds = [], audienceMode = 'visitor') {
  const completedTasks = listStudyTasks(language, completedIds);
  const completedCount = completedTasks.filter((task) => task.completed).length;
  const safeAudienceMode = audienceModes.some((item) => item.id === audienceMode) ? audienceMode : 'visitor';

  return {
    eyebrow: language === 'en' ? 'LEARN BY WALKING' : '边走边学',
    title: language === 'en' ? 'Study in the Ancient Port' : '在古港里学习',
    subtitle: language === 'en'
      ? 'Short bilingual tasks turn a walk into a small field study.'
      : '把一段步行变成一次轻量、双语的田野探究。',
    media: {
      imageUrl: resolveMediaPath('huangpu-village-history-hall-01', 'image'),
      caption: language === 'en'
        ? 'Huangpu Village history exhibition hall · photo by the project team'
        : '黄埔古村人文历史展览馆　项目组自摄'
    },
    sealText: language === 'en' ? 'ST' : '学',
    fieldNoteLabel: language === 'en' ? 'YOUR FIELD NOTES' : '你的田野记录',
    privacyTip: language === 'en'
      ? 'No check-in is collected. Tasks are saved only on this device.'
      : '不收集打卡信息，任务状态仅保存在当前设备。',
    saveFailed: language === 'en' ? 'Unable to save right now' : '暂时无法保存',
    audiences: [
      {
        id: 'visitor',
        label: language === 'en' ? 'Visitors' : '普通游客',
        description: language === 'en' ? 'Read the port through a short walk.' : '用一段轻量步行读懂古港。',
        active: safeAudienceMode === 'visitor'
      },
      {
        id: 'study',
        label: language === 'en' ? 'K-12 learners' : '中小学生',
        description: language === 'en' ? 'Observe, sketch, and discuss on site.' : '现场观察、速写与讨论。',
        active: safeAudienceMode === 'study'
      },
      {
        id: 'international',
        label: language === 'en' ? 'International students' : '留学生',
        description: language === 'en' ? 'Compare Guangzhou with global port history.' : '把广州放入全球口岸史比较。',
        active: safeAudienceMode === 'international'
      }
    ],
    progress: language === 'en'
      ? `${completedCount}/${studyTasks.length} tasks completed`
      : `已完成 ${completedCount}/${studyTasks.length} 项任务`,
    tasks: completedTasks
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

function getExplorePage(language = 'zh', activeCategory = 'all') {
  const safeCategory = Object.prototype.hasOwnProperty.call(categoryLabels, activeCategory)
    ? activeCategory
    : 'all';
  const heritageList = listHeritage({ category: safeCategory, language });

  return {
    labels: localizeFields(explorePageContent, language),
    categories: getCategoryOptions(language),
    activeCategory: safeCategory,
    heritageList,
    map: buildMapData(heritageList),
    routes: listRoutes(language)
  };
}

function getHeritageDetailPage(id, language = 'zh') {
  const heritage = getHeritageById(id, language);

  return {
    heritage,
    routes: heritage ? getRoutesByHeritageId(id, language) : [],
    landmarkGuideAvailable: heritage ? landmarkGuideService.hasGuideForPlace(id) : false,
    labels: localizeFields(heritageDetailContent, language)
  };
}

function getLandmarkGuidePage(id, language = 'zh') {
  const safeLanguage = language === 'en' ? 'en' : 'zh';
  const heritage = getHeritageById(id, safeLanguage);
  const landmarkGuide = landmarkGuideService.getGuideForPlace(id, safeLanguage);
  const model = modelAssetService.getAssetForPlace(id, safeLanguage);

  return {
    place: heritage ? {
      id: heritage.id,
      title: heritage.title,
      summary: heritage.summary
    } : null,
    landmarkGuide,
    model,
    destination: landmarkGuide ? { ...landmarkGuide.destination } : null,
    labels: localizeFields(landmarkGuideContent, safeLanguage),
    navigation: getLandmarkNavigationView({
      phase: landmarkGuide && landmarkGuide.navigationReady ? 'idle' : 'blocked'
    }, safeLanguage)
  };
}

function getStoriesPage(type, language = 'zh') {
  return {
    items: listStories(type, language),
    labels: localizeFields(storiesPageContent, language)
  };
}

function getProfilePage(language = 'zh', options = {}) {
  const {
    audienceMode = 'visitor',
    completedIds = [],
    favoriteIds = [],
    reducedMotion = false
  } = options;
  const audiences = getAudienceOptions(language, audienceMode);
  const activeAudience = audiences.find((item) => item.active);

  return {
    audienceMode: activeAudience.id,
    audiences,
    reducedMotion: reducedMotion === true,
    completedTasks: listStudyTasks(language, completedIds).filter((task) => task.completed),
    favoriteItems: getFavorites(favoriteIds, language),
    labels: localizeFields(profilePageContent, language)
  };
}

function getLanguageSwitchContent(language = 'zh') {
  return {
    ariaLabel: language === 'en' ? 'Switch language' : '切换语言'
  };
}

function getGuideKnowledgeDiscovery(language = 'zh', options = {}) {
  const safeLanguage = language === 'en' ? 'en' : 'zh';
  const activeTopicId = guideKnowledgeDiscoveryService.resolveKnowledgeTopicId(options.topicId);
  const knowledgeQuery = guideKnowledgeDiscoveryService.sanitizeSearchQuery(options.query);
  const reviewedQuestions = guideKnowledgeDiscoveryService.searchReviewedQuestions({
    language: safeLanguage,
    topicId: activeTopicId,
    query: knowledgeQuery
  }).map((item, index) => ({
    ...item,
    indexLabel: String(index + 1).padStart(2, '0')
  }));
  const knowledgeResultCount = reviewedQuestions.length;
  return {
    knowledgeTopics: guideKnowledgeDiscoveryService.listKnowledgeTopics(safeLanguage),
    activeTopicId,
    knowledgeQuery,
    maxKnowledgeSearchLength: guideKnowledgeDiscoveryService.MAX_SEARCH_LENGTH,
    knowledgeResultCount,
    knowledgeResultCountLabel: safeLanguage === 'en'
      ? `${knowledgeResultCount} ${knowledgeResultCount === 1 ? 'result' : 'results'}`
      : `找到 ${knowledgeResultCount} 条审核问题`,
    knowledgeSearchEmpty: knowledgeResultCount === 0,
    reviewedQuestions
  };
}

function getGuidePage(language = 'zh', audienceMode = 'visitor') {
  const safeLanguage = language === 'en' ? 'en' : 'zh';
  const knowledgeDiscovery = getGuideKnowledgeDiscovery(safeLanguage);
  const reviewedQuestionCount = knowledgeDiscovery.reviewedQuestions.length;
  const labels = localizeFields(guidePageContent, safeLanguage);
  labels.statusDescription = safeLanguage === 'en'
    ? `This version uses ${reviewedQuestionCount} bilingual local knowledge entries. It shows an answer and every source only for an exact reviewed match; other questions receive a clear evidence boundary. The remote AI endpoint is off by default.`
    : `当前使用 ${reviewedQuestionCount} 条双语本地知识；只有精确命中审核问题才展示答案与全部来源，其他问题会明确说明资料边界。远端 AI 接口默认关闭。`;
  const glossary = guideGlossaryService.listPublishedTerms(safeLanguage).map((term) => ({
    ...term,
    sourceCountLabel: safeLanguage === 'en'
      ? `${term.sourceRefs.length} ${term.sourceRefs.length === 1 ? 'source' : 'sources'}`
      : `关联 ${term.sourceRefs.length} 条来源`
  }));
  return {
    labels,
    audiences: getAudienceOptions(safeLanguage, audienceMode),
    activeAudience: getActiveAudience(safeLanguage, audienceMode),
    maxQuestionLength: guideApiConfig.maxQuestionLength,
    reviewedQuestionCount,
    questionCountLabel: safeLanguage === 'en'
      ? `${reviewedQuestionCount} reviewed entries`
      : `${reviewedQuestionCount} 条审核知识`,
    ...knowledgeDiscovery,
    glossary,
    prompts: guidePrompts.map((item) => ({
      id: item.id,
      symbol: item.symbol,
      title: getLocalized(item.title, safeLanguage),
      description: getLocalized(item.description, safeLanguage),
      ariaLabel: `${getLocalized(item.title, safeLanguage)}。${getLocalized(item.description, safeLanguage)}`,
      action: item.action,
      target: item.target
    }))
  };
}

function getRouteDetailPage(routeId, language = 'zh', progress = null) {
  const labels = localizeFields(routeDetailContent, language);
  const route = routeService.getRouteById(routeId, language);
  if (!route) {
    return { route: null, progress: null, labels };
  }

  const safeProgress = progress && progress.routeId === route.id
    ? progress
    : {
      routeId: route.id,
      reachedCheckpointIds: [],
      reachedCount: 0,
      totalCount: route.steps.length,
      nextCheckpointId: route.steps[0] ? route.steps[0].id : '',
      completed: false
    };
  const reachedIds = new Set(safeProgress.reachedCheckpointIds || []);
  const steps = route.steps.map((step) => {
    const reached = reachedIds.has(step.id);
    const current = safeProgress.nextCheckpointId === step.id;
    return {
      ...step,
      landmarkGuideAvailable: landmarkGuideService.hasGuideForPlace(step.heritageId),
      reached,
      current,
      locked: !reached && !current,
      statusText: reached ? labels.reached : (current ? labels.current : labels.locked)
    };
  });
  const totalCount = steps.length;
  const reachedCount = Math.min(safeProgress.reachedCount || 0, totalCount);

  return {
    route: { ...route, steps },
    progress: {
      ...safeProgress,
      reachedCount,
      totalCount,
      percent: totalCount ? Math.round((reachedCount / totalCount) * 100) : 0,
      text: language === 'en'
        ? `${reachedCount}/${totalCount} checkpoints`
        : `已完成 ${reachedCount}/${totalCount} 个检查点`
    },
    labels
  };
}

function getHomeContent(language = 'zh', audienceMode = 'visitor') {
  const isEnglish = language === 'en';
  const audiences = getAudienceOptions(language, audienceMode);

  return {
    hero: {
      brand: isEnglish ? 'Ancient Huangpu Port' : '黄埔古港',
      eyebrow: isEnglish ? 'MARITIME SILK ROAD · GUANGZHOU' : '海上丝绸之路 · 广州',
      title: isEnglish ? 'A port village where the world once arrived' : '世界曾在这里靠岸',
      subtitle: isEnglish
        ? 'Walk through Ancient Huangpu Port and read the stories of anchorage, trade, and village life.'
        : '走进黄埔古港，从停泊、通商到村落日常，读懂一座海丝古港的故事。',
      imageUrl: resolveMediaPath('huangpu-port-archway-01', 'image')
    },
    audiencePromptTitle: isEnglish ? 'Choose how to explore' : '选择你的游览方式',
    audiencePromptSubtitle: isEnglish
      ? 'The interface will remember your preference on this device.'
      : '小程序会在当前设备记住你的选择。',
    audiences,
    activeAudience: getActiveAudience(language, audienceMode),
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
        id: 'guide',
        label: isEnglish ? 'Smart guide' : '智慧导览',
        description: isEnglish ? 'Trusted local questions' : '可信本地问答入口',
        symbol: '✦'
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
    featuredActionText: isEnglish ? 'Explore' : '查看导览',
    routeTitle: isEnglish ? 'A suggested walk' : '推荐走法',
    featured: listHeritage({ language, limit: 3 }),
    route: routeService.getRecommendedRoute(audienceMode, language),
    notice: isEnglish
      ? 'Building photos are shot by the project team. Waterfront and audio material are still being prepared.'
      : '建筑照片由项目组自摄，水岸与音频资料仍在整理中。'
  };
}

module.exports = {
  getAudienceOptions,
  getCategoryOptions,
  getExplorePage,
  getFavorites,
  getHeritageById,
  getHeritageDetailPage,
  getLandmarkGuidePage,
  getLandmarkNavigationView,
  getHomeContent,
  getGuideKnowledgeDiscovery,
  getGuidePage,
  getLanguageSwitchContent,
  getProfilePage,
  getRouteDetailPage,
  getRoutesByHeritageId,
  getStudyPage,
  getStoriesPage,
  listHeritage,
  listRoutes,
  listStories,
  listStudyTasks
};
