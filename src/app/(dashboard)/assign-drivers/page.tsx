"use client";

import AssignDriverToVehicle from "@/components/assignDrivers";
import HeaderWrapper from "@/components/headerWrapper";

const AssignDriversPage = () => {
  return (
    <HeaderWrapper title="Driver Assignment">
      <AssignDriverToVehicle />
    </HeaderWrapper>
  );
};

export default AssignDriversPage;
