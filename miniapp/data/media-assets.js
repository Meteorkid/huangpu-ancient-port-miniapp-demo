// 项目自摄建筑照片：同一次现场拍摄、同一权利人、同一许可，授权元数据由工厂统一生成，
// 每条只需人工核对资源 ID 与拍摄对象。
const PROJECT_PHOTO_RIGHTS = {
  type: 'image',
  rightsStatus: 'approved-original',
  creator: '黄埔古港智慧导览项目拍摄组',
  rightsOwner: '黄埔古港智慧导览项目组',
  sourceReferenceIds: [],
  licenseId: 'license-project-original-2025-huangpu-buildings',
  proofReference: 'rights-index/2025-07-18-huangpu-building-photos',
  allowedUses: ['miniapp', 'public-repository'],
  attribution: '照片由黄埔古港智慧导览项目组于 2025-07-18 在黄埔村现场拍摄',
  reviewedAt: '2026-07-27'
};

function createProjectPhoto(id) {
  return {
    ...PROJECT_PHOTO_RIGHTS,
    id,
    pathOrUrl: `/assets/approved/${id}.jpg`
  };
}

// tabBar 线稿图标：项目自行绘制，取形于上述自摄照片中的建筑，不临摹任何第三方图标集。
const TABBAR_ICON_RIGHTS = {
  type: 'icon',
  rightsStatus: 'approved-original',
  creator: '黄埔古港智慧导览项目组',
  rightsOwner: '黄埔古港智慧导览项目组',
  sourceReferenceIds: [],
  licenseId: 'license-project-original-2026-tabbar-icons',
  proofReference: 'rights-index/2026-07-28-tabbar-icon-drawings',
  allowedUses: ['miniapp', 'public-repository'],
  attribution: '图标由黄埔古港智慧导览项目组绘制，取形于项目自摄的黄埔村建筑',
  reviewedAt: '2026-07-28'
};

function createTabbarIcon(id) {
  return {
    ...TABBAR_ICON_RIGHTS,
    id,
    pathOrUrl: `/assets/approved/tabbar/${id.replace('tabbar-', '')}.png`
  };
}

module.exports = [
  // 「古港遗风」牌坊，黄埔古港入口标识
  createProjectPhoto('huangpu-port-archway-01'),
  createProjectPhoto('huangpu-port-archway-02'),
  // 黄埔古村人文历史展览馆正门
  createProjectPhoto('huangpu-village-history-hall-01'),
  // 粤海第一关纪念馆正门，含匾额与成对石狮
  createProjectPhoto('yuehai-customs-gate-01'),
  // 梁氏宗祠
  createProjectPhoto('liang-clan-ancestral-hall-01'),
  createProjectPhoto('liang-clan-ancestral-hall-02'),
  // 晃亭梁公祠
  createProjectPhoto('huangting-liang-hall-01'),
  // 左垣家塾
  createProjectPhoto('zuoyuan-study-hall-01'),
  createProjectPhoto('zuoyuan-study-hall-02'),
  // 叠院，村内传统民居，保留趟栊门
  createProjectPhoto('dieyuan-residence-01'),
  // 主山冯公祠
  createProjectPhoto('zhushan-feng-hall-01'),
  createProjectPhoto('zhushan-feng-hall-02'),
  // tabBar 图标：牌坊 / 镬耳屋 / 灯笼 / 窗棂 / 趟栊门
  createTabbarIcon('tabbar-home'),
  createTabbarIcon('tabbar-home-active'),
  createTabbarIcon('tabbar-explore'),
  createTabbarIcon('tabbar-explore-active'),
  createTabbarIcon('tabbar-guide'),
  createTabbarIcon('tabbar-guide-active'),
  createTabbarIcon('tabbar-study'),
  createTabbarIcon('tabbar-study-active'),
  createTabbarIcon('tabbar-profile'),
  createTabbarIcon('tabbar-profile-active'),
  {
    id: 'yuehai-customs-low-model-01',
    type: 'model',
    rightsStatus: 'approved-original',
    creator: '黄埔古港智慧导览项目组',
    rightsOwner: '黄埔古港智慧导览项目组',
    sourceReferenceIds: ['yuehai-customs-gate-01'],
    licenseId: 'license-project-original-2026-yuehai-customs-low-model',
    proofReference: 'model-provenance/2026-08-05-yuehai-customs-low-model',
    allowedUses: ['miniapp', 'public-repository'],
    attribution: '项目组依据自摄粤海第一关正门照片制作的原创简化几何模型',
    reviewedAt: '2026-08-05',
    pathOrUrl: '/assets/approved/models/yuehai-customs-low.glb'
  }
];
