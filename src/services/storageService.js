export function createStorageService(namespace) {
  const prefix = `${namespace}:`;

  return {
    get(key, fallback = null) {
      const rawValue = window.localStorage.getItem(`${prefix}${key}`);
      return rawValue ? JSON.parse(rawValue) : fallback;
    },
    set(key, value) {
      window.localStorage.setItem(`${prefix}${key}`, JSON.stringify(value));
    },
    remove(key) {
      window.localStorage.removeItem(`${prefix}${key}`);
    },
    clear() {
      Object.keys(window.localStorage)
        .filter((key) => key.startsWith(prefix))
        .forEach((key) => window.localStorage.removeItem(key));
    },
  };
}
