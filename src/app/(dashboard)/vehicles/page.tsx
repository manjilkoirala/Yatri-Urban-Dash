"use client";
import HeaderWrapper from "@/components/headerWrapper";
import { Spinner } from "@/components/spinLoader";
import VehiclesComponent from "@/components/vehicles";
import { getVehicles } from "@/lib/api/api";
// import { Action } from "@/lib/utils/enums/actionEnum";
// import { Resource } from "@/lib/utils/enums/resourceEnum";
// import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
// import { notFound } from "next/navigation";
import React, { useEffect, useState } from "react";
// import { useSelector } from "react-redux";

const Vehicles = () => {
  // const accessRules = useSelector(selectAccessRules);
  // const canViewVehicles = hasAccess(accessRules, Resource.vehicle, [
  //   Action.read,
  // ]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchVehicles = async () => {
      setLoading(true);
      try {
        const response = await getVehicles();
        setVehicles(response?.data?.items);
        console.log("Fetched Vehicles:", response);
      } catch (error) {
        setVehicles([]);
        console.error("Failed to fetch vehicles:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center mt-4">
        <Spinner size={"medium"} className="text-gray-500" />
      </div>
    );
  }

  // if (!canViewVehicles) {
  //   return notFound();
  // }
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
