import { DataTable } from "@/components/dataTable";
import React, { useEffect, useState } from "react";
import { getTripColumns, Trip } from "./table/tripColumn";
import { usePagination } from "@/hooks/custom-pagination";
import { getVehicleTrips } from "@/lib/api/api";
import { Spinner } from "@/components/spinLoader";

const VehicleTripsComponent = ({ param, paramName }: any) => {
  const [searchQuery, setSearchQuery] = useState("");
  const tripColumns = getTripColumns();

  const {
    items: tripsData,
    pageIndex,
    pageSize,
    totalItems,
    isLoading,
    pageCount,
    fetchData,
    handlePageChange,
    handlePageSizeChange,
  } = usePagination<Trip>();

  useEffect(() => {
    const fetchVehicles = async () => {
      await fetchData(getVehicleTrips, {
        [paramName]: param,
        q: searchQuery,
      });
    };

    fetchVehicles();
  }, [fetchData, param, paramName, searchQuery]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center mt-4">
        <Spinner size="medium" className="text-gray-500" />
      </div>
    );
  }

  console.log("TripData", tripsData);

  return (
    <DataTable<Trip, unknown>
      columns={tripColumns}
      data={tripsData}
      pageIndex={pageIndex}
      pageSize={pageSize}
      onPageChange={handlePageChange}
      onPageSizeChange={handlePageSizeChange}
      totalItems={totalItems}
      pageCount={pageCount}
      setSearchQuery={setSearchQuery}
      searchPlaceHolder="Search Trips"
    />
  );
};

export default VehicleTripsComponent;
