import { ModalCardFormCreate } from "./ModalCardFormCreate";
import { ModalCardFormUpdate } from "./ModalCardFormUpdate";

interface Column {
  id: string;
  title: string;
  order: number;
}

interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

type Props = {
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => Promise<void>;
  createCard: (
    columnId: string,
    title: string,
    description: string,
  ) => Promise<void>;
  columns: Column[];
  editingCard: Card | null;
};

export const ModalCardForm = ({
  updateCard,
  createCard,
  columns,
  editingCard,
}: Props) => {
  return editingCard ? (
    <ModalCardFormUpdate updateCard={updateCard} columns={columns} />
  ) : (
    <ModalCardFormCreate createCard={createCard} />
  );
};
