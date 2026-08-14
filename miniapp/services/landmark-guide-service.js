const landmarkGuides = require('../data/landmark-guides');
const fieldValidationReports = require('../data/field-validation-reports');
const fieldValidationService = require('./field-validation-service');
const { getLocalized } = require('../utils/i18n');

const ID_PATTERN = /^[a-z0-9-]{1,80}$/;

function isNavigationReady(guide, reports = fieldValidationReports) {
  const validationReportId = guide && guide.release ? guide.release.validationReportId : '';
  const report = Array.isArray(reports)
    ? reports.find((item) => item && item.id === validationReportId)
    : null;
  return Boolean(
    guide
    && guide.status === 'published'
    && guide.destination.coordinateSystem === 'gcj02'
    && guide.destination.verificationStatus === 'field-verified'
    && guide.release.fieldValidationStatus === 'passed'
    && report
    && fieldValidationService.validateFieldReport(report, guide).valid
  );
}

function getGuideForPlace(placeId, language = 'zh') {
  if (typeof placeId !== 'string' || !ID_PATTERN.test(placeId)) {
    return null;
  }
  const guide = landmarkGuides.find((item) => item.placeId === placeId);
  if (!guide) {
    return null;
  }

  const safeLanguage = language === 'en' ? 'en' : 'zh';
  const navigationReady = isNavigationReady(guide);
  return {
    id: guide.id,
    version: guide.version,
    status: guide.status,
    placeId: guide.placeId,
    navigationReady,
    destination: {
      ...guide.destination,
      navigationReady
    },
    landmarkHint: getLocalized(guide.landmarkHint, safeLanguage),
    arrivalHint: getLocalized(guide.arrivalHint, safeLanguage)
  };
}

function hasGuideForPlace(placeId) {
  const guide = getGuideForPlace(placeId);
  return Boolean(guide && guide.navigationReady);
}

module.exports = {
  getGuideForPlace,
  hasGuideForPlace,
  isNavigationReady
};
