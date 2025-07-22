"use client";
import HeaderWrapper from "@/components/headerWrapper";
import DriversComponent from "@/components/drivers";
import { useEffect, useState } from "react";
import { getDrivers } from "@/lib/api/api";

const Drivers = () => {
  const [driver, setDriver] = useState([]);

  useEffect(() => {
    const fetchOwners = async () => {
      try {
        const response = await getDrivers();
        setDriver(response);
      } catch (error) {
        console.error("Failed to fetch owners:", error);
      }
    };

    fetchOwners();
  }, []);

  return (
    <HeaderWrapper
      title="Drivers"
      buttonTitle="Add Driver"
      link="/drivers/add-driver"
    >
      <DriversComponent driver={driver} />
    </HeaderWrapper>
  );
};

export default Drivers;
