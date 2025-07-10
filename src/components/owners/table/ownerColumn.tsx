"use client";

import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { Eye } from "lucide-react";

export type Owner = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  is_verified: boolean;
  created_at: string;
};

export const ownerColumns: ColumnDef<Owner>[] = [
  {
    accessorKey: "id",
    header: "Owner ID",
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "email",
    header: "Email",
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
    accessorKey: "is_verified",
    header: "Verified",
    cell: ({ row }) => {
      const verified = row.getValue("is_verified") as boolean;
      return (
        <span
          className={`text-sm font-medium ${verified ? "text-green-600" : "text-yellow-600"}`}
        >
          {verified ? "Yes" : "No"}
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
        <Link href={`/owners/${id}?name=${name}`}>
          <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
            <Eye size={16} /> View
          </button>
        </Link>
      );
    },
  },
];
