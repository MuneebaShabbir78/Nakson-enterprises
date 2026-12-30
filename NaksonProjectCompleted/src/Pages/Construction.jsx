import React from "react";
import ConstructionMain from "../Components/ConstructionMain";
import ConstructionCapabilities from "../Components/ConstructionCapabilities";
import ConstructionQualitySafety from "../Components/ConstructionQualitySafety";
import WhyChoose from "../Components/WhyChoose";
import FinalCta from "../Components/FinalCta";
const Construction = () => {
  return (
    <div>
      <ConstructionMain />
      <ConstructionCapabilities />
      <ConstructionQualitySafety />
      <WhyChoose />
      <FinalCta />
    </div>
  );
};

export default Construction;
