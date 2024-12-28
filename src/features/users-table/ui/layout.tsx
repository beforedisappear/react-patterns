import { FC, ReactNode } from "react";

type LayoutProps = {
  header: ReactNode;
  content: ReactNode;
};

export const Layout: FC<LayoutProps> = ({ header, content }) => {
  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-4">{header}</div>

      {content}
    </div>
  );
};
