import { FormEvent } from "react";

export const handleSubmit =
  <D>({
    data,
    submit,
    onSuccess,
    reset,
  }: {
    data: D;
    submit: (data: D) => void;
    onSuccess?: () => void;
    reset?: () => void;
  }) =>
  (e: FormEvent) => {
    e.preventDefault();
    submit(data);
    onSuccess?.();
    reset?.();
  };
