const FAVORITES_KEY = 'huangpu-favorite-ids';
const COMPLETED_TASKS_KEY = 'huangpu-completed-task-ids';

function getIds(key) {
  try {
    const ids = wx.getStorageSync(key);
    return Array.isArray(ids) ? ids : [];
  } catch (error) {
    return [];
  }
}

function saveIds(key, ids) {
  try {
    wx.setStorageSync(key, ids);
    return true;
  } catch (error) {
    return false;
  }
}

function toggleId(key, id) {
  const currentIds = getIds(key);
  const exists = currentIds.includes(id);
  const nextIds = exists
    ? currentIds.filter((currentId) => currentId !== id)
    : [...currentIds, id];

  return {
    saved: saveIds(key, nextIds),
    active: !exists,
    ids: nextIds
  };
}

function getFavoriteIds() {
  return getIds(FAVORITES_KEY);
}

function toggleFavorite(id) {
  return toggleId(FAVORITES_KEY, id);
}

function getCompletedTaskIds() {
  return getIds(COMPLETED_TASKS_KEY);
}

function toggleTaskCompleted(id) {
  return toggleId(COMPLETED_TASKS_KEY, id);
}

function clearDemoState() {
  try {
    wx.removeStorageSync(FAVORITES_KEY);
    wx.removeStorageSync(COMPLETED_TASKS_KEY);
    return true;
  } catch (error) {
    return false;
  }
}

module.exports = {
  clearDemoState,
  getCompletedTaskIds,
  getFavoriteIds,
  toggleFavorite,
  toggleTaskCompleted
};
