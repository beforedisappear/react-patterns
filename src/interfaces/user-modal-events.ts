import { useEffect } from "react";

import { EventEmitter } from "@/interfaces/event-emitter";

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export type UserModalEvents = {
  editUser: User;
  addUser: undefined;
  closeUserModal: undefined;
};

export const userEventEmitter = new EventEmitter<UserModalEvents>();

export function useUserEvent<K extends keyof UserModalEvents>(
  event: K,
  callback: (data: UserModalEvents[K]) => void,
) {
  useEffect(() => {
    const userEmitter = userEventEmitter.on(event, callback);
    return () => {
      userEmitter();
    };
  }, [event, callback]);
}
