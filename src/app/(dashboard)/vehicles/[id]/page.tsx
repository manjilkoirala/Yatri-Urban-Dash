"use client";

import HeaderWrapper from "@/components/headerWrapper";

import { Spinner } from "@/components/spinLoader";
import VehicleDetailsComponent from "@/components/vehicles/details";
import { getVehicleById } from "@/lib/api/api"; // make sure this API exists
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const VehicleDetails = () => {
  const params = useParams();
  const vehicleId = params?.id as string;

  const [vehicleData, setVehicleData] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!vehicleId) return;

    const fetchVehicleDetails = async () => {
      setLoading(true);
      try {
        const response = await getVehicleById(vehicleId);
        console.log("res", response);
        setVehicleData(response?.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicleDetails();
  }, [vehicleId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center mt-4">
        <Spinner size={"medium"} className="text-gray-500" />
      </div>
    );
  }

  if (!vehicleData || vehicleData?.id?.toString() !== vehicleId) {
    return (
      <div className="text-xl font-medium text-gray-500 flex justify-center items-center mt-6">
        No vehicle found with this Id.
      </div>
    );
  }

  return (
    <HeaderWrapper title="Vehicle Details">
      <VehicleDetailsComponent vehicle={vehicleData} />
    </HeaderWrapper>
  );
};

export default VehicleDetails;
