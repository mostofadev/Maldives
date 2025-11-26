import React from "react";

type TitleSectionProps = {
  Title: string;
  Description: string;
};

const TitleSection : React.FC<TitleSectionProps> = ({
  Title,
  Description,
})=> {
return (
    <div>
      <div className="text-center">
        <p className="text-md text-[var(--text-color)] font-medium uppercase my-2">{Title}</p>
        <h2 className="text-3xl text-[var(--text-color)] font-medium uppercase my-3">{Description}</h2>
      </div>
    </div>
  );
}


export default TitleSection;
