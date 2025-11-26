import Image from "next/image";
import React from "react";
import aboutImage from "../../../public/about2.webp";
import  Button  from "../../ui/button/Button";
function AboutSectionOne() {
  return (
    <div className="bg-[#f0f7f6] p-10 md:p-32 grid grid-cols-1 md:grid-cols-[50%_40%] items-center gap-10 my-4 rounded-2xl ">
      {/* Left Text Section */}
      <div className="space-y-4 mr-32 text-lg">
        <h2 className="text-4xl mb-3">
          Maldives Rentals Founder Stephanie Daring
        </h2>
        <p className="text-gray-600">
          Welcome to our rental platform! We are dedicated to providing you with
          a seamless and enjoyable renting experience. Our goal is to connect
          renters with the perfect property for their needs, whether it’s a cozy
          apartment, a spacious house, or a commercial space for their business.
        </p>
        <p className="text-gray-600">
          At our rental site, we prioritize convenience and efficiency. We
          understand that finding the right rental property can be
          time-consuming and overwhelming, so we’ve designed a user-friendly
          interface that allows you to easily browse through a wide range of
          listings.
        </p>
        <Button>
            Join Us
        </Button>
      </div>

      {/* Right Image Section */}
      <div className="flex justify-center md:justify-end">
        <Image
          src={aboutImage}
          alt="About Image"
          width={420}
          height={320}
          className="rounded-2xl object-cover w-full h-auto"
        />
      </div>
    </div>
  );
}

export default AboutSectionOne;
