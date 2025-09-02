import { ModalType } from "../consts.ts";

export interface ICard {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
  selectedUserId: string | null;
}

export interface IColumn {
  id: string;
  title: string;
  order: number;
}

export type ModalTypes = typeof ModalType[keyof typeof ModalType];