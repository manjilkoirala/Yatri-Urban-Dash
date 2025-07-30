"use client";

import AssignDriverToVehicle from "@/components/assignDrivers";
import HeaderWrapper from "@/components/headerWrapper";
import { Owner } from "@/interfaces/owners";
import { Vehicle } from "@/interfaces/vehicles";
import { getDrivers, getVehicles } from "@/lib/api/api";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { notFound } from "next/navigation";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const AssignDriversPage = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [drivers, setDrivers] = useState<Owner[]>([]);

  const accessRules = useSelector(selectAccessRules);
  const canAssignDrivers = hasAccess(
    accessRules,
    Resource.driver,
    Action.assign,
  );

  useEffect(() => {
    const fetchData = async () => {
      if (canAssignDrivers) {
        try {
          const [driverRes, vehicleRes] = await Promise.all([
            getDrivers(),
            getVehicles(),
          ]);

          setDrivers(driverRes?.data?.items ?? []);
          setVehicles(vehicleRes?.data?.items ?? []);
        } catch (error) {
          setDrivers([]);
          setVehicles([]);
          console.error("Failed to fetch drivers or vehicles:", error);
        }
      }
    };

    fetchData();
  }, [canAssignDrivers]);

  if (!canAssignDrivers) {
    return notFound();
  }

  return (
    <HeaderWrapper title="Driver Assignment">
      {drivers.length > 0 && vehicles.length > 0 ? (
        <AssignDriverToVehicle drivers={drivers} vehicles={vehicles} />
      ) : (
        <div className="flex justify-center items-center mt-4">
          <p className="text-gray-500">No drivers or vehicles available.</p>
        </div>
      )}
    </HeaderWrapper>
  );
};

export default AssignDriversPage;
