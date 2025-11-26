"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import DivingImage from "@/public/d1.jpg";
import SurfingImage from "@/public/d2.jpg";
import SailingImage from "@/public/d1.jpg";
import PaddlingImage from "@/public/d2.jpg";
import PropertyTypeSectionCard from "@/components/ui/card/PropertyTypeSectionCard";
import TitleSection from "@/components/ui/sections/TitleSection";

export const propertyTypes = [
  { title: "Luxury Villas", image: DivingImage },
  { title: "Beach Resorts", image: SurfingImage },
  { title: "Ocean View Apartments", image: SailingImage },
  { title: "Private Bungalows", image: PaddlingImage },
  { title: "Waterfront Suites", image: DivingImage },
  { title: "Mountain View Cabins", image: SurfingImage },
  { title: "Eco Friendly Cottages", image: SailingImage },
  { title: "City Center Lofts", image: PaddlingImage },
  { title: "Private Garden Homes", image: DivingImage },
  { title: "Skyline Penthouse", image: SurfingImage },
];

const PropertyTypeSlider = () => {
  return (
    <>
      <div className="">
        <TitleSection
          Title="Variety of Properties available for rent"
          Description="What Type Of Properties To Rent"
        />
      </div>
      <div className="my-4">
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          autoplay={{ delay: 2500 }}
          loop={true}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1280: { slidesPerView: 5 },
          }}
          navigation
          pagination={{ clickable: true }}
        >
          {propertyTypes.map((item, index) => (
            <SwiperSlide key={index}>
              <PropertyTypeSectionCard image={item.image} title={item.title} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};

export default PropertyTypeSlider;
