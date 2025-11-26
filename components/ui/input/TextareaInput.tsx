"use client";
import React from "react";

interface TextareaProps {
  id?: string;
  name?: string;
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
  block?: boolean;
  className?: string;
  error?: string;
  icon?: React.ReactNode;
  MarginB?: boolean;
  rows?: number;
}

const TextareaInput: React.FC<TextareaProps> = ({
  id,
  label,
  placeholder = "",
  value,
  onChange,
  required = false,
  block = false,
  className = "",
  error = "",
  icon,
  MarginB = true,
  rows = 5,
  ...props
}) => {
  return (
    <div className={`w-full relative ${MarginB ? "mb-6" : ""} ${className}`}>
      {icon && (
        <div className="absolute top-3 left-0 pl-3 flex items-start pointer-events-none">
          {icon}
        </div>
      )}

      {label && (
        <label
          htmlFor={id}
          className={`text-gray-500 text-sm transition-all
            peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm
            peer-focus:-top-2 peer-focus:text-blue-500 peer-focus:text-xs
          `}
        >
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <textarea
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        disabled={block}
        rows={rows}
        className={`w-full rounded-lg border border-[0.5px] border-gray-100 bg-gray-50 px-4 py-3 text-gray-900 text-sm
          focus:border-[var(--primary-color)] focus:ring-1 focus:ring-[var(--primary-color)]
          ${icon ? "pl-10" : ""}
          ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}
        `}
        {...props}
      />

      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default TextareaInput;
