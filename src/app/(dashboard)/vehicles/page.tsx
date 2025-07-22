"use client";
import HeaderWrapper from "@/components/headerWrapper";
import VehiclesComponent from "@/components/vehicles";
import { getVehicles } from "@/lib/api/api";
import React, { useEffect, useState } from "react";

const Vehicles = () => {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await getVehicles();
        setVehicles(response);
        console.log("Fetched Vehicles:", response);
      } catch (error) {
        setVehicles([]);
        console.error("Failed to fetch vehicles:", error);
      }
    };

    fetchVehicles();
  }, []);
  console.log("Vehicles State:", vehicles);
  return (
    <HeaderWrapper
      title="Vehicles"
      buttonTitle="Add Vehicle"
      link="/vehicles/add-vehicle"
    >
      <VehiclesComponent vehicles={vehicles} />
    </HeaderWrapper>
  );
};

export default Vehicles;
