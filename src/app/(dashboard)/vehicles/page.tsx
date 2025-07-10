import HeaderWrapper from "@/components/headerWrapper";
import VehiclesComponent from "@/components/vehicles";
import React from "react";

const Vehicles = () => {
  return (
    <HeaderWrapper
      title="Vehicles"
      buttonTitle="Add Vehicle"
      link="/vehicles/add-vehicle"
    >
      <VehiclesComponent />
    </HeaderWrapper>
  );
};

export default Vehicles;
