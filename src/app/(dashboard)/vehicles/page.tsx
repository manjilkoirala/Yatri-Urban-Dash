"use client";
import HeaderWrapper from "@/components/headerWrapper";
import { Spinner } from "@/components/spinLoader";
import VehiclesComponent from "@/components/vehicles";
import { usePagination } from "@/hooks/custom-pagination";
import { getVehicles } from "@/lib/api/api";
import React, { useEffect, useState } from "react";

const Vehicles = () => {
  const [setSearchQuery] = useState("");
  const {
    items: vehicles,
    pageIndex,
    pageSize,
    totalItems,
    isLoading,
    pageCount,
    fetchData,
    handlePageChange,
    handlePageSizeChange,
  } = usePagination();

  useEffect(() => {
    const fetchVehicles = async () => {
      await fetchData(getVehicles);
    };

    fetchVehicles();
  }, [fetchData]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center mt-4">
        <Spinner size={"medium"} className="text-gray-500" />
      </div>
    );
  }

  return (
    <HeaderWrapper
      title="Vehicles"
      buttonTitle="Add Vehicle"
      link="/vehicles/add-vehicle"
    >
      <VehiclesComponent
        vehicles={vehicles}
        pageIndex={pageIndex}
        pageSize={pageSize}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
        totalItems={totalItems}
        pageCount={pageCount}
        setSearchQuery={setSearchQuery}
      />
    </HeaderWrapper>
  );
};

export default Vehicles;
