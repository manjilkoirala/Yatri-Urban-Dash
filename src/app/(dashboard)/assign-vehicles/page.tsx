"use client";

import AssignOwnersToVehicle from "@/components/assignVehicles";
import HeaderWrapper from "@/components/headerWrapper";
import { Owner } from "@/interfaces/owners";
import { Vehicle } from "@/interfaces/vehicles";
import { getOwners, getVehicles } from "@/lib/api/api";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { notFound } from "next/navigation";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const AssignVehiclesPage = () => {
  const [vehicleLists, setVehicleLists] = useState<Vehicle[]>([]);
  const [ownerLists, setOwnerLists] = useState<Owner[]>([]);

  const accessRules = useSelector(selectAccessRules);
  const canAssignVehicles = hasAccess(
    accessRules,
    Resource.vehicle,
    Action.assign,
  );

  useEffect(() => {
    const fetchVechicleOwnerLists = async () => {
      if (canAssignVehicles) {
        const vehicleRes = await getVehicles();
        const ownerRes = await getOwners();

        console.log("vehicle res", vehicleRes);
        console.log("owner res", ownerRes);

        setVehicleLists(vehicleRes?.data?.items ?? []);
        setOwnerLists(ownerRes?.data?.items ?? []);
      }
    };
    fetchVechicleOwnerLists();
  }, [canAssignVehicles]);

  if (!canAssignVehicles) {
    return notFound();
  }

  return (
    <HeaderWrapper title="Vehicle Assignment">
      <AssignOwnersToVehicle owners={ownerLists} vehicles={vehicleLists} />
    </HeaderWrapper>
  );
};

export default AssignVehiclesPage;
