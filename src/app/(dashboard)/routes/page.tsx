"use client";

import HeaderWrapper from "@/components/headerWrapper";
import RoutesComponent from "@/components/routes";
import { Spinner } from "@/components/spinLoader";
import { usePagination } from "@/hooks/custom-pagination";
import { getRoutes } from "@/lib/api/api";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess } from "@/lib/utils/permissions/selector";
import { useEffect, useState } from "react";

const Routes = () => {
  const {
    items: routes,
    pageIndex,
    pageSize,
    totalItems,
    isLoading,
    pageCount,
    fetchData,
    handlePageChange,
    handlePageSizeChange,
  } = usePagination();

  const canCreateRoutes = hasAccess(Resource.routes, Action.create);

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchRoutes = async () => {
      await fetchData(getRoutes, { q: searchQuery });
    };

    fetchRoutes();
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
      title="Routes"
      buttonTitle={canCreateRoutes ? "Add Route" : undefined}
      link={canCreateRoutes ? "/routes/add-route" : undefined}
    >
      <RoutesComponent
        routes={routes}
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

export default Routes;
