"use client";

import { ColumnDef } from "@tanstack/react-table";
import { SquarePen } from "lucide-react";
import Link from "next/link";

export type PolicyLists = {
  id: string;
  title: string;
  description: string;
};

export const PolicyColumns: ColumnDef<PolicyLists>[] = [
  {
    accessorKey: "id",
    header: "Id",
  },
  {
    accessorKey: "title",
    header: "Title",
  },
  {
    accessorKey: "description",
    header: "Description",
  },
  {
    accessorKey: "actions",
    header: "",
    cell: ({ row }) => {
      const id = row.original.id;

      return (
        <div className="flex items-center gap-2">
          <Link href={`/policies/${id}/edit`}>
            <button className="flex items-center gap-1">
              <SquarePen size={16} />
            </button>
          </Link>
        </div>
      );
    },
  },
];
