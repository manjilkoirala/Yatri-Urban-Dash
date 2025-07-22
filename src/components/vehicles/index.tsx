import React from "react";
import { DataTable } from "../dataTable";
import { vehicleColumns } from "./table/vehicleColumn";

const VehiclesComponent = ({ vehicles }: any) => {
  console.log("Vehicle Data:", vehicles);
  return (
    <div>
      <DataTable columns={vehicleColumns} data={vehicles} />
    </div>
  );
};

export default VehiclesComponent;
