const contentService = require('./content-service');
const landmarkGuideService = require('./landmark-guide-service');
const modelAssetService = require('./model-asset-service');

function getLandmarkGuidePage(id, language = 'zh') {
  const safeLanguage = language === 'en' ? 'en' : 'zh';
  const heritage = contentService.getHeritageById(id, safeLanguage);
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
    labels: contentService.getLandmarkGuideLabels(safeLanguage),
    navigation: contentService.getLandmarkNavigationView({
      phase: landmarkGuide && landmarkGuide.navigationReady ? 'idle' : 'blocked'
    }, safeLanguage)
  };
}

module.exports = {
  getLandmarkGuidePage,
  getLandmarkNavigationView: contentService.getLandmarkNavigationView
};
