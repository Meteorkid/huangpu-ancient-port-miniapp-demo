const routes = [
  {
    id: 'trade-route',
    title: {
      zh: '一口通商 · 海丝古港线',
      en: 'Canton Trade · Ancient Port Trail'
    },
    summary: {
      zh: '约 90 分钟，用四站读懂港口如何连接世界与村落。',
      en: 'About 90 minutes. Four stops to read how a port connected the world and a village.'
    },
    duration: {
      zh: '建议步行 90 分钟',
      en: 'Suggested 90-minute walk'
    },
    steps: [
      {
        heritageId: 'ancient-wharf',
        title: {
          zh: '停泊与装卸',
          en: 'Anchorage and Loading'
        },
        description: {
          zh: '从水岸理解商船为何在黄埔停泊。',
          en: 'Start at the waterfront and ask why ships anchored here.'
        }
      },
      {
        heritageId: 'huangpu-street',
        title: {
          zh: '街市与行商',
          en: 'Street and Merchants'
        },
        description: {
          zh: '沿直街寻找贸易进入村落的线索。',
          en: 'Follow the street to find trade traces in village life.'
        }
      },
      {
        heritageId: 'yuehai-customs',
        title: {
          zh: '海关查验',
          en: 'Customs Inspection'
        },
        description: {
          zh: '通过展陈认识通关制度与货物流动。',
          en: 'Use the exhibition to learn customs procedures and goods flows.'
        }
      },
      {
        heritageId: 'feng-ancestral-hall',
        title: {
          zh: '村落记忆',
          en: 'Village Memory'
        },
        description: {
          zh: '回望建筑、宗族与日常生活的联系。',
          en: 'Reflect on links among architecture, clan life, and everyday life.'
        }
      }
    ]
  }
];

module.exports = routes;
