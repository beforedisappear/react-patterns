import { createStrictContext, useStrictContext } from "../../shared/react";
import { useColumnModal, useCardModal } from "../hooks";

type ModalCardContext = ReturnType<typeof useCardModal>;

export const modalCardContext = createStrictContext<ModalCardContext>();

export const useCardModalContext = () => useStrictContext(modalCardContext);

type ModalColumnContext = ReturnType<typeof useColumnModal>;

export const modalColumnContext = createStrictContext<ModalColumnContext>();

export const useColumnModalContext = () => useStrictContext(modalColumnContext);
