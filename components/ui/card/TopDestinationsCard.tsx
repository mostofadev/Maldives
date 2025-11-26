"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";

interface TopDestinationsCardProps {
  image: string | StaticImageData;
  title: string;
}

const TopDestinationsCard: React.FC<TopDestinationsCardProps> = ({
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
      //  sizes="(max-width: 768px) 100vw, 400px"
      />

      {/* Overlay text */}
      <div className="absolute inset-0 bg-[rgba[0,0,0,0.2]] hover:bg-[rgba[0,0,0,0]] bg-opacity-2 flex items-center justify-center">
        <h2 className="text-white text-4xl md:text-4xl  text-center drop-shadow-lg">
          {title}
        </h2>
      </div>
    </div>
  );
};

export default TopDestinationsCard;
