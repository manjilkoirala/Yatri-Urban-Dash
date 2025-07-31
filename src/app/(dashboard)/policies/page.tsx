"use client";
import HeaderWrapper from "@/components/headerWrapper";
import PolicyComp from "@/components/ploicies";
import { Spinner } from "@/components/spinLoader";
import { usePagination } from "@/hooks/custom-pagination";
import { getPolicies } from "@/lib/api/api";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { notFound } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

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

  const accessRules = useSelector(selectAccessRules);
  const canViewPolicies = hasAccess(
    accessRules,
    Resource.accessManagement,
    Action.read,
  );
  const canCreatePolicies = hasAccess(
    accessRules,
    Resource.accessManagement,
    Action.create,
  );

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchPolicies = async () => {
      if (canViewPolicies) {
        await fetchData(getPolicies, { q: searchQuery });
      }
    };

    fetchPolicies();
  }, [fetchData, canViewPolicies, searchQuery]);

  if (!canViewPolicies) {
    return notFound();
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
      title={"Policies"}
      buttonTitle={canCreatePolicies ? "Add Policies" : undefined}
      link={canCreatePolicies ? "/policies/create" : undefined}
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
