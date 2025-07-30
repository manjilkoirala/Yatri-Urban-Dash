import React from "react";
import { DataTable } from "../dataTable";
import { ownerColumns } from "./table/ownerColumn";

const OwnersComponent = ({
  owners,
  pageIndex,
  pageSize,
  onPageChange,
  onPageSizeChange,
  totalItems,
  pageCount,
  setSearchQuery,
}: any) => {
  console.log("Owners data:", owners);
  return (
    <DataTable
      columns={ownerColumns}
      data={owners}
      totalItems={totalItems}
      pageIndex={pageIndex}
      pageSize={pageSize}
      onPageChange={onPageChange}
      onPageSizeChange={onPageSizeChange}
      pageCount={pageCount}
      setSearchQuery={setSearchQuery}
      searchPlaceHolder="Search by name..."
    />
  );
};

export default OwnersComponent;
