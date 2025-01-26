import { useEffect } from "react";
import { ModalEvents } from "./modal-events";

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
}



type GlobalEvents = ModalEvents

export const globalEventEmmiter = new EventEmmiter<GlobalEvents>()

export function useEvent<K extends keyof GlobalEvents> (
  event: K,
  callback: (data: GlobalEvents[K]) => void
) {
  useEffect(()=>{
    globalEventEmmiter.on(event, callback);
    return globalEventEmmiter.off(event, callback)
  },[event, callback])
}