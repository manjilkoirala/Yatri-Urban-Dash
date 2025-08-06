"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Eye } from "lucide-react";
import Link from "next/link";

// 1. Define Trip type from your API
export type Trip = {
  id: number;
  passengerId: number;
  vehicleId: number;
  routeId: number;
  distance: number;
  duration: number;
  fare: number;
  paymentMethod: string;
  tapInStop: string;
  tapOutStop: string;
  tapInTime: string;
  tapOutTime: string;
  createdAt: string;
  updatedAt: string;
  vehicle: {
    id: number;
    chassisNumber: string;
    registrationNumber: string;
    ownerId: number;
    driverId: number | null;
  };
};

// 2. Define the column config
export const getTripColumns = (): ColumnDef<Trip>[] => {
  return [
    {
      accessorKey: "id",
      header: "Trip ID",
    },
    {
      accessorKey: "passengerId",
      header: "Passenger",
    },
    {
      accessorKey: "routeId",
      header: "Route",
    },
    {
      accessorKey: "tapInStop",
      header: "Tap In Stop",
    },
    {
      accessorKey: "tapInTime",
      header: "Tap In Time",
      cell: ({ row }) => new Date(row.original.tapInTime).toLocaleString(),
    },
    {
      accessorKey: "tapOutStop",
      header: "Tap Out Stop",
    },
    {
      accessorKey: "tapOutTime",
      header: "Tap Out Time",
      cell: ({ row }) => new Date(row.original.tapOutTime).toLocaleString(),
    },
    {
      accessorKey: "distance",
      header: "Distance (km)",
    },
    {
      accessorKey: "duration",
      header: "Duration (min)",
    },
    {
      accessorKey: "fare",
      header: "Fare (Rs.)",
    },
    {
      accessorKey: "paymentMethod",
      header: "Payment Method",
    },
    {
      accessorKey: "Actions",
      header: "Actions",
      cell: ({ row }) => {
        const { id } = row.original;
        return (
          <Link href={`/vehicles/${id}`}>
            <button
              className="flex items-center gap-1 hover:text-blue-600 transition-colors"
              aria-label="View Vehicle"
            >
              <Eye size={16} /> View
            </button>
          </Link>
        );
      },
    },
  ];
};
