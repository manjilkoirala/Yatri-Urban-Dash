import React from "react";
import { DataTable } from "../dataTable";
import { getPolicyColumns } from "./policyTable/policiesColumn";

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
  const PolicyColumns = getPolicyColumns();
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
