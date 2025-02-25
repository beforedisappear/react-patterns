import React from "react";

type HeaderProps = {
  leftPart?: React.ReactNode;
  rightPart?: React.ReactNode;
};

export const Header = ({ leftPart, rightPart }: HeaderProps) => {
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex gap-4 items-center">{leftPart && leftPart}</div>
      <div className="w-64">{rightPart && rightPart}</div>
    </div>
  );
};
