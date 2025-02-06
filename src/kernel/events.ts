import { EventEmitter } from "@/shared/event-emitter";
import { Column, Card, User } from "./types";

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
