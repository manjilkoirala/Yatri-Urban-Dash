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

type AssignOwnersToVehicleProps = {
  owners: Owner[];
  vehicles: Vehicle[];
};

const AssignOwnersToVehicle = ({
  owners,
  vehicles,
}: AssignOwnersToVehicleProps) => {
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>("");
  const [selectedOwnerIds, setSelectedOwnerIds] = useState<number[]>([]);

  const selectedVehicle =
    vehicles.find((v) => v.id === selectedVehicleId) || null;
  const selectedOwners = owners.filter((o) => selectedOwnerIds.includes(o.id));

  const toggleOwner = (id: number) => {
    setSelectedOwnerIds((prev) =>
      prev.includes(id)
        ? prev.filter((ownerId) => ownerId !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Left: Assignment Form */}
      <div className="space-y-6">
        <Card>
          <CardContent className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Assign Owners to Vehicle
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
                      ? `${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model} (${selectedVehicle.licensePlate})`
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
                      {`${vehicle.year} ${vehicle.make} ${vehicle.model} (${vehicle.licensePlate})`}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Owner Multi-Select Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Owners <span className="text-red-500">*</span>
              </label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between pl-2 pr-2"
                  >
                    {selectedOwners.length > 0
                      ? selectedOwners
                          .map((o) => `${o.firstName} ${o.lastName}`)
                          .join(", ")
                      : "Select owners..."}
                    <ChevronDownIcon className="ml-2 h-4 w-4 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full max-h-60 overflow-y-auto">
                  {owners.map((owner) => {
                    const isSelected = selectedOwnerIds.includes(owner.id);
                    return (
                      <DropdownMenuItem
                        key={owner.id}
                        onSelect={() => toggleOwner(owner.id)}
                        className={isSelected ? "bg-accent" : ""}
                      >
                        {owner.firstName} {owner.lastName}
                      </DropdownMenuItem>
                    );
                  })}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Assignment Status */}
            <AssignmentStatus
              selectedAssignee={selectedOwners}
              selectedVehicle={selectedVehicle}
              assigneeLabel="Owner"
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

            {selectedOwners.length > 0 ? (
              selectedOwners.map((owner) => (
                <OwnerInfo key={owner.id} owner={owner} title="Owner" />
              ))
            ) : (
              <p className="text-center text-muted-foreground">
                No owners selected
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AssignOwnersToVehicle;
