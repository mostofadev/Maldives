import React, { FC } from "react";
import Image, { StaticImageData } from "next/image";
import { FaStar, FaBed, FaBath, FaUser } from "react-icons/fa";

export type PropertyType = {
  title: string;
  image: StaticImageData;
  rating: number;
  type: string;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  price: number;
  featured: boolean;
  verified: boolean;
};

type PropertyCardProps = {
  property: PropertyType;
};

const PropertyCard: FC<PropertyCardProps> = ({ property }) => {
  const {
    title,
    image,
    rating,
    type,
    guests,
    bedrooms,
    bathrooms,
    price,
    featured,
    verified,
  } = property;

  return (
    <div className="max-w-sm bg-white rounded-2xl overflow-hidden  transition ">
      {/* Image */}
      <div className="relative w-full h-56">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover rounded-xl"
          sizes="(max-width: 768px) 100vw, 400px"
        />

        {featured && (
          <span className="absolute top-3 left-3 bg-green-600 text-white px-3 py-1 text-xs rounded-full z-10">
            Featured
          </span>
        )}

        {verified && (
          <span className="absolute top-3 right-3 bg-blue-600 text-white px-3 py-1 text-xs rounded-full z-10">
            Verified
          </span>
        )}
      </div>

      {/* Info */}
      <div className="mt-4 space-y-1">
        <div className="flex justify-between">
          <h2 className="text-lg font-semibold cursor-pointer hover:text-[var(--primary-color)]">
            {title}
          </h2>

          {/* Rating */}
          <div className="flex items-center gap-1 text-yellow-500 text-sm">
            <FaStar className="text-gray-800 text-xl" />
            <span className="text-gray-700 ml-1">{rating}</span>
          </div>
        </div>

        <p className="text-gray-500 text-sm">{type}</p>

        {/* Details */}
        <div className="flex items-center gap-4 text-sm text-gray-600 mt-2">
          <span className="flex items-center gap-1">{guests} Guests</span>
          <span className="flex items-center gap-1">{bedrooms} Bedrooms</span>
          <span className="flex items-center gap-1">{bathrooms} Bathrooms</span>
        </div>
      </div>

      {/* Price */}
      <div className="mt-2">
        <p className="text-md text-[var(--primary-color)] font-bold text-gray-800">
          <span className="text-[var(--primary-color)]">€ {price}</span>{" "}
          <span className="text-sm text-[var(--text-color)] text-gray-500">
            /night
          </span>
        </p>
      </div>
    </div>
  );
};

export default PropertyCard;
