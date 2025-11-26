"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    title: "THE WORD IS OUT ABOUT MALDIVES",
    text: "WpRentals has increased our booking requests 10 times more than our older website. Thank you for the amazing work!",
    name: "Sam Wilson",
    job: "Puerto Rico",
    stars: 5,
  },
  {
    title: "AMAZING EXPERIENCE",
    text: "The best platform to rent properties. Super secure and very easy to use!",
    name: "Emma Brown",
    job: "New York, USA",
    stars: 5,
  },
  {
    title: "VERY PROFESSIONAL",
    text: "Customer support was very helpful and guided me through everything perfectly.",
    name: "Daniel Smith",
    job: "London, UK",
    stars: 4,
  },
];

function TestimonialSlider() {
  return (
    <div className="w-full py-20 bg-[#f0f7f6] flex justify-center rounded-xl">
      <div className="w-full max-w-3xl relative">
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          autoplay={{ delay: 3000 }}
          loop={true}
          navigation={true}
          pagination={{ clickable: true }}
          spaceBetween={30}
          slidesPerView={1}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="p-10  bg-[#f0f7f6] rounded-2xl  text-center">
                <h2 className="text-xl font-bold mb-3">{item.title}</h2>

                <p className="text-gray-600 mb-4">{item.text}</p>

                <div className="flex justify-center gap-1 text-yellow-500 mb-2">
                  {Array(item.stars)
                    .fill(0)
                    .map((_, i) => (
                      <FaStar key={i} />
                    ))}
                </div>

                <h3 className="text-lg font-semibold mt-4">{item.name}</h3>
                <p className="text-gray-500 text-sm">{item.job}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default TestimonialSlider;
