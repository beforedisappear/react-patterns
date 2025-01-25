import { DialogContext, DialogData, DialogParams } from "./context.ts";
import { ReactNode, useState } from "react";

export const DialogProvider = <T extends object>({
  children,
}: {
  children: ReactNode;
}) => {
  const [params, setParams] = useState<DialogParams<T> | undefined>(undefined);
  const [onSubmit, setOnSubmit] = useState<
    ((data: DialogData<T>) => void) | undefined
  >(undefined);
  const [onCancel, setOnCancel] = useState<(() => void) | undefined>(undefined);
  const [data, setData] = useState<DialogData<T>>({} as T);

  const setDialogData = <K extends keyof T>(key: K, value: T[K]) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const openDialog = (
    params: DialogParams<T>,
    throwOnCancel = true,
  ): Promise<DialogData<T>> => {
    return new Promise((resolve, reject) => {
      setData(params.initialData || ({} as T)); // Initialize with provided initial data
      setParams(params);
      setOnSubmit(() => resolve);
      setOnCancel(() => (throwOnCancel ? reject : () => {}));
    });
  };

  const submit = () => {
    onSubmit?.(data!);
    close();
  };

  const cancel = () => {
    close();
    onCancel?.();
  };

  const close = () => {
    setParams(undefined);
    setOnSubmit(undefined);
    setOnCancel(undefined);
    setData({} as T);
  };

  const isOpen = !!params;

  return (
    <DialogContext.Provider
      value={{
        params,
        isOpen,
        openDialog,
        submit,
        cancel,
        setDialogData,
        data,
      }}
    >
      {children}
    </DialogContext.Provider>
  );
};
