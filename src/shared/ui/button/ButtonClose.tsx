type Props = {
  text: string;
  handleClick?: () => void;
};

export const ButtonClose = ({ text, handleClick }: Props) => (
  <button
    onClick={handleClick}
    className="text-gray-500 hover:text-gray-700"
  >
    {text}
  </button>
)
