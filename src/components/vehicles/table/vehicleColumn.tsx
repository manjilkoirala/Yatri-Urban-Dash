"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Eye } from "lucide-react";
import Link from "next/link";

export type VehicleList = {
  id: string;
  model: string;
  chassis_number: string;
  engine_number: string;
  license_plate: string;
  purchase_date: string | null;
  is_internal: boolean;
  manufacturing_date: string;
  is_enabled: boolean;
  vehicle_type: string;
  color: string;
  fuel_type: string;
};

export const columns: ColumnDef<VehicleList>[] = [
  {
    accessorKey: "id",
    header: "Vehicle ID",
  },
  {
    accessorKey: "model",
    header: "Model",
  },
  {
    accessorKey: "chassis_number",
    header: "Chassis Number",
  },
  {
    accessorKey: "engine_number",
    header: "Engine Number",
  },
  {
    accessorKey: "license_plate",
    header: "License Plate",
  },
  {
    accessorKey: "vehicle_type",
    header: "Vehicle Type",
  },
  {
    accessorKey: "color",
    header: "Color",
  },
  {
    accessorKey: "fuel_type",
    header: "Fuel Type",
  },
  {
    accessorKey: "manufacturing_date",
    header: "Manufacturing Date",
    cell: ({ row }) => {
      const date = row.getValue("manufacturing_date") as string;
      return new Date(date).toLocaleDateString();
    },
  },
  {
    id: "usage_type",
    header: "Usage Type",
    cell: ({ row }) => {
      const isInternal: boolean = row.original.is_internal;

      return (
        <div
          className={`rounded-md px-2 py-1 flex gap-1 items-center ${
            isInternal ? "bg-blue-500" : "bg-yellow-500"
          } w-fit`}
        >
          <span className="rounded-full h-2 w-2 bg-white" />
          <span className="truncate text-white sm:text-xs md:text-sm lg:text-h3">
            {isInternal ? "Internal" : "Production"}
          </span>
        </div>
      );
    },
  },
  {
    id: "availability_status",
    header: "Availability",
    cell: ({ row }) => {
      const purchaseDate: string | null = row.original.purchase_date;
      const isPurchased = !!purchaseDate;

      const statusText = isPurchased ? "Sold" : "Available";
      const statusColor = isPurchased ? "bg-red-500" : "bg-green-500";

      return (
        <div
          className={`rounded-md px-2 py-1 flex gap-1 items-center ${statusColor} w-fit`}
        >
          <span className="rounded-full h-2 w-2 bg-white" />
          <span className="truncate text-white sm:text-xs md:text-sm lg:text-h3">
            {statusText}
          </span>
        </div>
      );
    },
  },
  {
    accessorKey: "is_enabled",
    header: "Status",
    cell: ({ row }) => {
      const value: boolean = row.getValue("is_enabled");
      return (
        <div
          className={`rounded-md px-2 py-1 flex gap-1 items-center 
                  ${value === true ? "bg-green-200" : "bg-red-200"} 
                  w-fit`}
        >
          <span
            className={`rounded-full h-2 w-2 
                    ${value === true ? "bg-green-600" : "bg-red-600"}`}
          />
          <span
            className={`truncate text-h4 
                    ${value === true ? "text-green-600" : "text-red-600"} 
                    sm:text-xs md:text-sm lg:text-h3`}
          >
            {value === true ? "Active" : "Inactive"}
          </span>
        </div>
      );
    },
  },
  {
    accessorKey: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const id = row.original.id;
      const model = row.original.model;
      return (
        <div>
          <Link href={`/vehicle/${id}?model=${model}`}>
            <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
              <Eye size={16} /> View
            </button>
          </Link>
        </div>
      );
    },
  },
];
