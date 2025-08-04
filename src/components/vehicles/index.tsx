import React from "react";
import { DataTable } from "../dataTable";
import { getVehicleColumns } from "./table/vehicleColumn";

const VehiclesComponent = ({
  vehicles,
  pageIndex,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageCount,
  totalItems,
  setSearchQuery,
}: any) => {
  const vehicleColumns = getVehicleColumns();
  return (
    <>
      <DataTable
        columns={vehicleColumns}
        data={vehicles}
        pageIndex={pageIndex}
        pageSize={pageSize}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
        totalItems={totalItems}
        pageCount={pageCount}
        setSearchQuery={setSearchQuery}
        searchPlaceHolder="Search vehicles..."
      />
    </>
  );
};

export default VehiclesComponent;
