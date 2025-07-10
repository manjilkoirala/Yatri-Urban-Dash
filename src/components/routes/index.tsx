import React from "react";
import { DataTable } from "../dataTable";
import { Route, routeColumns } from "./table/routeColumn";

export const routeData: Route[] = [
  {
    id: "route001",
    name: "Kathmandu to Pokhara",
    origin: "Kathmandu",
    destination: "Pokhara",
    distance_km: 200,
    is_active: true,
    created_at: "2024-01-01",
  },
  {
    id: "route002",
    name: "Biratnagar to Janakpur",
    origin: "Biratnagar",
    destination: "Janakpur",
    distance_km: 150,
    is_active: false,
    created_at: "2023-11-15",
  },
  {
    id: "route003",
    name: "Butwal to Nepalgunj",
    origin: "Butwal",
    destination: "Nepalgunj",
    distance_km: 220,
    is_active: true,
    created_at: "2024-03-05",
  },
];

const RoutesComponent = () => {
  return <DataTable columns={routeColumns} data={routeData} />;
};

export default RoutesComponent;
