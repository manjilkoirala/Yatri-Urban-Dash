"use client";
import HeaderWrapper from "@/components/headerWrapper";
import OwnersComponent from "@/components/owners";
import { Spinner } from "@/components/spinLoader";
import { usePagination } from "@/hooks/custom-pagination";
import { getOwners } from "@/lib/api/api";
import { useEffect } from "react";

const Owners = () => {
  const {
    items: owners,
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
    const fetchOwners = async () => {
      await fetchData(getOwners);
    };

    fetchOwners();
  }, [fetchData]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center mt-4">
        <Spinner size={"medium"} className="text-gray-500" />
      </div>
    );
  }

  return (
    <HeaderWrapper
      title="Owners"
      buttonTitle="Add Owner"
      link="/owners/add-owner"
    >
      <OwnersComponent
        owners={owners}
        pageIndex={pageIndex}
        pageSize={pageSize}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
        totalItems={totalItems}
        pageCount={pageCount}
      />
    </HeaderWrapper>
  );
};

export default Owners;
