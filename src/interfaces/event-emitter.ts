type EventKey<T> = string & keyof T;
type EventReceiver<T> = (params: T) => void | Promise<void>;

interface Emitter<T> {
  on<K extends EventKey<T>>(eventName: K, fn: EventReceiver<T[K]>): () => void;
  off<K extends EventKey<T>>(eventName: K, fn: EventReceiver<T[K]>): void;
  emit<K extends EventKey<T>>(eventName: K, params: T[K]): void;
  emitAsync<K extends EventKey<T>>(eventName: K, params: T[K]): Promise<void>;
  once<K extends EventKey<T>>(
    eventName: K,
    fn: EventReceiver<T[K]>,
  ): () => void;
  removeAllListeners<K extends EventKey<T>>(eventName?: K): void;
}

class EventEmitter<T> implements Emitter<T> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private listeners = new Map<keyof T, Set<EventReceiver<any>>>();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private onceListeners = new WeakMap<EventReceiver<any>, EventReceiver<any>>();

  on<K extends EventKey<T>>(eventName: K, fn: EventReceiver<T[K]>): () => void {
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, new Set());
    }
    this.listeners.get(eventName)!.add(fn);

    // Возвращаем функцию для отписки
    return () => this.off(eventName, fn);
  }

  off<K extends EventKey<T>>(eventName: K, fn: EventReceiver<T[K]>): void {
    const listeners = this.listeners.get(eventName);
    if (listeners) {
      // Удаляем оригинальную функцию
      listeners.delete(fn);

      // Ищем и удаляем wrapped функцию для once
      const wrappedFn = this.onceListeners.get(fn);
      if (wrappedFn) {
        listeners.delete(wrappedFn);
        this.onceListeners.delete(fn);
      }

      // Удаляем пустые Set'ы для экономии памяти
      if (listeners.size === 0) {
        this.listeners.delete(eventName);
      }
    }
  }

  emit<K extends EventKey<T>>(eventName: K, params: T[K]): void {
    const listeners = this.listeners.get(eventName);
    if (!listeners) return;

    // Изолируем ошибки в отдельных listeners
    listeners.forEach((fn) => {
      try {
        fn(params);
      } catch (error) {
        console.error(
          `EventEmitter: Error in listener for ${String(eventName)}:`,
          error,
        );
      }
    });
  }

  async emitAsync<K extends EventKey<T>>(
    eventName: K,
    params: T[K],
  ): Promise<void> {
    const listeners = this.listeners.get(eventName);
    if (!listeners) return;

    await Promise.all(
      Array.from(listeners).map(async (fn) => {
        try {
          await fn(params);
        } catch (error) {
          console.error(
            `EventEmitter async error for ${String(eventName)}:`,
            error,
          );
        }
      }),
    );
  }

  once<K extends EventKey<T>>(
    eventName: K,
    fn: EventReceiver<T[K]>,
  ): () => void {
    const wrappedFn = (params: T[K]) => {
      this.off(eventName, fn);
      fn(params);
    };

    // Сохраняем связь для правильного удаления
    this.onceListeners.set(fn, wrappedFn);

    return this.on(eventName, wrappedFn);
  }

  removeAllListeners<K extends EventKey<T>>(eventName?: K): void {
    if (eventName) {
      this.listeners.delete(eventName);
    } else {
      this.listeners.clear();
    }
  }

  listenerCount<K extends EventKey<T>>(eventName: K): number {
    return this.listeners.get(eventName)?.size || 0;
  }

  getListeners<K extends EventKey<T>>(eventName: K): EventReceiver<T[K]>[] {
    const listeners = this.listeners.get(eventName);
    return listeners ? Array.from(listeners) : [];
  }

  getEventNames(): (keyof T)[] {
    return Array.from(this.listeners.keys());
  }
}

export { EventEmitter, type Emitter };