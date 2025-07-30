"use client";
import HeaderWrapper from "@/components/headerWrapper";
import DriversComponent from "@/components/drivers";
import { useEffect, useState } from "react";
import { getDrivers } from "@/lib/api/api";
import { Spinner } from "@/components/spinLoader";
import { useSelector } from "react-redux";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { Action } from "@/lib/utils/enums/actionEnum";
import { usePagination } from "@/hooks/custom-pagination";
import NotFound from "@/app/not-found";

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

  const accessRules = useSelector(selectAccessRules);
  const canViewDrivers = hasAccess(accessRules, Resource.driver, Action.read);
  const canCreateDrivers = hasAccess(
    accessRules,
    Resource.driver,
    Action.create,
  );

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchVehicles = async () => {
      if (canViewDrivers) {
        await fetchData(getDrivers, { q: searchQuery });
      }
    };

    fetchVehicles();
  }, [fetchData, canViewDrivers, searchQuery]);

  if (!canViewDrivers) {
    return NotFound();
  }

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
      buttonTitle={canCreateDrivers ? "Add Driver" : undefined}
      link={canCreateDrivers ? "/drivers/add-driver" : undefined}
    >
      <DriversComponent
        driver={driver}
        pageIndex={pageIndex}
        pageSize={pageSize}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
        totalItems={totalItems}
        pageCount={pageCount}
        setSearchQuery={setSearchQuery}
      />
    </HeaderWrapper>
  );
};

export default Drivers;
