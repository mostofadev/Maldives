"use client";
import React, { useState } from "react";
import { IoCalendarOutline } from "react-icons/io5";

interface CustomDatePickerProps {
  label: string;
}

const DatePickerTwo: React.FC<CustomDatePickerProps> = ({ label }) => {
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [open, setOpen] = useState<boolean>(false);

  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const daysArray: number[] = [...Array(daysInMonth)].map((_, i) => i + 1);

  const handleSelectDate = (day: number): void => {
    const formatted = `${currentYear}-${String(currentMonth + 1).padStart(
      2,
      "0"
    )}-${String(day).padStart(2, "0")}`;
    setSelectedDate(formatted);
    setOpen(false);
  };

  return (
    <div className="relative w-full">
      {/* Label */}
      <label className="block text-sm font-medium mb-1 text-gray-700">
        {label}
      </label>

      {/* Select-like Input Box */}
      <div
        className="flex items-center justify-between border rounded-lg px-3 py-2 bg-white cursor-pointer 
        text-[var(--text-color)]"
        onClick={() => setOpen(!open)}
      >
        <span className={`${!selectedDate && "text-gray-400"}`}>
          {selectedDate || `Select ${label}`}
        </span>

        <IoCalendarOutline className="text-xl text-[var(--primary-color)]" />
      </div>

      {/* Dropdown Calendar */}
      {open && (
        <div className="absolute left-0 mt-2 bg-white shadow-xl rounded-xl p-4 w-72 z-50">
          <h3 className="text-center font-semibold mb-3 text-[var(--text-color)]">
            {today.toLocaleString("default", { month: "long" })} {currentYear}
          </h3>

          {/* Weekdays */}
          <div className="grid grid-cols-7 gap-2 text-center text-[var(--text-color)]">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
              <div key={d} className="text-xs font-bold opacity-60">
                {d}
              </div>
            ))}

            {/* Dates */}
            {daysArray.map((day) => (
              <div
                key={day}
                onClick={() => handleSelectDate(day)}
                className="
                  py-2 rounded-md cursor-pointer text-sm hover:bg-[var(--primary-color)]
                  hover:text-white transition-all duration-200
                "
              >
                {day}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DatePickerTwo;
