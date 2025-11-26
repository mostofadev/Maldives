"use client";

import React from "react";
// import { FaHome, FaShieldAlt, FaDollarSign, FaHandsHelping } from "react-icons/fa";

interface InfoCardProps {
  icon: React.ReactNode;
  description: string;
}

const PropertyExpectationsCard: React.FC<InfoCardProps> = ({ icon, description }) => {
  return (
    <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-md">
      {/* Icon */}
      <div className="text-4xl text-[var(--text-color)]">{icon}</div>

      {/* Text */}
      <div className="flex flex-col gap-1">
        {/* <h3 className="text-lg font-semibold text-gray-800">{title}</h3> */}
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );
};

export default PropertyExpectationsCard;
