import { useState } from "react";
import { CardId, ColumnId } from "../../../../../services/board/domain";

export const useCardModal = () => {
  const [isCreate, setIsCreate] = useState(false);
  const [cardIdInfo, setCardIdInfo] = useState<{
    id: CardId;
    columnId: ColumnId;
  } | null>(null);

  const onAddCard = (cardId: CardId, columnId: ColumnId) => {
    setCardIdInfo({ id: cardId, columnId });
    setIsCreate(true);
  };

  const onEditCard = (cardId: CardId, columnId: ColumnId) => {
    setCardIdInfo({ id: cardId, columnId });
  };

  const onClose = () => {
    setCardIdInfo(null);
    setIsCreate(false);
  };

  const isOpen = isCreate || !!cardIdInfo;

  return {
    isOpen,
    onClose,
    onAddCard,
    onEditCard,
    cardIdInfo,
  };
};
