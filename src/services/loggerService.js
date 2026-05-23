export function createLoggerService() {
  const entries = [];

  const log = (level, event, payload = {}) => {
    entries.unshift({
      id: crypto.randomUUID(),
      level,
      event,
      payload,
      createdAt: new Date().toISOString(),
    });
  };

  return {
    info(event, payload) {
      log('info', event, payload);
    },
    warn(event, payload) {
      log('warn', event, payload);
    },
    error(event, payload) {
      log('error', event, payload);
    },
    list() {
      return entries.slice(0, 20);
    },
  };
}
