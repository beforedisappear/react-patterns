import { createContext } from "react";
import { StoreApi } from "zustand";
import { ModalStore } from "../store/ModalStore";

export const ActionModalContext = createContext<StoreApi<ModalStore> | null>(
  null,
);
