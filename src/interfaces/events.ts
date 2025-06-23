import { EventEmmiter } from "@/shared/lib/event-emmiter";

type Card = {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
};

type Column = {
  id: string;
  title: string;
  order: number;
};

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

export type ModalEvents = {
  createCardModal: string;
  editCardModal: Card;
  createColumnModal: void;
  editColumnModal: Column;
  createUserModal: void;
  editUserModal: User;
};

type GlobalEvents = ModalEvents;

export const globalEventEmmiter = new EventEmmiter<GlobalEvents>();
