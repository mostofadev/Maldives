import React from "react";

function Banner() {
  return (
    <div
      className="
        my-4
        w-full 
        lg:h-[600px]
        h-[400px] 
        bg-[url('/banner.jpg')] 
        bg-cover 
        bg-center 
        bg-no-repeat 
        flex 
        items-center 
        justify-center
        rounded-2xl
      "
    >
      <div className="text-center text-white drop-shadow-lg">
        <p className="text-lg mt-2">STAY WITH US AND FEEL LIKE HOME</p>
        <h1 className="text-4xl md:text-5xl font-bold">
          A unique Maldives experience
        </h1>
      </div>
    </div>
  );
}

export default Banner;
