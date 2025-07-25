import React from "react";
import { DataTable } from "../dataTable";
import { routeColumns } from "./table/routeColumn";

const RoutesComponent = ({ routes }: any) => {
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

  return <DataTable columns={routeColumns} data={routeData} />;
};

export default RoutesComponent;
