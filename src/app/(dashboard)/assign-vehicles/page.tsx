"use client";

import AssignOwnersToVehicle from "@/components/assignVehicles";
import HeaderWrapper from "@/components/headerWrapper";
import { Owner } from "@/interfaces/owners";
import { Vehicle } from "@/interfaces/vehicles";
import { getOwners, getVehicles } from "@/lib/api/api";

import { useEffect, useState } from "react";

const AssignVehiclesPage = () => {
  const [vehicleLists, setVehicleLists] = useState<Vehicle[]>([]);
  const [ownerLists, setOwnerLists] = useState<Owner[]>([]);

  useEffect(() => {
    const fetchVechicleOwnerLists = async () => {
      const vehicleRes = await getVehicles();
      const ownerRes = await getOwners();

      console.log("vehicle res", vehicleRes);
      console.log("owner res", ownerRes);

      setVehicleLists(vehicleRes?.data?.items ?? []);
      setOwnerLists(ownerRes?.data?.items ?? []);
    };
    fetchVechicleOwnerLists();
  }, []);

  return (
    <HeaderWrapper title="Vehicle Assignment">
      <AssignOwnersToVehicle owners={ownerLists} vehicles={vehicleLists} />
    </HeaderWrapper>
  );
};

export default AssignVehiclesPage;
