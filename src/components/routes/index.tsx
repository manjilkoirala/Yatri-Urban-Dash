import React from "react";
import { DataTable } from "../dataTable";
import { getRouteColumns } from "./table/routeColumn";

const RoutesComponent = ({
  routes,
  pageIndex,
  pageSize,
  onPageChange,
  onPageSizeChange,
  totalItems,
  pageCount,
  setSearchQuery,
}: any) => {
  const routeData = routes.map((route: any) => {
    const stopNames = route.stops.map((s: any) => s.name).join(", ");
    const flatFares = route.fares.flat().filter((f: any) => f > 0);
    const minFare = Math.min(...flatFares);
    const maxFare = Math.max(...flatFares);

    return {
      id: route.id,
      name: route.name,
      stops: stopNames,
      fareSummary: `Rs. ${minFare} - Rs. ${maxFare}`,
      createdAt: route.createdAt,
    };
  });

  const routeColumns = getRouteColumns();

  return (
    <DataTable
      columns={routeColumns}
      data={routeData}
      pageIndex={pageIndex}
      pageSize={pageSize}
      onPageChange={onPageChange}
      onPageSizeChange={onPageSizeChange}
      totalItems={totalItems}
      pageCount={pageCount}
      setSearchQuery={setSearchQuery}
      searchPlaceHolder="Search by name...."
    />
  );
};

export default RoutesComponent;
