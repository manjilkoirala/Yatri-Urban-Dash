"use client";

import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { Eye, Pencil } from "lucide-react";

export type Route = {
  id: number;
  name: string;
  stops: string;
  fareSummary: string;
  createdAt: string;
};

export const routeColumns: ColumnDef<Route>[] = [
  {
    accessorKey: "id",
    header: "Route ID",
  },
  {
    accessorKey: "name",
    header: "Route Name",
  },
  {
    accessorKey: "stops",
    header: "Stops",
    cell: ({ row }) => {
      const stops = row.getValue("stops") as string;
      return <span className="text-sm">{stops}</span>;
    },
  },
  {
    accessorKey: "fareSummary",
    header: "Fare Range",
    cell: ({ row }) => {
      const summary = row.getValue("fareSummary") as string;
      return <span className="text-sm">{summary}</span>;
    },
  },
  {
    accessorKey: "createdAt",
    header: "Created At",
    cell: ({ row }) => {
      const date = new Date(row.getValue("createdAt") as string);
      return <span className="text-sm">{date.toLocaleDateString()}</span>;
    },
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const route = row.original;
      return (
        <Link href={`/routes/${route.id}?name=${route.name}`}>
          <button className="flex items-center gap-1 text-sm hover:text-blue-600 transition-colors">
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
      const route = row.original;
      return (
        <Link href={`/routes/${route.id}/edit`}>
          <button className="flex items-center gap-1 text-sm hover:text-blue-600 transition-colors">
            <Pencil size={16} /> Edit
          </button>
        </Link>
      );
    },
  },
];
