import { StaticImageData } from "next/image";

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
