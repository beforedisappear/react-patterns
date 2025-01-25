import { ModalCardHeaderCreate } from "./ModalCardHeaderCreate";
import { ModalCardHeaderUpdate } from "./ModalCardHeaderUpdate";
import { CardType } from "../../shared/types";

type Props = {
  editingCard: CardType | null;
};

export const ModalCardHeader = ({ editingCard }: Props) => {
  return editingCard ? <ModalCardHeaderUpdate /> : <ModalCardHeaderCreate />;
};
