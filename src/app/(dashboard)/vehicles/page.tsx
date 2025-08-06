"use client";

import HeaderWrapper from "@/components/headerWrapper";
import { Spinner } from "@/components/spinLoader";
import VehiclesComponent from "@/components/vehicles";
import { usePagination } from "@/hooks/custom-pagination";
import { getVehicles } from "@/lib/api/api";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess } from "@/lib/utils/permissions/selector";
import React, { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import VehicleTripsComponent from "@/components/vehicles/details/vehicleTripsComponent";

const Vehicles = () => {
  const canCreateVehicles = hasAccess(Resource.vehicle, Action.create);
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
      await fetchData(getVehicles, { q: searchQuery });
    };

    fetchVehicles();
  }, [fetchData, searchQuery]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center mt-4">
        <Spinner size="medium" className="text-gray-500" />
      </div>
    );
  }

  return (
    <HeaderWrapper
      title="Vehicles"
      buttonTitle={canCreateVehicles ? "Add Vehicle" : undefined}
      link={canCreateVehicles ? "/vehicles/add-vehicle" : undefined}
    >
      <Tabs defaultValue="list" className="w-full mt-6">
        <TabsList
          className="flex flex-wrap w-full bg-[#F9F9FB] border-[0.6px] border-[#D5D5D5]"
          style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}
        >
          <TabsTrigger
            value="list"
            className="flex-1 py-6 text-base font-medium text-gray-800 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary border-r-[0.6px] border-[#D5D5D5]"
          >
            Vehicles List
          </TabsTrigger>
          <TabsTrigger
            value="reports"
            className="flex-1 py-6 text-base font-medium text-gray-800 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary"
          >
            Trips List
          </TabsTrigger>
        </TabsList>

        <TabsContent value="list">
          <div className="pt-4">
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
          </div>
        </TabsContent>

        <TabsContent value="reports">
          <div className="pt-4 text-gray-600">
            <VehicleTripsComponent paramName="vehicleId" />
          </div>
        </TabsContent>
      </Tabs>
    </HeaderWrapper>
  );
};

export default Vehicles;
