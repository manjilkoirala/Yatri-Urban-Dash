"use client";

import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { Eye } from "lucide-react";

export type Driver = {
  id: string;
  name: string;
  license_number: string;
  phone: string;
  address: string;
  is_available: boolean;
  joined_at: string;
};

export const driverColumns: ColumnDef<Driver>[] = [
  {
    accessorKey: "id",
    header: "Driver ID",
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "license_number",
    header: "License No.",
  },
  {
    accessorKey: "phone",
    header: "Phone",
  },
  {
    accessorKey: "address",
    header: "Address",
  },
  {
    accessorKey: "is_available",
    header: "Availability",
    cell: ({ row }) => {
      const available = row.getValue("is_available") as boolean;
      return (
        <span
          className={`text-sm font-medium ${available ? "text-green-600" : "text-red-500"}`}
        >
          {available ? "Available" : "Unavailable"}
        </span>
      );
    },
  },
  {
    accessorKey: "joined_at",
    header: "Joined",
    cell: ({ row }) => {
      const date = new Date(row.getValue("joined_at") as string);
      return date.toLocaleDateString();
    },
  },
  {
    accessorKey: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const { id, name } = row.original;
      return (
        <Link href={`/drivers/${id}?name=${name}`}>
          <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
            <Eye size={16} /> View
          </button>
        </Link>
      );
    },
  },
];
