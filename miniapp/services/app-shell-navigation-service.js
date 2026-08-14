const tabBarLabels = {
  zh: ['首页', '游古港', '智慧导览', '研学行', '我的'],
  en: ['Home', 'Explore', 'Guide', 'Study', 'Profile']
};

const navigationBarTitles = {
  home: { zh: '青砖黛瓦拾旧苔', en: 'Moss Between the Bricks' },
  explore: { zh: '游古港', en: 'Explore' },
  guide: { zh: '智慧导览', en: 'Smart Guide' },
  route: { zh: '路线详情', en: 'Route Details' },
  study: { zh: '研学行', en: 'Study Walk' },
  profile: { zh: '我的', en: 'My Notes' },
  detail: { zh: '景点详情', en: 'Place Details' }
};

function getTabBarItems(language = 'zh') {
  const labels = tabBarLabels[language] || tabBarLabels.zh;
  return labels.map((text, index) => ({ index, text }));
}

function applyTabBarLanguage(language = 'zh') {
  if (typeof wx === 'undefined' || typeof wx.setTabBarItem !== 'function') {
    return false;
  }

  getTabBarItems(language).forEach((item) => wx.setTabBarItem(item));
  return true;
}

function getNavigationBarTitle(language = 'zh', page = 'home') {
  const titles = navigationBarTitles[page] || navigationBarTitles.home;
  return titles[language] || titles.zh;
}

function applyNavigationLanguage(language = 'zh', page = 'home') {
  const tabBarApplied = applyTabBarLanguage(language);
  const canSetTitle = typeof wx !== 'undefined' && typeof wx.setNavigationBarTitle === 'function';

  if (canSetTitle) {
    wx.setNavigationBarTitle({ title: getNavigationBarTitle(language, page) });
  }

  return tabBarApplied || canSetTitle;
}

module.exports = {
  applyNavigationLanguage,
  applyTabBarLanguage,
  getNavigationBarTitle,
  getTabBarItems
};
