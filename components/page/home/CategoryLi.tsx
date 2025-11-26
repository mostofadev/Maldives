import React, { FC } from "react";

type CategoryLiType = {
  Text: string;
  Icon: React.ReactNode;
};
const CategoryLi: FC<CategoryLiType> = ({ Text, Icon }) => {
  return (
    <li className="flex justify-center flex-col  items-center">
      <p className="text-2xl mb-3">{Icon}</p>
      <p className="text-md">{Text}</p>
    </li>
  );
};

export default CategoryLi;
