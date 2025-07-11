import { createStrictContext, useStrictContext } from "@/shared";

import { useColumnModal } from "../hooks/use-column-modal";
import { useCardModal } from "../hooks/use-card-modal";
import { useUserModal } from "../hooks/use-user-modal";

type ModalCardContext = ReturnType<typeof useCardModal>;

export const modalCardContext = createStrictContext<ModalCardContext>();

export const useCardModalContext = () => useStrictContext(modalCardContext);

type ModalColumnContext = ReturnType<typeof useColumnModal>;

export const modalColumnContext = createStrictContext<ModalColumnContext>();

export const useColumnModalContext = () => useStrictContext(modalColumnContext);

type ModalUserContext = ReturnType<typeof useUserModal>;

export const modalUserContext = createStrictContext<ModalUserContext>();

export const useUserModalContext = () => useStrictContext(modalUserContext);
