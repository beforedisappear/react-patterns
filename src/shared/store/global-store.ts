export const createGlobalStore = <T>(value: T) => {
  const store = {
    value: value as T,
    listeners: [] as (() => void)[],

    getSnapshot: () => store.value,

    subscribe: (callback: () => void): (() => void) => {
      store.listeners.push(callback);
      return () => {
        store.listeners = store.listeners.filter(
          (listener) => listener !== callback,
        );
      };
    },

    set: (value: T) => {
      store.value = value as T;
      store.listeners.forEach((listener) => listener());
    },
  };

  return store;
};
