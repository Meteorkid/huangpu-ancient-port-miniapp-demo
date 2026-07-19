const routes = [
  {
    id: 'port-introduction-route',
    title: {
      zh: '古港初见 · 水岸精华线',
      en: 'First Look · Waterfront Highlights'
    },
    summary: {
      zh: '用半小时从水岸走到粤海第一关，快速理解停泊、装卸与查验。',
      en: 'A half-hour walk from the waterfront to Yuehai First Customs, introducing anchorage, loading, and inspection.'
    },
    audienceModes: ['visitor', 'international'],
    themeId: 'port-history',
    theme: {
      zh: '港口历史',
      en: 'Port history'
    },
    durationMinutes: 30,
    duration: {
      zh: '建议步行 30 分钟',
      en: 'Suggested 30-minute walk'
    },
    distanceMeters: 600,
    steps: [
      {
        id: 'port-introduction-waterfront',
        sequence: 1,
        heritageId: 'ancient-port',
        title: {
          zh: '从水岸认识古港',
          en: 'Meet the port at the waterfront'
        },
        description: {
          zh: '先观察珠江水道与村落的位置关系，建立古港的整体方向。',
          en: 'Observe how the Pearl River waterway relates to the village and establish the port’s overall orientation.'
        },
        landmark: {
          zh: '面向开阔水面，在古港水岸导览区域停留。',
          en: 'Face the open water and stop within the waterfront interpretation area.'
        },
        arrivalHint: {
          zh: '看到水岸和古港介绍后，可手动确认到达。',
          en: 'Confirm arrival after you can see the waterfront and the port introduction.'
        }
      },
      {
        id: 'port-introduction-wharf',
        sequence: 2,
        heritageId: 'ancient-wharf',
        title: {
          zh: '寻找停泊与装卸线索',
          en: 'Find clues to anchorage and loading'
        },
        description: {
          zh: '沿水岸步行，观察码头、水道和船只可能形成的空间关系。',
          en: 'Walk along the waterfront and examine how the wharf, waterway, and vessels may have worked together.'
        },
        landmark: {
          zh: '保持水面在视线一侧，前往古港码头遗址区域。',
          en: 'Keep the water on one side as you continue to the ancient wharf area.'
        },
        arrivalHint: {
          zh: '到达码头遗址说明区域后，可手动确认到达。',
          en: 'Confirm arrival when you reach the wharf interpretation area.'
        }
      },
      {
        id: 'port-introduction-customs',
        sequence: 3,
        heritageId: 'yuehai-customs',
        title: {
          zh: '理解海关查验',
          en: 'Understand customs inspection'
        },
        description: {
          zh: '从展陈认识船货进入广州口岸体系时经历的查验与记录。',
          en: 'Use the displays to learn how vessels and cargo were inspected and recorded in Guangzhou’s port system.'
        },
        landmark: {
          zh: '从水岸转向村内，寻找粤海第一关纪念馆标识。',
          en: 'Turn inland from the waterfront and look for signs to Yuehai First Customs Memorial Hall.'
        },
        arrivalHint: {
          zh: '看到纪念馆入口或现场标识后，可手动确认到达。',
          en: 'Confirm arrival when the memorial hall entrance or its on-site sign is visible.'
        }
      }
    ]
  },
  {
    id: 'port-village-route',
    title: {
      zh: '港村相连 · 观察研学线',
      en: 'Port and Village · Study Walk'
    },
    summary: {
      zh: '用一小时连接码头、海关、直街与行商遗存，观察贸易如何进入村落日常。',
      en: 'A one-hour walk linking the wharf, customs, main street, and merchant heritage to trace trade in village life.'
    },
    audienceModes: ['study', 'visitor'],
    themeId: 'field-study',
    theme: {
      zh: '田野观察',
      en: 'Field study'
    },
    durationMinutes: 60,
    duration: {
      zh: '建议步行 60 分钟',
      en: 'Suggested 60-minute walk'
    },
    distanceMeters: 1200,
    steps: [
      {
        id: 'port-village-wharf',
        sequence: 1,
        heritageId: 'ancient-wharf',
        title: {
          zh: '记录水岸证据',
          en: 'Record waterfront evidence'
        },
        description: {
          zh: '观察水道、码头与停泊空间，记录一项能够说明港口功能的现场证据。',
          en: 'Observe the waterway, wharf, and anchorage space, then record one field clue that explains the port’s function.'
        },
        landmark: {
          zh: '在古港码头遗址的水岸说明区域开始。',
          en: 'Begin in the waterfront interpretation area at the ancient wharf site.'
        },
        arrivalHint: {
          zh: '找到一项水岸空间证据后，可手动确认到达。',
          en: 'Confirm arrival after finding one piece of waterfront spatial evidence.'
        }
      },
      {
        id: 'port-village-customs',
        sequence: 2,
        heritageId: 'yuehai-customs',
        title: {
          zh: '追问谁在查验',
          en: 'Ask who inspected the cargo'
        },
        description: {
          zh: '围绕“谁查验、查验什么、如何记录”阅读展陈。',
          en: 'Read the displays through three questions: who inspected, what was inspected, and how was it recorded?'
        },
        landmark: {
          zh: '从水岸转入村内，寻找粤海第一关纪念馆入口。',
          en: 'Turn inland and look for the entrance to Yuehai First Customs Memorial Hall.'
        },
        arrivalHint: {
          zh: '到达纪念馆入口或开放展陈区域后，可手动确认到达。',
          en: 'Confirm arrival at the entrance or the open exhibition area.'
        }
      },
      {
        id: 'port-village-main-street',
        sequence: 3,
        heritageId: 'huangpu-street',
        title: {
          zh: '沿直街读村落',
          en: 'Read the village along the main street'
        },
        description: {
          zh: '观察店铺界面、巷道尺度与水岸方向，寻找贸易进入生活的线索。',
          en: 'Observe shop fronts, lane scale, and the waterfront direction to find clues to trade entering daily life.'
        },
        landmark: {
          zh: '沿村内主要街巷步行，留意传统建筑立面。',
          en: 'Follow the main village street and watch for traditional building façades.'
        },
        arrivalHint: {
          zh: '进入黄埔直街并找到一处传统建筑细节后，可手动确认到达。',
          en: 'Confirm arrival after entering Huangpu Main Street and identifying one traditional architectural detail.'
        }
      },
      {
        id: 'port-village-merchant',
        sequence: 4,
        heritageId: 'merchant-residence',
        title: {
          zh: '连接贸易与居住',
          en: 'Connect trade with domestic life'
        },
        description: {
          zh: '从行商关联建筑思考港口网络如何影响家庭、宗族与侨乡联系。',
          en: 'Use merchant-related buildings to consider how port networks shaped family, clan, and overseas ties.'
        },
        landmark: {
          zh: '继续进入历史建筑片区，以现场开放范围和公示为准。',
          en: 'Continue into the historic building area and follow current access signs.'
        },
        arrivalHint: {
          zh: '到达现场允许参观的行商遗存说明区域后，可手动确认到达。',
          en: 'Confirm arrival at an accessible merchant-heritage interpretation point.'
        }
      }
    ]
  },
  {
    id: 'trade-route',
    title: {
      zh: '一口通商 · 海丝古港线',
      en: 'Canton Trade · Ancient Port Trail'
    },
    summary: {
      zh: '用九十分钟从水岸走进村落，以五站理解港口如何连接世界贸易与地方生活。',
      en: 'A 90-minute, five-stop trail from the waterfront into the village, connecting global trade with local life.'
    },
    audienceModes: ['international', 'study', 'visitor'],
    themeId: 'global-trade',
    theme: {
      zh: '全球贸易与村落记忆',
      en: 'Global trade and village memory'
    },
    durationMinutes: 90,
    duration: {
      zh: '建议步行 90 分钟',
      en: 'Suggested 90-minute walk'
    },
    distanceMeters: 1800,
    steps: [
      {
        id: 'trade-route-wharf',
        sequence: 1,
        heritageId: 'ancient-wharf',
        title: {
          zh: '停泊与装卸',
          en: 'Anchorage and loading'
        },
        description: {
          zh: '从水岸理解商船为何在黄埔停泊，并观察码头与水道的关系。',
          en: 'Start at the waterfront, ask why ships anchored at Huangpu, and observe the relationship between wharf and waterway.'
        },
        landmark: {
          zh: '在古港码头遗址水岸区域开始路线。',
          en: 'Begin in the waterfront area of the ancient wharf site.'
        },
        arrivalHint: {
          zh: '看到码头遗址说明和开阔水面后，可手动确认到达。',
          en: 'Confirm arrival when the wharf interpretation and open water are visible.'
        }
      },
      {
        id: 'trade-route-customs',
        sequence: 2,
        heritageId: 'yuehai-customs',
        title: {
          zh: '海关查验',
          en: 'Customs inspection'
        },
        description: {
          zh: '通过展陈认识通关制度、货物流动及广州口岸的世界联系。',
          en: 'Use the displays to learn about customs procedures, cargo flows, and Guangzhou’s global connections.'
        },
        landmark: {
          zh: '离开水岸转入村内，寻找粤海第一关纪念馆标识。',
          en: 'Leave the waterfront, turn inland, and look for signs to Yuehai First Customs Memorial Hall.'
        },
        arrivalHint: {
          zh: '看到纪念馆入口或现场标识后，可手动确认到达。',
          en: 'Confirm arrival when the entrance or on-site sign is visible.'
        }
      },
      {
        id: 'trade-route-main-street',
        sequence: 3,
        heritageId: 'huangpu-street',
        title: {
          zh: '街市与行商',
          en: 'Street and merchants'
        },
        description: {
          zh: '沿直街寻找贸易进入村落日常的建筑与空间线索。',
          en: 'Follow the main street to find architectural and spatial traces of trade in village life.'
        },
        landmark: {
          zh: '沿黄埔直街步行，观察店铺界面和传统屋顶。',
          en: 'Walk along Huangpu Main Street and observe shop fronts and traditional rooflines.'
        },
        arrivalHint: {
          zh: '进入黄埔直街核心街巷后，可手动确认到达。',
          en: 'Confirm arrival after entering the central section of Huangpu Main Street.'
        }
      },
      {
        id: 'trade-route-merchant',
        sequence: 4,
        heritageId: 'merchant-residence',
        title: {
          zh: '财富与侨乡网络',
          en: 'Trade wealth and overseas networks'
        },
        description: {
          zh: '从行商关联建筑理解贸易制度如何进入私人生活与侨乡关系。',
          en: 'Read merchant-related buildings to see how trade institutions reached private life and overseas networks.'
        },
        landmark: {
          zh: '进入历史建筑片区，按现场公示选择可参观位置。',
          en: 'Enter the historic building area and follow current signs to accessible locations.'
        },
        arrivalHint: {
          zh: '找到一处现场允许参观的行商遗存说明点后，可手动确认到达。',
          en: 'Confirm arrival after finding an accessible merchant-heritage interpretation point.'
        }
      },
      {
        id: 'trade-route-ancestral-hall',
        sequence: 5,
        heritageId: 'feng-ancestral-hall',
        title: {
          zh: '村落与宗族记忆',
          en: 'Village and clan memory'
        },
        description: {
          zh: '观察祠堂的屋顶、构件与礼仪空间，回望港口经济与村落社会的联系。',
          en: 'Observe the hall’s roof, structural details, and ritual space, then reflect on links between the port economy and village society.'
        },
        landmark: {
          zh: '继续前往乐善里附近，寻找文堦冯公祠现场标识。',
          en: 'Continue towards Leshanli and look for the on-site sign for Wenjia Feng Ancestral Hall.'
        },
        arrivalHint: {
          zh: '看到祠堂入口或现场标识后，可手动确认到达并完成路线。',
          en: 'Confirm arrival when the hall entrance or its sign is visible, completing the route.'
        }
      }
    ]
  }
];

module.exports = routes;
