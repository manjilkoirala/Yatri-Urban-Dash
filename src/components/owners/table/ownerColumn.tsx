"use client";

import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { Eye, Pencil } from "lucide-react";
import { hasAccess } from "@/lib/utils/permissions/selector";
import { Action } from "@/lib/utils/enums/actionEnum";
import { Resource } from "@/lib/utils/enums/resourceEnum";

export type Owner = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  bankName: string;
  createdAt: string;
};

export const getOwnerColumns = (): ColumnDef<Owner>[] => {
  const columns: ColumnDef<Owner>[] = [
    {
      accessorKey: "id",
      header: "Owner ID",
    },
    {
      header: "Name",
      cell: ({ row }) => `${row.original.firstName} ${row.original.lastName}`,
    },
    {
      accessorKey: "email",
      header: "Email",
    },
    {
      accessorKey: "phoneNumber",
      header: "Phone",
    },
    {
      accessorKey: "bankName",
      header: "Bank Name",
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

  if (hasAccess(Resource.owner, Action.read)) {
    columns.push({
      header: "Actions",
      cell: ({ row }) => {
        const { id, firstName } = row.original;
        return (
          <Link href={`/owners/${id}?name=${firstName}`}>
            <button
              className="flex items-center gap-1 hover:text-blue-600 transition-colors"
              aria-label="View Owner"
            >
              <Eye size={16} /> View
            </button>
          </Link>
        );
      },
    });
  }

  if (hasAccess(Resource.owner, Action.update)) {
    columns.push({
      id: "edit",
      header: "Edit",
      cell: ({ row }) => {
        const owner = row.original;
        return (
          <Link href={`/owners/${owner.id}/edit`}>
            <button
              className="flex items-center gap-1 text-sm hover:text-blue-600 transition-colors"
              aria-label="Edit Owner"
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
