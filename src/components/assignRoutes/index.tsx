"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { VehicleInfo } from "@/components/ui/vehicle-info";
import { RouteInfo } from "@/components/ui/route-info";
import { AssignmentStatus } from "@/components/ui/assignment-status";
import { assignRoutes } from "@/lib/api/api";
import { toast } from "sonner";
import { Vehicle } from "@/interfaces/vehicles";
import { Route } from "@/interfaces/routes";
import { VehicleCombobox } from "../ui/vehicle-combo-box";
import { RouteCombobox } from "../ui/route-combo-box";

const AssignRouteToVehicle = () => {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);

  const handleSave = async () => {
    if (!selectedVehicle || !selectedRoute) return;

    try {
      const response = await assignRoutes({
        vehicleId: selectedVehicle.id,
        routeId: selectedRoute.id,
      });
      if (response.status === "success") {
        toast.success("Route assigned successfully!");
        setSelectedVehicle(null);
        setSelectedRoute(null);
      }
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        "Failed to assign route. Please try again.";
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
              Assign Route to Vehicle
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

            {/* Route Combobox */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Route <span className="text-red-500">*</span>
              </label>
              <RouteCombobox
                selectedRoute={selectedRoute}
                setSelectedRoute={setSelectedRoute}
              />
            </div>

            {/* Assignment Status */}
            <AssignmentStatus
              selectedAssignee={selectedRoute}
              selectedVehicle={selectedVehicle}
              assigneeLabel="Route"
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

            {selectedRoute ? (
              <RouteInfo route={selectedRoute} title="Route" />
            ) : (
              <p className="text-center text-muted-foreground">
                No route selected
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AssignRouteToVehicle;
