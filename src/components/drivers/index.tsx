import React from "react";
import { DataTable } from "../dataTable";
import { Driver, driverColumns } from "./table/driverColumn";

export const driverData: Driver[] = [
  {
    id: "drv001",
    name: "Ramesh Thapa",
    license_number: "LN12345678",
    phone: "9801234567",
    address: "Kathmandu, Nepal",
    is_available: true,
    joined_at: "2023-01-10",
  },
  {
    id: "drv002",
    name: "Sita Lama",
    license_number: "LN87654321",
    phone: "9812345678",
    address: "Pokhara, Nepal",
    is_available: false,
    joined_at: "2022-11-25",
  },
  {
    id: "drv003",
    name: "Hari Magar",
    license_number: "LN99887766",
    phone: "9841122334",
    address: "Biratnagar, Nepal",
    is_available: true,
    joined_at: "2024-03-01",
  },
];

const DriversComponent = () => {
  return <DataTable columns={driverColumns} data={driverData} />;
};

export default DriversComponent;
