"use client";

import AssignDriverToVehicle from "@/components/assignDrivers";
import HeaderWrapper from "@/components/headerWrapper";
import { Driver } from "@/interfaces/drivers";
import { Vehicle } from "@/interfaces/vehicles";
import { getDrivers, getVehicles } from "@/lib/api/api";

import { useEffect, useState } from "react";

const AssignDriversPage = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);

  useEffect(() => {
    const fetchData = async () => {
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
    };

    fetchData();
  }, []);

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
