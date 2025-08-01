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
    <div>
      <DataTable
        columns={vehicleColumns}
        data={vehicles}
        totalItems={totalItems}
        pageIndex={pageIndex}
        pageSize={pageSize}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
        pageCount={pageCount}
        setSearchQuery={setSearchQuery}
        searchPlaceHolder="Search by chassis no....."
      />
    </div>
  );
};

export default VehiclesComponent;
