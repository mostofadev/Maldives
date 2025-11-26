import React from "react";
import CategoryLi from "./CategoryLi";
import {
  FaHome,
  FaUmbrellaBeach,
  FaBuilding,
  FaWarehouse,
} from "react-icons/fa";

const categories = [
  { text: "Apartments", icon: <FaBuilding /> },
  { text: "Bungalows", icon: <FaHome /> },
  { text: "Cabins", icon: <FaWarehouse /> },
  { text: "Condos", icon: <FaBuilding /> },
  { text: "Villas", icon: <FaHome /> },
  { text: "Loft Rooms", icon: <FaWarehouse /> },
  { text: "Entire Home", icon: <FaHome /> },
  { text: "Private Room", icon: <FaHome /> },
  { text: "Events Suitable", icon: <FaBuilding /> },
  { text: "Beachfront", icon: <FaUmbrellaBeach /> },
];

function CategoryItems() {
  return (
    <ul
      className="
        flex 
        flex-wrap 
        justify-center 
        lg:gap-12 
        gap-8
        px-4 
        py-4
      "
    >
      {categories.map((item, index) => (
        <CategoryLi key={index} Text={item.text} Icon={item.icon} />
      ))}
    </ul>
  );
}

export default CategoryItems;
