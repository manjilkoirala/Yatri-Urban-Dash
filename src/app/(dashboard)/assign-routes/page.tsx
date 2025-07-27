"use client";

import HeaderWrapper from "@/components/headerWrapper";
import { Vehicle } from "@/interfaces/vehicles";
import { Route } from "@/interfaces/routes";
import { getRoutes, getVehicles } from "@/lib/api/api";
import { useEffect, useState } from "react";
import AssignRouteToVehicle from "@/components/assignRoutes";

const AssignVehiclesPage = () => {
  const [routeLists, setRouteLists] = useState<Route[]>([]);
  const [vehicleLists, setVehicleLists] = useState<Vehicle[]>([]);

  useEffect(() => {
    const fetchVechicleOwnerLists = async () => {
      const vehicleRes = await getVehicles();
      const routeRes = await getRoutes();

      console.log("vehicle res", vehicleRes);
      console.log("route res", routeRes);

      setVehicleLists(vehicleRes?.data?.items ?? []);
      setRouteLists(routeRes?.data?.items ?? []);
    };
    fetchVechicleOwnerLists();
  }, []);

  console.log("Routes", routeLists);
  return (
    <HeaderWrapper title="Routes Assignment">
      <AssignRouteToVehicle vehicles={vehicleLists} routes={routeLists} />
    </HeaderWrapper>
  );
};

export default AssignVehiclesPage;
