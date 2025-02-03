import { EventEmitter } from "@/shared/event-emitter";

export type Card = {
  id: string;
  title: string;
  description: string;
  columnId: string | null;
  order: number;
};

export type Column = {
  id: string;
  title: string;
  order: number;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

export type ModalEvents = {
  openAddCardModal: Column["id"];
  openEditCardModal: Card;
  openAddColumnModal: void;
  openEditColumnModal: Column;
  openAddUserModal: void;
  openEditUserModal: User;
};

type GlobalEvents = ModalEvents;

export const globalEventEmitter = new EventEmitter<GlobalEvents>();
