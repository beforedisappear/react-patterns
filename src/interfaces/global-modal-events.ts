import { EventEmitter } from '@/shared/service';

export type GLobalModalEvents = {
  openAddColumnModal: void;
  openEditColumnModal: Column;
  openAddCardModal: { columnId: string };
  openEditCardModal: { card: Card };
};

type GlobalEvents = GLobalModalEvents;

export const globalModalEvents = new EventEmitter<GlobalEvents>();
