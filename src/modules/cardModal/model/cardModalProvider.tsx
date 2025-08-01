import { CardModalContext } from "./cardModalContext";
import { useCardModal } from "../hooks/useCardModal";

export const CardModalProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const value = useCardModal();

  return (
    <CardModalContext.Provider value={value}>
      {children}
    </CardModalContext.Provider>
  );
};
