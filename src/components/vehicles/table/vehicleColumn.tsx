"use client";

import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { Eye, Pencil } from "lucide-react";
import { hasAccess } from "@/lib/utils/permissions/selector";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";

export type Vehicle = {
  id: number;
  chassisNumber: string;
  registrationNumber: string;
  ownerId: number | null;
  driverId: number | null;
  createdAt: string;
};

export const getVehicleColumns = (): ColumnDef<Vehicle>[] => {
  const columns: ColumnDef<Vehicle>[] = [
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
      cell: ({ row }) => row.getValue("ownerId") ?? "—",
    },
    {
      accessorKey: "driverId",
      header: "Driver ID",
      cell: ({ row }) => row.getValue("driverId") ?? "—",
    },
    {
      accessorKey: "createdAt",
      header: "Created",
      cell: ({ row }) => {
        const date = new Date(row.getValue("createdAt") as string);
        return date.toLocaleDateString();
      },
    },
  ];

  if (hasAccess(Resource.vehicle, Action.read)) {
    columns.push({
      header: "Actions",
      cell: ({ row }) => {
        const { id } = row.original;
        return (
          <Link href={`/vehicles/${id}`}>
            <button
              className="flex items-center gap-1 hover:text-blue-600 transition-colors"
              aria-label="View Vehicle"
            >
              <Eye size={16} /> View
            </button>
          </Link>
        );
      },
    });
  }

  if (hasAccess(Resource.vehicle, Action.update)) {
    columns.push({
      id: "edit",
      header: "Edit",
      cell: ({ row }) => {
        const vehicle = row.original;
        return (
          <Link href={`/vehicles/${vehicle.id}/edit`}>
            <button
              className="flex items-center gap-1 text-sm hover:text-blue-600 transition-colors"
              aria-label="Edit Vehicle"
            >
              <Pencil size={16} /> Edit
            </button>
          </Link>
        );
      },
    });
  }

  return columns;
};
