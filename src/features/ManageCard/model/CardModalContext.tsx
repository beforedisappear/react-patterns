import { createContext } from "react";
import { useCardModal } from "./useCardModal";

type CardModalContextType = ReturnType<typeof useCardModal>;

/**
 * @deprecated use globalEventEmmiter instead
 */
export const CardModalContext = createContext<CardModalContextType | null>(
  null,
);
