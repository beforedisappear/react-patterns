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

export type ModalEvents = {
  createCardModal: string;
  editCardModal: Card;
  createColumnModal: void;
  editColumnModal: Column;
};
