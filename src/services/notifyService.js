export function createNotifyService() {
  const listeners = new Set();
  let timerId = null;

  const emit = (type, message) => {
    const notification = {
      id: crypto.randomUUID(),
      type,
      message,
    };

    listeners.forEach((listener) => listener(notification));
    window.clearTimeout(timerId);
    timerId = window.setTimeout(() => {
      listeners.forEach((listener) => listener(null));
    }, 3500);
  };

  return {
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    success(message) {
      emit('success', message);
    },
    info(message) {
      emit('info', message);
    },
    error(message) {
      emit('error', message);
    },
  };
}
