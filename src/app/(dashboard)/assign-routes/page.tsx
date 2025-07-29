"use client";

import HeaderWrapper from "@/components/headerWrapper";
import { Vehicle } from "@/interfaces/vehicles";
import { Route } from "@/interfaces/routes";
import { getRoutes, getVehicles } from "@/lib/api/api";
import { useEffect, useState } from "react";
import AssignRouteToVehicle from "@/components/assignRoutes";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { useSelector } from "react-redux";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { Action } from "@/lib/utils/enums/actionEnum";
import { notFound } from "next/navigation";

const AssignVehiclesPage = () => {
  const [routeLists, setRouteLists] = useState<Route[]>([]);
  const [vehicleLists, setVehicleLists] = useState<Vehicle[]>([]);

  const accessRules = useSelector(selectAccessRules);
  const canAssignRoutes = hasAccess(
    accessRules,
    Resource.routes,
    Action.assign,
  );

  useEffect(() => {
    const fetchVechicleOwnerLists = async () => {
      if (canAssignRoutes) {
        const vehicleRes = await getVehicles();
        const routeRes = await getRoutes();

        console.log("vehicle res", vehicleRes);
        console.log("route res", routeRes);

        setVehicleLists(vehicleRes?.data?.items ?? []);
        setRouteLists(routeRes?.data?.items ?? []);
      }
    };
    fetchVechicleOwnerLists();
  }, [canAssignRoutes]);

  if (!canAssignRoutes) {
    return notFound();
  }

  console.log("Routes", routeLists);
  return (
    <HeaderWrapper title="Routes Assignment">
      <AssignRouteToVehicle vehicles={vehicleLists} routes={routeLists} />
    </HeaderWrapper>
  );
};

export default AssignVehiclesPage;
