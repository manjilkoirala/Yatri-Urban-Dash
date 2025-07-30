"use client";
import NotFound from "@/app/not-found";
import HeaderWrapper from "@/components/headerWrapper";
import OwnersComponent from "@/components/owners";
import { Spinner } from "@/components/spinLoader";
import { usePagination } from "@/hooks/custom-pagination";
import { getOwners } from "@/lib/api/api";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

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

  const accessRules = useSelector(selectAccessRules);
  const canViewOwners = hasAccess(accessRules, Resource.owner, Action.read);
  const canCreateOwners = hasAccess(accessRules, Resource.owner, Action.create);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchOwners = async () => {
      if (canViewOwners) {
        await fetchData(getOwners, { q: searchQuery });
      }
    };

    fetchOwners();
  }, [fetchData, searchQuery, canViewOwners]);

  if (!canViewOwners) {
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
      title="Owners"
      buttonTitle={canCreateOwners ? "Add Owner" : undefined}
      link={canCreateOwners ? "/owners/add-owner" : undefined}
    >
      <OwnersComponent
        owners={owners}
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

export default Owners;
