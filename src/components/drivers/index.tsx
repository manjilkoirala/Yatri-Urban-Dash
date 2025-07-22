import React from "react";
import { DataTable } from "../dataTable";
import { driverColumns } from "./table/driverColumn";

const DriversComponent = ({ driver }: any) => {
  console.log("Drivers data:", driver);
  return <DataTable columns={driverColumns} data={driver} />;
};

export default DriversComponent;
