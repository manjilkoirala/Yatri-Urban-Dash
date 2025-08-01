"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { VehicleInfo } from "@/components/ui/vehicle-info";
import { OwnerInfo } from "@/components/ui/owner-info";
import { AssignmentStatus } from "@/components/ui/assignment-status";
import { assignVehicles } from "@/lib/api/api";
import { toast } from "sonner";
import { Vehicle } from "@/interfaces/vehicles";
import { Owner } from "@/interfaces/owners";
import { VehicleCombobox } from "../ui/vehicle-combo-box";
import { OwnerCombobox } from "../ui/owner-combo-box";

const AssignOwnerToVehicle = () => {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [selectedOwner, setSelectedOwner] = useState<Owner | null>(null);

  const handleSave = async () => {
    if (!selectedVehicle || !selectedOwner) return;

    try {
      const response = await assignVehicles({
        vehicleId: selectedVehicle.id,
        ownerId: selectedOwner.id,
      });
      if (response.status === "success") {
        toast.success("Owner assigned to vehicle successfully!");
        setSelectedVehicle(null);
        setSelectedOwner(null);
      }
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        "Failed to assign owner. Please try again.";
      toast.error(errorMessage);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Left: Assignment Form */}
      <div className="space-y-6">
        <Card>
          <CardContent className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Assign Owner to Vehicle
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

            {/* Owner Combobox */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Owner <span className="text-red-500">*</span>
              </label>
              <OwnerCombobox
                selectedOwner={selectedOwner}
                setSelectedOwner={setSelectedOwner}
              />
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
