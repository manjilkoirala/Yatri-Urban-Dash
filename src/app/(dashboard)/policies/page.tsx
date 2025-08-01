"use client";
import HeaderWrapper from "@/components/headerWrapper";
import PolicyComp from "@/components/ploicies";
import { Spinner } from "@/components/spinLoader";
import { usePagination } from "@/hooks/custom-pagination";
import { getPolicies } from "@/lib/api/api";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess } from "@/lib/utils/permissions/selector";
import React, { useEffect, useState } from "react";

const PolicyPage = () => {
  const {
    items: policies,
    pageIndex,
    pageSize,
    totalItems,
    isLoading,
    pageCount,
    fetchData,
    handlePageChange,
    handlePageSizeChange,
  } = usePagination();

  const canCreatePolicies = hasAccess(Resource.accessManagement, Action.create);

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchPolicies = async () => {
      await fetchData(getPolicies, { q: searchQuery });
    };

    fetchPolicies();
  }, [fetchData, searchQuery]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center mt-4">
        <Spinner size={"medium"} className="text-gray-500" />
      </div>
    );
  }

  return (
    <HeaderWrapper
      title={"Policies"}
      buttonTitle={canCreatePolicies ? "Add Policies" : undefined}
      link={canCreatePolicies ? "/policies/add-policy" : undefined}
    >
      <PolicyComp
        policies={policies}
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

export default PolicyPage;
