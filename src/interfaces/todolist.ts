import { EventEmmiter } from "@/event-emiter";

export interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export interface Column {
  id: string;
  title: string;
  order: number;
}

export type ColumnsModalEvents = {
  clickAddColumn: Column[];
  clickEditColumn: Column;
  clickAddCard: string;
  clickEditCard: Card;
};

type GlobalEvents = ColumnsModalEvents;

export const globalEventEmmiter = new EventEmmiter<GlobalEvents>();