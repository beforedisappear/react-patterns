import { useEffect } from "react";

import { EventEmitter } from "@/interfaces/event-emitter";

export interface Column {
  id: string;
  title: string;
  order: number;
}

export type ColumnModalEvents = {
  editColumn: Column;
  addColumn: undefined;
  closeColumnModal: undefined;
};

export const columnEventEmitter = new EventEmitter<ColumnModalEvents>();

export function useColumnEvent<K extends keyof ColumnModalEvents>(
  event: K,
  callback: (data: ColumnModalEvents[K]) => void,
) {
  useEffect(() => {
    const columnEmitter = columnEventEmitter.on(event, callback);
    return () => {
      columnEmitter();
    };
  }, [event, callback]);
}