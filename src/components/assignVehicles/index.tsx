"use client";

import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Owner } from "@/interfaces/owners";
import { Vehicle } from "@/interfaces/vehicles";
import { OwnerInfo } from "@/components/ui/owner-info";
import { VehicleInfo } from "@/components/ui/vehicle-info";
import { AssignmentStatus } from "@/components/ui/assignment-status";
import { assignVehicles } from "@/lib/api/api";
import { toast } from "sonner";

type AssignOwnerToVehicleProps = {
  owners: Owner[];
  vehicles: Vehicle[];
};

const AssignOwnerToVehicle = ({
  owners,
  vehicles,
}: AssignOwnerToVehicleProps) => {
  const [selectedVehicleId, setSelectedVehicleId] = useState<number>(0);
  const [selectedOwnerId, setSelectedOwnerId] = useState<number | null>(null);

  const selectedVehicle =
    vehicles.find((v) => v.id === selectedVehicleId) || null;
  const selectedOwner = owners.find((o) => o.id === selectedOwnerId) || null;

  const handleSave = async (ownerId: number, vehicleId: number) => {
    console.log("Saving assignment:");
    console.log("Owner ID:", ownerId);
    console.log("Vehicle ID:", vehicleId);

    try {
      const response = await assignVehicles({
        vehicleId: Number(vehicleId),
        ownerId: Number(ownerId),
      });
      if (response.status === "success") {
        toast.success("Vehicle assigned successfully!");
        setSelectedVehicleId(0);
        setSelectedOwnerId(null);
      }
    } catch (error: any) {
      console.log(error);
      const errorMessage =
        error?.response?.data?.message ||
        "Failed to send reset code. Please try again.";
      toast.error(errorMessage);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Left: Assignment Form */}
      <div className="space-y-6">
        <Card className="w-full">
          <CardContent className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Assign Owner to Vehicle
            </h2>

            {/* Vehicle Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Vehicle <span className="text-red-500">*</span>
              </label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between pl-2 pr-2"
                  >
                    {selectedVehicle
                      ? `${selectedVehicle.chassisNumber}`
                      : "Choose vehicle..."}
                    <ChevronDownIcon className="ml-2 h-4 w-4 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full">
                  {vehicles.map((vehicle) => (
                    <DropdownMenuItem
                      key={vehicle.id}
                      onSelect={() => setSelectedVehicleId(vehicle.id)}
                    >
                      {vehicle.chassisNumber}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Owner Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Owner <span className="text-red-500">*</span>
              </label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between pl-2 pr-2"
                  >
                    {selectedOwner
                      ? `${selectedOwner.firstName} ${selectedOwner.lastName}`
                      : "Select owner..."}
                    <ChevronDownIcon className="ml-2 h-4 w-4 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full max-h-60 overflow-y-auto">
                  {owners.map((owner) => (
                    <DropdownMenuItem
                      key={owner.id}
                      onSelect={() => setSelectedOwnerId(owner.id)}
                    >
                      {owner.firstName} {owner.lastName}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Assignment Status */}
            <AssignmentStatus
              selectedAssignee={selectedOwner}
              selectedVehicle={selectedVehicle}
              assigneeLabel="Owner"
              handleSave={handleSave}
            />
          </CardContent>
        </Card>
      </div>

      {/* Right: Info Display */}
      <div className="space-y-6">
        <Card>
          <CardContent className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Information Display
            </h2>

            {selectedVehicle ? (
              <VehicleInfo vehicle={selectedVehicle} />
            ) : (
              <p className="text-center text-muted-foreground">
                No vehicle selected
              </p>
            )}

            <hr className="border-t border-gray-200" />

            {selectedOwner ? (
              <OwnerInfo owner={selectedOwner} title="Owner" />
            ) : (
              <p className="text-center text-muted-foreground">
                No owner selected
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AssignOwnerToVehicle;
