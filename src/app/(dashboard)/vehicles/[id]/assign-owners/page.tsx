"use client";

import AssignOwnersToVehicle from "@/components/assignVehicles";
import HeaderWrapper from "@/components/headerWrapper";

const AssignVehiclesPage = () => {
  return (
    <HeaderWrapper title="Vehicle Assignment">
      <AssignOwnersToVehicle />
    </HeaderWrapper>
  );
};

export default AssignVehiclesPage;
