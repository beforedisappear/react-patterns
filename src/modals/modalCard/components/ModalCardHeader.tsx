import { ModalCardHeaderCreate } from "./ModalCardHeaderCreate";
import { ModalCardHeaderUpdate } from "./ModalCardHeaderUpdate";

interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

type Props = {
  editingCard: Card | null;
};

export const ModalCardHeader = ({ editingCard }: Props) => {
  return editingCard ? <ModalCardHeaderUpdate /> : <ModalCardHeaderCreate />;
};
