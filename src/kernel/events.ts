import { EventEmmiter } from "@/shared/event-emmiter";
import { CardType, ColumnType } from "./types";

export type ModalEvents = {
  updateEditingCard: CardType;
  updateEditingColumn: ColumnType;
}

type GlobalEvents = ModalEvents

export const globalEventEmmiter = new EventEmmiter<GlobalEvents>()