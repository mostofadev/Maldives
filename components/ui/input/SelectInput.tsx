"use client";
import React from "react";

export interface OptionItem {
  id: number | string;
  label: string;
  value: string;
  
}

interface SelectInputProps {
  options: OptionItem[];
  value: string | null;
  onChange: (value: string) => void;
  placeholder?: string;
  Icon?: React.ReactNode;
  label?:string
}

export default function SelectInput({
  options,
  value,
  onChange,
  placeholder,
  Icon,
  
}: SelectInputProps) {
  const [open, setOpen] = React.useState(false);

  const selectedOption = options.find((o) => o.value === value);

  return (
    <div className="relative w-full">
      {/* Main Select Box */}
      <div
        onClick={() => setOpen(!open)}
        className="cursor-pointer border border-gray-200 rounded-lg px-4 py-3 bg-white flex items-center justify-between hover:border-[var(--primary-color)]"
      >
        <div className="flex items-center gap-3">
          {/* One static icon for whole Select */}
         <span className="text-[var(--primary-color)]">{Icon}</span> 
          <span>
            {selectedOption ? selectedOption.label : placeholder || "Select"}
          </span>
        </div>

        <span className="text-gray-200">▼</span>
      </div>

      {/* Dropdown options */}
      {open && (
        <div className="absolute w-full bg-white border border-[var(--primary-color)] rounded-lg shadow-lg mt-1 py-2 z-20">
          {options.map((opt) => (
            <div
              key={opt.id}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className="px-4 py-2 cursor-pointer hover:bg-gray-100"
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
