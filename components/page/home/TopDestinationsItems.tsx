"use client";

import TitleSection from "@/components/ui/sections/TitleSection";
import TopDestinationsCard from "@/components/ui/card/TopDestinationsCard";
import React from "react";

import DivingImage from "@/public/d1.jpg";
import SurfingImage from "@/public/d2.jpg";
import SailingImage from "@/public/d1.jpg";
import PaddlingImage from "@/public/d2.jpg";

function TopDestinationsItems() {
  const destinations = [
    { title: "Diving", image: DivingImage },
    { title: "Surfing", image: SurfingImage },
    { title: "Sailing", image: SailingImage },
    { title: "Paddling", image: PaddlingImage },
  ];

  return (
    <div className="my-8">
      {/* Section Title */}
      <div className="mb-6">
        <TitleSection
          Title="Top Must-Visit Destinations in the Maldives"
          Description="Must-see Maldives Attractions"
        />
      </div>

      {/* Destinations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {destinations.map((dest, index) => (
          <TopDestinationsCard
            key={index}
            title={dest.title}
            image={dest.image}
          />
        ))}
      </div>
    </div>
  );
}

export default TopDestinationsItems;
