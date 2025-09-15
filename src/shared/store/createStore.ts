export const createStore = <T>(initialState: T) => {
  const store = {
    value: initialState,
    getSnapshot: () => store.value,
    setValue: (value: T | ((prevValue: T) => T)) => {
      const newValue =
        typeof value === "function"
          ? (value as (prevValue: T) => T)(store.value)
          : value;
      store.value = newValue;
      store.listeners.forEach((listener) => listener());
    },
    subscribe: (callback: () => void) => {
      store.listeners.push(callback);
      return () => {
        store.listeners = store.listeners.filter(
          (listener) => listener !== callback,
        );
      };
    },
    listeners: [] as (() => void)[],
  };

  return store;
};
