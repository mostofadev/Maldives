"use client";
import DatePicker from "../../ui/input/DatePicker";

function SearchBar() {
  return (
    <div className="bg-white shadow-xl border border-gray-200 rounded-2xl px-6 py-4 flex items-center lg:flex-row flex-col gap-6 mx-auto lg:w-[60%] w-[90%]">
      <DatePicker label="Check-in" />
      <DatePicker label="Check-out" />

      {/* Guests */}
      <div className="flex flex-col px-3 w-full">
        {/* <label className="text-sm font-semibold text-gray-600">Guests</label> */}
        <input
          type="number"
          placeholder="2 Guests"
          className="w-full pl-3 pr-3 py-2 border-b border-gray-200 lg:border-none w-full text-gray-700 focus:outline-none focus:ring-0 focus:border-gray-300"
        />
      </div>

      <button
        className="bg-[var(--primary-color)] text-white px-8 h-12 rounded-xl 
        font-semibold shadow-md flex items-center whitespace-nowrap"
      >
        Check Availability
      </button>
    </div>
  );
}

export default SearchBar;
