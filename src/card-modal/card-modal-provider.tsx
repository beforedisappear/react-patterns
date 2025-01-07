import { CardModalContext } from "./components/card-modal-context";
import { useCardModal } from "./hooks/use-card-modal";

export const CardModalProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const cardModal = useCardModal();
  return (
    <CardModalContext.Provider value={cardModal}>
      {children}
    </CardModalContext.Provider>
  );
};
