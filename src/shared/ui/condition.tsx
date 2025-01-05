type Condition = {
  match: boolean;
  children: React.ReactNode;
};

export const Condition = ({ match, children }: Condition) => {
  if (match) {
    return children;
  }

  return null;
};
