"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { AssignmentStatus } from "@/components/ui/assignment-status";
import { VehicleInfo } from "@/components/ui/vehicle-info";
import { DriverInfo } from "../ui/driver-info";
import { assignDrivers } from "@/lib/api/api";
import { toast } from "sonner";
import { Driver } from "@/interfaces/drivers";
import { Vehicle } from "@/interfaces/vehicles";
import { VehicleCombobox } from "../ui/vehicle-combo-box";
import { DriverCombobox } from "../ui/driver-combo-box";

const AssignDriverToVehicle = () => {
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  const handleAssignDriver = async () => {
    if (selectedDriver && selectedVehicle) {
      try {
        const response = await assignDrivers({
          vehicleId: selectedVehicle.id,
          driverId: selectedDriver.id,
        });
        if (response.status === "success") {
          toast.success("Vehicle assigned successfully!");
          setSelectedVehicle(null);
          setSelectedDriver(null);
        } else {
          toast.error("Failed to assign vehicle.", response.message);
        }
      } catch (error: any) {
        const errorMessage =
          error?.response?.data?.message || "Failed to assign vehicle.";
        toast.error(errorMessage);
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

            {/* Vehicle Combobox */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Vehicle <span className="text-red-500">*</span>
              </label>
              <VehicleCombobox
                selectedVehicle={selectedVehicle}
                setSelectedVehicle={setSelectedVehicle}
              />
            </div>

            {/* Driver Combobox */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Driver <span className="text-red-500">*</span>
              </label>
              <DriverCombobox
                selectedDriver={selectedDriver}
                setSelectedDriver={setSelectedDriver}
              />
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
              <DriverInfo driver={selectedDriver} title="Driver" />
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
