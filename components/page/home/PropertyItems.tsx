"use client";

import React from "react";
import PropertyCard from "@/components/ui/card/PropertyCard";

import ImageOne from "@/public/p1.jpeg";
import ImageTwo from "@/public/p3.jpeg";
import ImageThree from "@/public/p4.jpeg";
import ImageFour from "@/public/p5.jpeg";
import ImageFive from "@/public/p6.jpeg";
import ImageSix from "@/public/p7.jpeg";
import ImageSeven from "@/public/p8.jpeg";
import ImageEight from "@/public/p9.jpeg";
import { PropertyType } from "@/components/types/property";

export const properties: PropertyType[] = [
  {
    title: "Huge Sunny Villa",
    image: ImageOne,
    rating: 5.0,
    type: "Condos · Entire home",
    guests: 4,
    bedrooms: 3,
    bathrooms: 2,
    price: 500,
    featured: true,
    verified: true,
  },
  {
    title: "Luxury Beachfront House",
    image: ImageTwo,
    rating: 4.8,
    type: "Beachfront · Entire home",
    guests: 6,
    bedrooms: 4,
    bathrooms: 3,
    price: 750,
    featured: true,
    verified: false,
  },
  {
    title: "Modern Apartment City View",
    image: ImageThree,
    rating: 4.5,
    type: "Apartment · Private room",
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    price: 150,
    featured: false,
    verified: true,
  },
  {
    title: "Cozy Cabin",
    image: ImageFour,
    rating: 4.9,
    type: "Cabin · Entire home",
    guests: 3,
    bedrooms: 2,
    bathrooms: 1,
    price: 220,
    featured: false,
    verified: true,
  },
  {
    title: "Huge Sunny Villa",
    image: ImageFive,
    rating: 5.0,
    type: "Condos · Entire home",
    guests: 4,
    bedrooms: 3,
    bathrooms: 2,
    price: 500,
    featured: true,
    verified: true,
  },
  {
    title: "Luxury Beachfront House",
    image: ImageSix,
    rating: 4.8,
    type: "Beachfront · Entire home",
    guests: 6,
    bedrooms: 4,
    bathrooms: 3,
    price: 750,
    featured: true,
    verified: false,
  },
  {
    title: "Modern Apartment City View",
    image: ImageSeven,
    rating: 4.5,
    type: "Apartment · Private room",
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    price: 150,
    featured: false,
    verified: true,
  },
  {
    title: "Cozy Cabin",
    image: ImageEight,
    rating: 4.9,
    type: "Cabin · Entire home",
    guests: 3,
    bedrooms: 2,
    bathrooms: 1,
    price: 220,
    featured: false,
    verified: true,
  },
  {
    title: "Huge Sunny Villa",
    image: ImageFive,
    rating: 5.0,
    type: "Condos · Entire home",
    guests: 4,
    bedrooms: 3,
    bathrooms: 2,
    price: 500,
    featured: true,
    verified: true,
  },
  {
    title: "Luxury Beachfront House",
    image: ImageSix,
    rating: 4.8,
    type: "Beachfront · Entire home",
    guests: 6,
    bedrooms: 4,
    bathrooms: 3,
    price: 750,
    featured: true,
    verified: false,
  },
  {
    title: "Modern Apartment City View",
    image: ImageSeven,
    rating: 4.5,
    type: "Apartment · Private room",
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    price: 150,
    featured: false,
    verified: true,
  },
  {
    title: "Cozy Cabin",
    image: ImageEight,
    rating: 4.9,
    type: "Cabin · Entire home",
    guests: 3,
    bedrooms: 2,
    bathrooms: 1,
    price: 220,
    featured: false,
    verified: true,
  },
];

function PropertyList() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8 p-6">
      {properties.map((property, index) => (
        <PropertyCard key={index} property={property} />
      ))}
    </div>
  );
}

export default PropertyList;
