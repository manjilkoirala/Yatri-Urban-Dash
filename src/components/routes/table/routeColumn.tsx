"use client";

import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { Eye, Pencil } from "lucide-react";
import { hasAccess } from "@/lib/utils/permissions/selector";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";

export type Route = {
  id: number;
  name: string;
  stops: string;
  fareSummary: string;
  createdAt: string;
};

export const getRouteColumns = (): ColumnDef<Route>[] => {
  const columns: ColumnDef<Route>[] = [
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
  ];

  if (hasAccess(Resource.routes, Action.read)) {
    columns.push({
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const route = row.original;
        return (
          <Link href={`/routes/${route.id}?name=${route.name}`}>
            <button
              className="flex items-center gap-1 text-sm hover:text-blue-600 transition-colors"
              aria-label="View Route"
            >
              <Eye size={16} /> View
            </button>
          </Link>
        );
      },
    });
  }

  if (hasAccess(Resource.routes, Action.update)) {
    columns.push({
      id: "edit",
      header: "Edit",
      cell: ({ row }) => {
        const route = row.original;
        return (
          <Link href={`/routes/${route.id}/edit`}>
            <button
              className="flex items-center gap-1 text-sm hover:text-blue-600 transition-colors"
              aria-label="Edit Route"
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
