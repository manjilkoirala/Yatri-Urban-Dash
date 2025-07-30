import React from "react";
import { DataTable } from "../dataTable";
import { PolicyColumns } from "./policyTable/policiesColumn";

const PolicyComp = ({
  policies,
  pageIndex,
  pageSize,
  onPageChange,
  onPageSizeChange,
  totalItems,
  pageCount,
  setSearchQuery,
}: any) => {
  return (
    <>
      <DataTable
        columns={PolicyColumns}
        data={policies}
        pageIndex={pageIndex}
        pageSize={pageSize}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
        totalItems={totalItems}
        pageCount={pageCount}
        setSearchQuery={setSearchQuery}
        searchPlaceHolder="Search by title..."
      />
    </>
  );
};

export default PolicyComp;
