interface Props {
  onClickDelete: VoidFunction;
  onClickEdit: VoidFunction;
}

export const Actions = ({ onClickDelete, onClickEdit }: Props) => {
  return (
    <>
      <button
        onClick={onClickEdit}
        className="text-gray-600 hover:text-gray-800 text-sm"
      >
        Edit
      </button>
      <button
        onClick={onClickDelete}
        className="text-red-600 hover:text-red-800 text-sm"
      >
        Delete
      </button>
    </>
  );
};
