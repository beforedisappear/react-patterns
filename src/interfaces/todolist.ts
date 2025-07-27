import { EventEmmiter } from "@/interfaces/event-emiter";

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
  addColumn: Column[];
  editColumn: Column;
  addCard: string;
  editCard: Card;
};

type GlobalEvents = ColumnsModalEvents;

export const globalEventEmmiter = new EventEmmiter<GlobalEvents>();