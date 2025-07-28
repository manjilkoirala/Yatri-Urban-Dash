"use client";

import AssignDriverToVehicle from "@/components/assignDrivers";
import HeaderWrapper from "@/components/headerWrapper";
import { Owner } from "@/interfaces/owners";
import { Vehicle } from "@/interfaces/vehicles";
import { getDrivers, getVehicles } from "@/lib/api/api";
import { useEffect, useState } from "react";

const AssignDriversPage = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [drivers, setDrivers] = useState<Owner[]>([]);

  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const driverRes = await getDrivers();
        setDrivers(driverRes?.data?.items ?? []);
      } catch (error) {
        setDrivers([]);
        console.error("Failed to fetch drivers:", error);
      }
    };

    fetchDrivers();
  }, []);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const vehicleRes = await getVehicles();
        setVehicles(vehicleRes?.data?.items ?? []);
      } catch (error) {
        setVehicles([]);
        console.error("Failed to fetch vehicles:", error);
      }
    };

    fetchVehicles();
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
