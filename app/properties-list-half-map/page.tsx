"use client";

import { useForm, Controller } from "react-hook-form";
import dynamic from "next/dynamic";

import TextInput from "@/components/ui/input/TextInput";
import SelectInput from "@/components/ui/input/SelectInput";
import DatePickerTwo from "@/components/ui/input/DatePickerTwo";
import Button from "@/components/ui/button/Button";

import ImageOne from "@/public/p1.jpeg";
import ImageTwo from "@/public/p3.jpeg";
import ImageThree from "@/public/p4.jpeg";
import ImageFour from "@/public/p5.jpeg";
import ImageFive from "@/public/p6.jpeg";
import ImageSix from "@/public/p7.jpeg";
import ImageSeven from "@/public/p8.jpeg";
import ImageEight from "@/public/p9.jpeg";
import PropertyCard from "@/components/ui/card/PropertyCard";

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
// Map component (Client Only)
const RentalsMap = dynamic(() => import("@/components/page/rentals/RealMap"), {
  ssr: false,
});

export default function CreateRentalPage() {
  const {
    control,
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      latitude: 23.8103,
      longitude: 90.4125,
      location: "",
      guests: "",
      rentalType: "",
      roomType: "",
      bedsBaths: "",
      rentalPrice: "",
      checkIn: "",
      checkOut: "",
    },
  });

  const onSubmit = (data: any) => {
    console.log("Form Submitted:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* LEFT SIDE MAP */}
        <div className="col-span-12 md:col-span-7 h-[50vh] md:h-[80vh] w-full">
          <RentalsMap register={register} setValue={setValue} errors={errors} />
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="col-span-12 md:col-span-5 px-4 py-4 h-[calc(100vh-2rem)] overflow-y-auto space-y-4">
          {/* Hidden Inputs for Lat/Lng */}
          <input type="hidden" {...register("latitude")} />
          <input type="hidden" {...register("longitude")} />

          {/* Location */}
          <Controller
            control={control}
            name="location"
            render={({ field }) => (
              <TextInput
                label="Location"
                placeholder="Enter location"
                {...field}
                className="w-full"
              />
            )}
          />

          {/* Guests + Check-In + Check-Out */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Controller
              control={control}
              name="guests"
              render={({ field }) => (
                <TextInput
                  label="Guests"
                  placeholder="Select Guests"
                  {...field}
                  className="w-full"
                />
              )}
            />

            <Controller
              control={control}
              name="checkIn"
              render={({ field }) => (
                <DatePickerTwo label="Check-In" {...field} />
              )}
            />

            <Controller
              control={control}
              name="checkOut"
              render={({ field }) => (
                <DatePickerTwo label="Check-Out" {...field} />
              )}
            />
          </div>

          {/* Rental Type + Room Type + Beds/Baths */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Controller
              control={control}
              name="rentalType"
              render={({ field }) => (
                <SelectInput
                  label="Rental Type"
                  placeholder="Select Rental Type"
                  value={field.value}
                  onChange={field.onChange}
                  options={[
                    { id: 1, label: "Apartment", value: "apartment" },
                    { id: 2, label: "Bungalow", value: "bungalow" },
                    { id: 3, label: "Cabin", value: "cabin" },
                    { id: 4, label: "Condos", value: "condos" },
                    { id: 5, label: "House", value: "house" },
                    { id: 6, label: "Loft", value: "loft" },
                    { id: 7, label: "Villa", value: "villa" },
                  ]}
                  className="w-full"
                />
              )}
            />

            <Controller
              control={control}
              name="roomType"
              render={({ field }) => (
                <SelectInput
                  label="Room Type"
                  placeholder="Select Room Type"
                  value={field.value}
                  onChange={field.onChange}
                  options={[
                    { id: 1, label: "Entire Home", value: "entire" },
                    { id: 2, label: "Private Room", value: "private" },
                    { id: 3, label: "Shared Room", value: "shared" },
                  ]}
                  className="w-full"
                />
              )}
            />

            <Controller
              control={control}
              name="bedsBaths"
              render={({ field }) => (
                <SelectInput
                  label="Beds | Baths"
                  placeholder="Select Beds & Baths"
                  value={field.value}
                  onChange={field.onChange}
                  options={[
                    { id: 1, label: "1 Bed | 1 Bath", value: "1-1" },
                    { id: 2, label: "2 Bed | 1 Bath", value: "2-1" },
                    { id: 3, label: "2 Bed | 2 Bath", value: "2-2" },
                    { id: 4, label: "3 Bed | 2 Bath", value: "3-2" },
                  ]}
                  className="w-full"
                />
              )}
            />
          </div>

          {/* Rental Price */}
          <Controller
            control={control}
            name="rentalPrice"
            render={({ field }) => (
              <SelectInput
                label="Rental Price"
                placeholder="Select Price Range"
                value={field.value}
                onChange={field.onChange}
                options={[
                  { id: 1, label: "$20 - $50", value: "20-50" },
                  { id: 2, label: "$50 - $100", value: "50-100" },
                  { id: 3, label: "$100 - $200", value: "100-200" },
                  { id: 4, label: "$200+", value: "200plus" },
                ]}
                className="w-full"
              />
            )}
          />

          <div className="my-4">
            <Button className="w-full">Filter</Button>
          </div>

          <div className="">
            <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-1 xl:grid-cols-2 gap-8 py-6">
              {properties.map((property, index) => (
                <PropertyCard key={index} property={property} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
