"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";

interface TopDestinationsCardProps {
  image: string | StaticImageData;
  title: string;
}

const DiscoverMaldivesCard: React.FC<TopDestinationsCardProps> = ({
  image,
  title,
}) => {
  return (
    <div className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300">
      {/* Image */}
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover rounded-xl"
      />

      {/* Overlay */}
      <div className="absolute inset-0  bg-opacity-20 hover:bg-opacity-0 transition-all duration-300"></div>

      {/* Title */}
      <h2 className="absolute bottom-[20px] left-[30px] text-white text-xl drop-shadow-lg">
        {title}
      </h2>
    </div>
  );
};

export default DiscoverMaldivesCard;
