import { DialogParams } from "./context.ts";

export type DialogState = {
  name: string;
  description?: string;
  columnId?: string | null;
  id?: string;
  order?: number;
};
export type DialogContextProps = {
  openDialog: (params: DialogParams<DialogState>) => Promise<DialogState>;
  setDialogData: <K extends keyof DialogState>(
    key: K,
    value: DialogState[K],
  ) => void;
};
