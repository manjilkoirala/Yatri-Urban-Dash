"use client";
import HeaderWrapper from "@/components/headerWrapper";
import RoutesComponent from "@/components/routes";
import { Spinner } from "@/components/spinLoader";
import { usePagination } from "@/hooks/custom-pagination";
import { getRoutes } from "@/lib/api/api";
import { useEffect } from "react";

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

  useEffect(() => {
    const fetchRoutes = async () => {
      await fetchData(getRoutes);
    };

    fetchRoutes();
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
      title="Routes"
      buttonTitle="Add Route"
      link="/routes/add-route"
    >
      <RoutesComponent
        routes={routes}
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

export default Routes;
