"use client";
import NotFound from "@/app/not-found";
import HeaderWrapper from "@/components/headerWrapper";
import { Spinner } from "@/components/spinLoader";
import VehiclesComponent from "@/components/vehicles";
import { usePagination } from "@/hooks/custom-pagination";
import { getVehicles } from "@/lib/api/api";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const Vehicles = () => {
  const accessRules = useSelector(selectAccessRules);
  const canViewVehicles = hasAccess(accessRules, Resource.vehicle, Action.read);
  const canCreateVehicles = hasAccess(
    accessRules,
    Resource.vehicle,
    Action.create,
  );
  const [searchQuery, setSearchQuery] = useState("");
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
      if (canViewVehicles) {
        await fetchData(getVehicles, { q: searchQuery });
      }
    };

    fetchVehicles();
  }, [fetchData, canViewVehicles, searchQuery]);

  if (!canViewVehicles) {
    return NotFound();
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center mt-4">
        <Spinner size={"medium"} className="text-gray-500" />
      </div>
    );
  }

  console.log("Vehicles State:", vehicles);
  return (
    <HeaderWrapper
      title="Vehicles"
      buttonTitle={canCreateVehicles ? "Add Vehicle" : undefined}
      link={canCreateVehicles ? "/vehicles/add-vehicle" : undefined}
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
