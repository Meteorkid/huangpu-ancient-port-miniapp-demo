const modelAssets = [
  {
    id: 'yuehai-customs-mobile-model',
    version: 1,
    placeId: 'yuehai-customs',
    status: 'preparing',
    title: {
      zh: '粤海第一关移动模型',
      en: 'Yuehai First Customs mobile model'
    },
    accuracyStatement: {
      zh: '基于现场照片匹配的艺术化重建，非测绘模型；当前移动端版本尚未发布。',
      en: 'An artistic, photo-matched reconstruction rather than a surveyed model. The mobile version is not yet published.'
    },
    source: {
      resourceId: 'yuehai-customs-model-master',
      sourceAssetId: 'yuehai-customs-photomatched-npr-sample',
      manifestVersion: 1,
      reconstructionLevel: 'artistic-photo-matched',
      provenanceStatus: 'documented',
      rightsStatus: 'pending-review',
      licenseId: '',
      attribution: ''
    },
    release: {
      runtimeStatus: 'pending-integration',
      deviceValidationStatus: 'pending'
    },
    lods: [
      {
        id: 'low',
        version: 1,
        format: 'glb',
        status: 'pending-export',
        url: '',
        byteSize: 0,
        maxBytes: 2 * 1024 * 1024,
        maxTriangles: 35000,
        maxDrawCalls: 20,
        maxMaterials: 4,
        maxTextureSize: 1024,
        triangleCount: 0,
        drawCallCount: 0,
        materialCount: 0,
        maxTextureDimension: 0,
        sha256: ''
      },
      {
        id: 'standard',
        version: 1,
        format: 'glb',
        status: 'pending-export',
        url: '',
        byteSize: 0,
        maxBytes: 5 * 1024 * 1024,
        maxTriangles: 80000,
        maxDrawCalls: 40,
        maxMaterials: 8,
        maxTextureSize: 2048,
        triangleCount: 0,
        drawCallCount: 0,
        materialCount: 0,
        maxTextureDimension: 0,
        sha256: ''
      }
    ],
    hotspots: [
      {
        id: 'main-plaque',
        title: { zh: '正门匾额', en: 'Main plaque' },
        prompt: { zh: '观察匾额字序与门面中心轴线。', en: 'Observe the plaque order and the façade’s central axis.' }
      },
      {
        id: 'colonnade',
        title: { zh: '前廊立柱', en: 'Front colonnade' },
        prompt: { zh: '比较立柱节奏与入口尺度。', en: 'Compare the column rhythm with the scale of the entrance.' }
      },
      {
        id: 'stone-lions',
        title: { zh: '入口石狮', en: 'Entrance stone lions' },
        prompt: { zh: '寻找入口两侧成对设置的构件。', en: 'Look for the paired features on either side of the entrance.' }
      },
      {
        id: 'doorway',
        title: { zh: '中央门洞', en: 'Central doorway' },
        prompt: { zh: '从门洞理解建筑的进入顺序。', en: 'Use the doorway to read the sequence of entry.' }
      },
      {
        id: 'roof-ridge',
        title: { zh: '屋脊与瓦面', en: 'Roof ridge and tiles' },
        prompt: { zh: '抬头观察屋脊轮廓与瓦面层次。', en: 'Look up to compare the ridge profile and layers of roof tiles.' }
      },
      {
        id: 'front-steps',
        title: { zh: '门前台阶', en: 'Front steps' },
        prompt: { zh: '留意台阶如何连接院坪与门廊。', en: 'Notice how the steps connect the forecourt and the porch.' }
      }
    ]
  }
];

module.exports = modelAssets;
