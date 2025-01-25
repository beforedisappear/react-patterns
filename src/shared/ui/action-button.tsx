type Props = {
  title: string;
  onClick: () => void;
  className?: string;
};
export const ActionButton = ({ title, onClick, className }: Props) => {
  const styles =
    "w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2";
  return (
    <button onClick={onClick} className={className ?? styles}>
      {title}
    </button>
  );
};
