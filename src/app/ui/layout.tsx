import { FC, ReactNode } from "react";

type LayoutProps = {
  header: ReactNode;
  content: ReactNode;
};

export const Layout: FC<LayoutProps> = ({ header, content }) => {
  return (
    <div className="flex flex-col min-h-screen">
      {header}
      <main className="flex-grow w-full mx-auto p-8 bg-gray-100">
        {content}
      </main>
    </div>
  );
};
