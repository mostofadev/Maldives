import Link from "next/link";
import React from "react";

interface MenuBtnProps {
  Icons: React.ReactNode;
  Text: string;
  To?: string; // optional
  onClick?: () => void; // optional
}

const MenuBtn: React.FC<MenuBtnProps> = ({ Icons, Text, To, onClick }) => {
  if (To) {
    return (
      <Link href={To}>
        <div className="flex justify-center items-center gap-1 cursor-pointer">
          <div className="text-[var(--primary-color)]">{Icons}</div>
          <p className="font-bold text-[var(--text-color)]">{Text}</p>
        </div>
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      className="flex justify-center items-center gap-1 cursor-pointer"
    >
      <div className="text-[var(--primary-color)]">{Icons}</div>
      <p className="font-bold text-[var(--text-color)]">{Text}</p>
    </button>
  );
};

export default MenuBtn;
