"use client";
import NotFound from "@/app/not-found";
import HeaderWrapper from "@/components/headerWrapper";
import RoutesComponent from "@/components/routes";
import { Spinner } from "@/components/spinLoader";
import { usePagination } from "@/hooks/custom-pagination";
import { getRoutes } from "@/lib/api/api";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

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

  const accessRules = useSelector(selectAccessRules);
  const canViewRoutes = hasAccess(accessRules, Resource.routes, Action.read);
  const canCreateRoutes = hasAccess(
    accessRules,
    Resource.routes,
    Action.create,
  );

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchRoutes = async () => {
      if (canViewRoutes) {
        await fetchData(getRoutes, { q: searchQuery });
      }
    };

    fetchRoutes();
  }, [fetchData, canViewRoutes, searchQuery]);

  if (!canViewRoutes) {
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
