import React from "react";
import Image from "next/image"; 
import LogoImage from "@/public/next.svg";
import Link from "next/link";

const Logo: React.FC = () => {
  return (
    <div className="flex shrink-0 items-center ">
      <Link href="/">
        <Image
          src={LogoImage}
          alt="Your Company"
          width={32}
          height={32} 
          className="h-8 w-auto"
        />
      </Link>
    </div>
  );
};

export default Logo;
