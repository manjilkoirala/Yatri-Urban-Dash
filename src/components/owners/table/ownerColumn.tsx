"use client";

import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { Eye } from "lucide-react";

export type Owner = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  bankName: string;
  createdAt: string;
};

export const ownerColumns: ColumnDef<Owner>[] = [
  {
    accessorKey: "id",
    header: "Owner ID",
  },
  {
    header: "Name",
    cell: ({ row }) => {
      const firstName = row.original.firstName;
      const lastName = row.original.lastName;
      return `${firstName} ${lastName}`;
    },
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
  {
    header: "Actions",
    cell: ({ row }) => {
      const { id, firstName } = row.original;
      return (
        <Link href={`/owners/${id}?name=${firstName}`}>
          <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
            <Eye size={16} /> View
          </button>
        </Link>
      );
    },
  },
];
