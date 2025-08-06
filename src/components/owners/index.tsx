import React from "react";
import { DataTable } from "../dataTable";
import { getOwnerColumns } from "./table/ownerColumn";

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
  const ownerColumns = getOwnerColumns();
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
