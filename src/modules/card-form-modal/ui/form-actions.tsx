import { FC } from "react";
import { cn } from "../../../shared/lib/css.ts";

type FormActionsProps = {
  className?: string;
  onCancel: () => void;
  submitLabel: string;
};

export const FormActions: FC<FormActionsProps> = ({
  className,
  submitLabel,
  onCancel,
}) => (
  <div className={cn("flex justify-end gap-2", className)}>
    <button
      type="button"
      onClick={onCancel}
      className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
    >
      Cancel
    </button>
    <button
      type="submit"
      className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
    >
      {submitLabel}
    </button>
  </div>
);
