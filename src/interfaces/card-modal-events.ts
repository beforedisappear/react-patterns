import { useEffect } from "react";

import { EventEmitter } from "@/interfaces/event-emitter";

export interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
  assign: string | null;
}

export type CardModalEvents = {
  editCard: Card;
  addCard: string;
  closeCardModal: undefined;
};

export const cardEventEmmiter = new EventEmitter<CardModalEvents>();

export function useCardEvent<K extends keyof CardModalEvents>(
  event: K,
  callback: (data: CardModalEvents[K]) => void,
) {
  useEffect(() => {
    const cardEmmiter = cardEventEmmiter.on(event, callback);
    return () => {
      cardEmmiter();
    };
  }, [event, callback]);
}
