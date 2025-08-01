import { createContext } from "react";
import { useCardModal } from "../hooks/useCardModal";

type CardModalContextType = ReturnType<typeof useCardModal>;

export const CardModalContext = createContext<CardModalContextType | null>(
  null,
);
