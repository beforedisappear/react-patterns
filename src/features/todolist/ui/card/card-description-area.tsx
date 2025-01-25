import { DescriptionArea } from "../../../../shared/ui/description-area.tsx";

type Props = {
  description: string | undefined;
  onChange: (value: string) => void;
};
export const CardDescriptionArea = ({ description, onChange }: Props) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">
        Description
      </label>
      <DescriptionArea description={description ?? ""} onChange={onChange} />
    </div>
  );
};
