"use client";

import { ColumnDef } from "@tanstack/react-table";

import Link from "next/link";
import { Eye } from "lucide-react";

export type Route = {
  id: string;
  name: string;
  origin: string;
  destination: string;
  distance_km: number;
  is_active: boolean;
  created_at: string;
};

export const routeColumns: ColumnDef<Route>[] = [
  {
    accessorKey: "id",
    header: "Route ID",
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "origin",
    header: "Origin",
  },
  {
    accessorKey: "destination",
    header: "Destination",
  },
  {
    accessorKey: "distance_km",
    header: "Distance (km)",
  },
  {
    accessorKey: "is_active",
    header: "Status",
    cell: ({ row }) => {
      const active = row.getValue("is_active") as boolean;
      return (
        <span
          className={`text-sm font-medium ${active ? "text-green-600" : "text-red-500"}`}
        >
          {active ? "Active" : "Inactive"}
        </span>
      );
    },
  },
  {
    accessorKey: "created_at",
    header: "Created",
    cell: ({ row }) => {
      const date = new Date(row.getValue("created_at") as string);
      return date.toLocaleDateString();
    },
  },
  {
    accessorKey: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const { id, name } = row.original;
      return (
        <Link href={`/routes/${id}?name=${name}`}>
          <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
            <Eye size={16} /> View
          </button>
        </Link>
      );
    },
  },
];
