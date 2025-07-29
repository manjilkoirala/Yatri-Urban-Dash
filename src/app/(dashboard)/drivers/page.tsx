"use client";
import HeaderWrapper from "@/components/headerWrapper";
import DriversComponent from "@/components/drivers";
import { useEffect } from "react";
import { getDrivers } from "@/lib/api/api";
import { Spinner } from "@/components/spinLoader";
import { usePagination } from "@/hooks/custom-pagination";

const Drivers = () => {
  const {
    items: driver,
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
      await fetchData(getDrivers);
    };

    fetchVehicles();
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
      title="Drivers"
      buttonTitle="Add Driver"
      link="/drivers/add-driver"
    >
      <DriversComponent
        driver={driver}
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

export default Drivers;
