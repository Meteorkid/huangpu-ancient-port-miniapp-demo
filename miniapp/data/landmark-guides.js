const landmarkGuides = [
  {
    id: 'yuehai-customs-landmark-guide',
    version: 1,
    status: 'preparing',
    placeId: 'yuehai-customs',
    destination: {
      coordinateSystem: 'gcj02',
      latitude: 23.0924,
      longitude: 113.3952,
      verificationStatus: 'sample-unverified'
    },
    release: {
      fieldValidationStatus: 'pending',
      validationReportId: ''
    },
    landmarkHint: {
      zh: '从水岸转向村内，寻找写有“粤海第一关”的正门匾额与成对石狮。',
      en: 'Turn inland from the waterfront and look for the main plaque reading “Yuehai First Customs” and the paired stone lions.'
    },
    arrivalHint: {
      zh: '看到纪念馆正门、匾额或现场标识后，再手动确认到达。',
      en: 'Confirm arrival manually only after seeing the memorial hall entrance, plaque, or on-site sign.'
    }
  }
];

module.exports = landmarkGuides;
