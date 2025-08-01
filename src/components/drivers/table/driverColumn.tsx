"use client";

import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { Eye, Pencil } from "lucide-react";

export type Driver = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  licenseNumber: string;
  createdAt: string;
};

export const driverColumns: ColumnDef<Driver>[] = [
  {
    accessorKey: "id",
    header: "Driver ID",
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
  {
    header: "Actions",
    cell: ({ row }) => {
      const { id, firstName } = row.original;
      return (
        <Link href={`/drivers/${id}?name=${firstName}`}>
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
      const driver = row.original;
      return (
        <Link href={`/drivers/${driver.id}/edit`}>
          <button className="flex items-center gap-1 text-sm hover:text-blue-600 transition-colors">
            <Pencil size={16} /> Edit
          </button>
        </Link>
      );
    },
  },
];
