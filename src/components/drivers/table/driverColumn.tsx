"use client";

import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { Eye, Pencil } from "lucide-react";
import { hasAccess } from "@/lib/utils/permissions/selector";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";

export type Driver = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  licenseNumber: string;
  createdAt: string;
};

export const getDriverColumns = (): ColumnDef<Driver>[] => {
  const columns: ColumnDef<Driver>[] = [
    {
      accessorKey: "id",
      header: "Driver ID",
    },
    {
      header: "Name",
      cell: ({ row }) => `${row.original.firstName} ${row.original.lastName}`,
    },
    {
      accessorKey: "licenseNumber",
      header: "License No.",
    },
    {
      accessorKey: "phoneNumber",
      header: "Phone",
    },
    {
      accessorKey: "email",
      header: "Email",
    },
    {
      accessorKey: "createdAt",
      header: "Joined",
      cell: ({ row }) => {
        const date = new Date(row.getValue("createdAt") as string);
        return date.toLocaleDateString();
      },
    },
  ];

  // Conditionally add "View" column if user has read access
  if (hasAccess(Resource.driver, Action.read)) {
    columns.push({
      header: "Actions",
      cell: ({ row }) => {
        const { id, firstName } = row.original;
        return (
          <Link href={`/drivers/${id}?name=${firstName}`}>
            <button
              className="flex items-center gap-1 hover:text-blue-600 transition-colors"
              aria-label="View Driver"
            >
              <Eye size={16} /> View
            </button>
          </Link>
        );
      },
    });
  }

  // Conditionally add "Edit" column if user has update access
  if (hasAccess(Resource.driver, Action.update)) {
    columns.push({
      id: "edit",
      header: "Edit",
      cell: ({ row }) => {
        const driver = row.original;
        return (
          <Link href={`/drivers/${driver.id}/edit`}>
            <button
              className="flex items-center gap-1 text-sm hover:text-blue-600 transition-colors"
              aria-label="Edit Driver"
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
