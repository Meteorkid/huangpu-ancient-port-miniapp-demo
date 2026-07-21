function normalizeGuideQuestion(value) {
  if (typeof value !== 'string') {
    return '';
  }
  const normalized = typeof value.normalize === 'function' ? value.normalize('NFKC') : value;
  return normalized
    .toLocaleLowerCase()
    .replace(/[\s?？!！。.,，'"“”‘’：:；;()（）\-—_]+/g, '');
}

module.exports = {
  normalizeGuideQuestion
};
