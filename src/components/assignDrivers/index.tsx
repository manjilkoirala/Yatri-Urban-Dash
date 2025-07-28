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
import { AssignmentStatus } from "@/components/ui/assignment-status";
import { OwnerInfo } from "@/components/ui/owner-info";
import { VehicleInfo } from "@/components/ui/vehicle-info";
import { assignDrivers } from "@/lib/api/api";
import { toast } from "sonner";

type Props = {
  drivers: Owner[];
  vehicles: Vehicle[];
};

const AssignDriverToVehicle = ({ drivers, vehicles }: Props) => {
  const [selectedDriverId, setSelectedDriverId] = useState<number>(0);
  const [selectedVehicleId, setSelectedVehicleId] = useState<number>(0);

  const selectedDriver = drivers.find((d) => d.id === selectedDriverId) || null;
  const selectedVehicle =
    vehicles.find((v) => v.id === selectedVehicleId) || null;

  const handleAssignDriver = async () => {
    if (selectedDriver && selectedVehicle) {
      try {
        const response = await assignDrivers({
          vehicleId: selectedVehicle.id,
          driverId: selectedDriver.id,
        });
        if (response.status === "success") {
          toast.success("Vehicle assigned successfully!");
          setSelectedVehicleId(0);
          setSelectedDriverId(0);
        } else {
          toast.error("Failed to assign vehicle.", response.message);
        }
      } catch (error: any) {
        toast.error(
          error?.response?.data?.message || "Failed to assign vehicle.",
        );
        console.error("Failed to assign vehicle:", error);
      }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Left: Assignment Form */}
      <div className="space-y-6">
        <Card>
          <CardContent className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Assign Driver to Vehicle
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
                      {`${vehicle.chassisNumber}`}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Driver Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Driver <span className="text-red-500">*</span>
              </label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between pl-2 pr-2"
                  >
                    {selectedDriver
                      ? `${selectedDriver.firstName} ${selectedDriver.lastName}`
                      : "Choose driver..."}
                    <ChevronDownIcon className="ml-2 h-4 w-4 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full">
                  {drivers.map((driver) => (
                    <DropdownMenuItem
                      key={driver.id}
                      onSelect={() => setSelectedDriverId(driver.id)}
                    >
                      {`${driver.firstName} ${driver.lastName}`}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Assignment Status */}
            <AssignmentStatus
              selectedAssignee={selectedDriver}
              selectedVehicle={selectedVehicle}
              assigneeLabel="Driver"
              handleSave={handleAssignDriver}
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

            {selectedDriver ? (
              <OwnerInfo owner={selectedDriver} title="Driver" />
            ) : (
              <p className="text-center text-muted-foreground">
                No driver selected
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AssignDriverToVehicle;
