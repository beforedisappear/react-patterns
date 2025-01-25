import { ReactNode } from "react";
import { useDialog } from "../model/context.ts";
import { TextField } from "../../../ui/text-field.tsx";

type Props = {
  childContent?: ReactNode;
};

export const Dialog = ({ childContent }: Props) => {
  const { params, isOpen, submit, cancel, setDialogData, data } = useDialog<{
    name: string;
  }>();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          {params?.mode && (
            <h2 className="text-xl font-semibold">
              {params.mode === "Update"
                ? `${params.mode} ${params.itemLabel}`
                : `Create ${params.itemLabel}`}
            </h2>
          )}
          <button
            onClick={cancel}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Title
            </label>
            <TextField
              value={data.name || ""}
              onChange={(title) => setDialogData("name", title)}
            />
          </div>

          {childContent}

          <div className="flex justify-end gap-2">
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={cancel}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
              >
                {params?.mode === "Update" ? params.mode : "Create"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
