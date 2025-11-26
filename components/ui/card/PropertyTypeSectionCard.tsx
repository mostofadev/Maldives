"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";

interface TopDestinationsCardProps {
  image: string | StaticImageData;
  title: string;
}

const PropertyTypeSectionCard: React.FC<TopDestinationsCardProps> = ({
  image,
  title,
}) => {
  return (
    <div className="w-full">
      {/* Image Box */}
      <div className="relative w-full h-[350px] my-4 rounded-2xl overflow-hidden shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover rounded-2xl"
        />
      </div>

      {/* Title */}
      <div className="flex items-center justify-start">
        <h2 className="text-gray-900 text-lg font-semibold text-center">
          {title}
        </h2>
      </div>
    </div>
  );
};

export default PropertyTypeSectionCard;
