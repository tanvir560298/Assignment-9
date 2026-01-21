const KEY = "installedGames";

export const getInstalledApps = () => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const isAppInstalled = (id) => {
  const list = getInstalledApps();
  return list.some((g) => String(g.id) === String(id)); // ✅ safe
};

export const addInstalledApp = (game) => {
  const list = getInstalledApps();
  const exists = list.some((g) => String(g.id) === String(game.id));
  if (exists) return list;

  const updated = [game, ...list];
  localStorage.setItem(KEY, JSON.stringify(updated));
  return updated;
};

export const removeInstalledApp = (id) => {
  const list = getInstalledApps();
  const updated = list.filter((g) => String(g.id) !== String(id));
  localStorage.setItem(KEY, JSON.stringify(updated));
  return updated;
};
