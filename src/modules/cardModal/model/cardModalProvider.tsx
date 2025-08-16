import { useCardModal } from "../hooks/useCardModal";
import { CardModalContext } from "./CardModalContext";

/**
 * @deprecated use globalEventEmmiter instead
 */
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
