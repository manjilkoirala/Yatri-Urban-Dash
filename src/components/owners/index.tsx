import React from "react";
import { DataTable } from "../dataTable";
import { ownerColumns } from "./table/ownerColumn";

const OwnersComponent = ({ owners }: any) => {
  console.log("Owners data:", owners);
  return <DataTable columns={ownerColumns} data={owners} />;
};

export default OwnersComponent;
