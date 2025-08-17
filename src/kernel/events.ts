import { Card, Column } from "./board";
import { User } from "./user";
import { EventEmmiter } from "@/shared/lib/eventEmitter";

type GlobalEvents = {
  openAddCardModal: string;
  openEditCardModal: Card;
  openAddColumnModal: void;
  openEditColumnModal: Column;
  openAddUserModal: void;
  openEditUserModal: User;
};

export const globalEventEmmiter = new EventEmmiter<GlobalEvents>();
