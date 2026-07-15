function getLocalized(value, language) {
  if (typeof value === 'string') {
    return value;
  }

  if (!value) {
    return '';
  }

  return value[language] || value.zh || value.en || '';
}

module.exports = {
  getLocalized
};
