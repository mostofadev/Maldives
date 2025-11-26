import DiscoverMaldivesCard from "@/components/ui/card/DiscoverMaldivesCard";
import TitleSection from "@/components/ui/sections/TitleSection";
import HulhuleImage from "@/public/m/m1.jpeg";
import HulhumaleImage from "@/public/m/m2.jpeg";
import MaleImage from "@/public/m/m3.jpeg";
import VilimaleImage from "@/public/m/m4.jpeg";
import ThilafushiImage from "@/public/m/m5.jpg";
import React from "react";

export const maldivesDestinations = [
  { title: "Hulhule", image: HulhuleImage },
  { title: "Hulhumale", image: HulhumaleImage },
  { title: "Male", image: MaleImage },
  { title: "Vilimale", image: VilimaleImage },
  { title: "Thilafushi", image: ThilafushiImage },
];

function DiscoverMaldivesItems() {
  return (
    <div className="my-8">
      {/* Section Title */}
      <div className="mb-6">
        <TitleSection
          Title="Discovering Paradise in Maldives Island"
          Description="Find Your Ideal Maldives Area"
        />
      </div>

      {/* Destinations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {maldivesDestinations.map((dest, index) => (
          <DiscoverMaldivesCard
            key={index}
            title={dest.title}
            image={dest.image}
          />
        ))}
      </div>
    </div>
  );
}

export default DiscoverMaldivesItems;
