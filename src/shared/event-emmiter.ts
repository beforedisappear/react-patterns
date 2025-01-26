import { useEffect } from "react";

type Event = (arg: unknown) => void;

export class EventEmmiter<T extends Record<string, unknown>> {
  events = new Map<keyof T, Set<Event>>();

  on<K extends keyof T>(event: K, callback: (data: T[K]) => void) {
    if (!this.events.has(event)) {
      this.events.set(event, new Set());
    }
    this.events.get(event)!.add(callback as Event);
  }

  off<K extends keyof T>(event: K, callback: (data: T[K]) => void) {
    if (this.events.has(event)) {
      this.events.get(event)!.delete(callback as Event);
    }
  }

  emit<K extends keyof T>(event: K, data: T[K]) {
    if (this.events.has(event)) {
      this.events.get(event)!.forEach((callback) => callback(data));
    }
  }

  useEvent = <K extends keyof T> (
    event: K,
    callback: (data: T[K]) => void
  ) => {
    useEffect(()=>{
      this.on(event, callback);
      return this.off(event, callback)
    },[event, callback])
  }
}


