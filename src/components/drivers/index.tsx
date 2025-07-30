import React from "react";
import { DataTable } from "../dataTable";
import { driverColumns } from "./table/driverColumn";

const DriversComponent = ({
  driver,
  pageIndex,
  pageSize,
  onPageChange,
  onPageSizeChange,
  totalItems,
  pageCount,
  setSearchQuery,
}: any) => {
  console.log("Drivers data:", driver);
  return (
    <DataTable
      columns={driverColumns}
      data={driver}
      pageIndex={pageIndex}
      pageSize={pageSize}
      onPageChange={onPageChange}
      onPageSizeChange={onPageSizeChange}
      totalItems={totalItems}
      pageCount={pageCount}
      setSearchQuery={setSearchQuery}
      searchPlaceHolder="Search by name..."
    />
  );
};

export default DriversComponent;
