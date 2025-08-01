"use client";

import DriverVehicleList from "@/components/drivers/details";
import HeaderWrapper from "@/components/headerWrapper";
import { Spinner } from "@/components/spinLoader";
import { getDriverById } from "@/lib/api/api";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const DriverDetails = () => {
  const params = useParams();
  const driverId = params?.id as string;

  const [driverData, setDriverData] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!driverId) return;

    const fetchDriverLists = async () => {
      setLoading(true);
      try {
        const response = await getDriverById(driverId);
        console.log("res", response);
        setDriverData(response?.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
      return setLoading(false);
    };

    fetchDriverLists();
  }, [driverId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center mt-4">
        <Spinner size={"medium"} className="text-gray-500" />
      </div>
    );
  }

  if (!driverData || driverId !== driverData.id.toString()) {
    return (
      <div className="text-xl font-medium text-gray-500 flex justify-center items-center mt-6">
        No driver found with this Id.
      </div>
    );
  }

  return (
    <HeaderWrapper title="Driver Details">
      <DriverVehicleList drivers={[driverData]} />
    </HeaderWrapper>
  );
};

export default DriverDetails;
