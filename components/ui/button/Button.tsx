// components/ui/Button.tsx
"use client";

import React, { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ children, className, ...props }) => {
  return (
    <button
      className={`
    bg-[var(--primary-color)] 
    text-white 
    px-8 
    h-12 
    rounded-xl 
    font-semibold 
    shadow-md 
    flex 
    justify-center 
    items-center
    whitespace-nowrap
    ${className || ""}
  `}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
