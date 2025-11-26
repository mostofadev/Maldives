"use client";
import React, { useState } from "react";
import { IoCalendarOutline } from "react-icons/io5";

interface CustomDatePickerProps {
  label: string;
}

const DatePicker: React.FC<CustomDatePickerProps> = ({ label }) => {
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [open, setOpen] = useState<boolean>(false);

  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const daysArray: number[] = [...Array(daysInMonth)].map((_, i) => i + 1);

  const handleSelectDate = (day: number): void => {
    const date = `${currentYear}-${String(currentMonth + 1).padStart(
      2,
      "0"
    )}-${String(day).padStart(2, "0")}`;
    setSelectedDate(date);
    setOpen(false);
  };

  return (
    <div className="flex flex-col px-3 border-b lg:border-b-0 lg:border-r border-gray-300 w-full relative">
      {/* <label className="text-sm font-semibold text-gray-600">{label}</label> */}

      <div className="relative">
        <IoCalendarOutline
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-lg cursor-pointer"
          onClick={() => setOpen(!open)}
        />

        {/* Custom Input */}
        <input
          type="text"
          value={selectedDate}
          onClick={() => setOpen(!open)}
          placeholder={label}
          readOnly
          className="w-full pl-10 pr-3 py-2  rounded-lg text-[var(--text-color)] bg-white cursor-pointer focus:outline-none focus:ring-0 focus:border-gray-300"
        />
      </div>

      {/* Popup Calendar */}
      {open && (
        <div className="absolute top-20 left-0 bg-white shadow-lg  rounded-xl p-4 w-64 z-50">
          <h3 className="text-center font-semibold mb-3 text-[var(--text-color)]">
            {today.toLocaleString("default", { month: "long" })} {currentYear}
          </h3>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2 text-center text-[var(--text-color)]">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
              <div key={d} className="text-xs font-bold opacity-70">
                {d}
              </div>
            ))}

            {daysArray.map((day) => (
              <div
                key={day}
                onClick={() => handleSelectDate(day)}
                className="
                  py-2 rounded-lg cursor-pointer 
                  hover:bg-red-500 hover:text-white 
                  transition duration-200 text-sm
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

export default DatePicker;
