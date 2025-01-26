import { EventEmmiter } from "@/shared/event-emmiter";

export interface CardType {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export interface ColumnType {
  id: string;
  title: string;
  order: number;
}

export type ModalEvents = {
  updateEditingCard: CardType;
  updateEditingColumn: ColumnType;
}

type GlobalEvents = ModalEvents

export const globalEventEmmiter = new EventEmmiter<GlobalEvents>()