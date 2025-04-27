import type { Dispatch, SetStateAction } from "react";

export interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
  assign: string | null;
}

export interface Column {
  id: string;
  title: string;
  order: number;
}

export type CardModalProps = {
  columns: Column[];
  createCard: (
    columnId: string,
    title: string,
    description: string,
  ) => Promise<void>;
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
    assign: string | null,
  ) => Promise<void>;
  activeColumnId: string | null;
  setActiveColumnId: Dispatch<SetStateAction<string | null>>;
};

export type ColumnModalProps = {
  createColumn: (title: string) => Promise<void>;
  updateColumn: (id: string, title: string, order: number) => Promise<void>;
};

export type CreateColumnModalProps = (title: string) => Promise<void>;

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export type UserModalProps = {
  createUser: (newUser: Omit<User, "id">) => Promise<void>;
  updateUser: (user: User) => Promise<void>;
};