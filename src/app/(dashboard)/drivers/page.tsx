"use client";
import HeaderWrapper from "@/components/headerWrapper";
import DriversComponent from "@/components/drivers";
import { useEffect, useState } from "react";
import { getDrivers } from "@/lib/api/api";
import { Spinner } from "@/components/spinLoader";

const Drivers = () => {
  const [driver, setDriver] = useState([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchOwners = async () => {
      try {
        const response = await getDrivers();
        setDriver(response?.data?.items);
      } catch (error) {
        console.error("Failed to fetch owners:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOwners();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center mt-4">
        <Spinner size={"medium"} className="text-gray-500" />
      </div>
    );
  }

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
