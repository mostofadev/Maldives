"use client";

import PropertyExpectationsCard from "@/components/ui/card/PropertyExpectationsCard";
import TitleSection from "@/components/ui/sections/TitleSection";
import React from "react";
import {
  FaHome,
  FaHeart,
  FaUserFriends,
  FaShieldAlt,
  FaDollarSign,
  FaHandsHelping,
  FaStar,
  FaMapMarkerAlt,
  FaUmbrellaBeach,
  FaBuilding,
} from "react-icons/fa";

const infoData = [
  {
    icon: <FaHome />,
    title: "Private Heaven",
    description:
      "Private heaven for you and your loved ones for the whole holiday.",
  },
  {
    icon: <FaHeart />,
    title: "Local Listings",
    description: "Listings from local homeowners who are ready to welcome you.",
  },
  {
    icon: <FaUserFriends />,
    title: "Easy & Safe",
    description:
      "Easy and safe to rent properties in your favorite holiday place.",
  },
  {
    icon: <FaDollarSign />,
    title: "Flexible Payment",
    description: "Rent places by paying a fee for each night or by guest.",
  },
  {
    icon: <FaHandsHelping />,
    title: "Add Your Listing",
    description:
      "Add your listing on our platform and publish it without paying a fee.",
  },
  {
    icon: <FaShieldAlt />,
    title: "High Standards",
    description: "High standards of hygiene and sanitization for all listings.",
  },
  {
    icon: <FaStar />,
    title: "24/7 Support",
    description:
      "We offer you 24/7 support to manage your listing or your holiday.",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Affordable Rentals",
    description: "You will find the most affordable rentals prices for houses.",
  },
  {
    icon: <FaUmbrellaBeach />,
    title: "Beachfront Options",
    description: "Enjoy stunning beach views from our featured properties.",
  },
  {
    icon: <FaBuilding />,
    title: "Diverse Homes",
    description: "Choose from villas, apartments, cabins, condos, and more.",
  },
];

function PropertyExpectationsItems() {
  return (
    <>
      <div className="">
        <TitleSection
          Title="Next-Level Vacation Properties Await You"
          Description="What To Expect from Our properties"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 p-6">
      {infoData.map((item, index) => (
        <PropertyExpectationsCard
          key={index} 
          icon={item.icon} 
          description={item.description} 
        />
      ))}
    </div>
    </>
  );
}

export default PropertyExpectationsItems;
