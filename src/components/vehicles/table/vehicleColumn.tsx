"use client";

import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { Eye, Pencil } from "lucide-react";

export type Vehicle = {
  id: number;
  chassisNumber: string;
  registrationNumber: string;
  ownerId: number | null;
  driverId: number | null;
  createdAt: string;
};

export const vehicleColumns: ColumnDef<Vehicle>[] = [
  {
    accessorKey: "id",
    header: "Vehicle ID",
  },
  {
    accessorKey: "chassisNumber",
    header: "Chassis No.",
  },
  {
    accessorKey: "registrationNumber",
    header: "Registration No.",
  },
  {
    accessorKey: "ownerId",
    header: "Owner ID",
    cell: ({ row }) => {
      const ownerId = row.getValue("ownerId");
      return ownerId ?? "—";
    },
  },
  {
    accessorKey: "driverId",
    header: "Driver ID",
    cell: ({ row }) => {
      const driverId = row.getValue("driverId");
      return driverId ?? "—";
    },
  },
  {
    accessorKey: "createdAt",
    header: "Created",
    cell: ({ row }) => {
      const date = new Date(row.getValue("createdAt") as string);
      return date.toLocaleDateString();
    },
  },
  {
    header: "Actions",
    cell: ({ row }) => {
      const { id } = row.original;
      return (
        <Link href={`/vehicles/${id}`}>
          <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
            <Eye size={16} /> View
          </button>
        </Link>
      );
    },
  },
  {
    id: "edit",
    header: "Edit",
    cell: ({ row }) => {
      const vehicle = row.original;
      return (
        <Link href={`/vehicles/${vehicle.id}/edit`}>
          <button className="flex items-center gap-1 text-sm hover:text-blue-600 transition-colors">
            <Pencil size={16} /> Edit
          </button>
        </Link>
      );
    },
  },
];
