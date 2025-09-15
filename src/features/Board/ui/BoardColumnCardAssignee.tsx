interface Props {
  name?: string;
}

export const BoardColumnCardAssignee = (props: Props) => {
  const { name } = props;

  if (!name) return null;

  return <p className="text-sm text-gray-600">Assignee: {name}</p>;
};
