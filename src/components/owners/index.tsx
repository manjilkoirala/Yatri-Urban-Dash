import React from "react";
import { DataTable } from "../dataTable";
import { Owner, ownerColumns } from "./table/ownerColumn";

export const ownerData: Owner[] = [
  {
    id: "own001",
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "9876543210",
    address: "Kathmandu, Nepal",
    is_verified: true,
    created_at: "2024-01-10",
  },
  {
    id: "own002",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    phone: "9812345678",
    address: "Lalitpur, Nepal",
    is_verified: false,
    created_at: "2023-12-22",
  },
  {
    id: "own003",
    name: "Ram Shrestha",
    email: "ram.shrestha@example.com",
    phone: "9801122334",
    address: "Pokhara, Nepal",
    is_verified: true,
    created_at: "2024-05-15",
  },
];

const OwnersComponent = () => {
  return <DataTable columns={ownerColumns} data={ownerData} />;
};

export default OwnersComponent;
