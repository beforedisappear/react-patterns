type Props = {
  text: string;
  handleClick?: () => void;
};

export const ButtonCancel = ({ text, handleClick }: Props) => (
  <button
    type="button"
    onClick={handleClick}
    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
  >
    {text}
  </button>
)
