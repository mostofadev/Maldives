import React from "react";

const stats = [
  {
    value: "10",
    title: "Years since business was launched.",
    date: "as of February 28, 2024",
  },
  {
    value: "2K",
    title: "Positive reviews from our guests.",
    date: "as of February 28, 2024",
  },
  {
    value: "87",
    title: "Apartments and villas in Maldives",
    date: "as of February 28, 2024",
  },
  {
    value: "€5K",
    title: "Earnings for a rental apartment.",
    date: "as of February 28, 2024",
  },
  {
    value: "900+",
    title: "Bookings made through our websites.",
    date: "as of February 28, 2024",
  },
  {
    value: "5K",
    title: "Clients who have enjoyed a holiday through us.",
    date: "as of February 28, 2024",
  },
  {
    value: "40+",
    title: "Rental officers working in Maldives Islands.",
    date: "as of February 28, 2024",
  },
  {
    value: "€90K",
    title: "Rentals revenue processed monthly.",
    date: "as of February 28, 2024",
  },
];

function StatsSection() {
  return (
    <div className=" p-10 md:p-20  my-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-sm hover:shadow-md transition rounded-2xl p-6 border border-gray-100"
          >
            <h2 className="text-4xl font-bold text-[#0c6158]">{item.value}</h2>
            <p className="text-gray-700 mt-2">{item.title}</p>
            <p className="text-gray-400 text-sm mt-1 italic">{item.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StatsSection;
