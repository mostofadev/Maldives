import React, { ReactNode, FC } from "react";

interface MarginSectionProps {
  children: ReactNode;
}

const MarginSection: FC<MarginSectionProps> = ({ children }) => {
  return (
    <div
      className="mx-auto px-4 sm:px-6 lg:px-8"
      style={{ maxWidth: "120rem" }} 
    >
      {children}
    </div>
  );
};

export default MarginSection;
