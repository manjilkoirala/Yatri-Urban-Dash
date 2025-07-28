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
import { Route } from "@/interfaces/routes";
import { Vehicle } from "@/interfaces/vehicles";
import { RouteInfo } from "@/components/ui/route-info";
import { VehicleInfo } from "@/components/ui/vehicle-info";
import { AssignmentStatus } from "@/components/ui/assignment-status";
import { assignRoutes } from "@/lib/api/api";
import { toast } from "sonner";

type AssignRouteToVehicleProps = {
  routes: Route[];
  vehicles: Vehicle[];
};

const AssignRouteToVehicle = ({
  routes,
  vehicles,
}: AssignRouteToVehicleProps) => {
  const [selectedVehicleId, setSelectedVehicleId] = useState<number>(0);
  const [selectedRouteId, setSelectedRouteId] = useState<number>(0);

  const selectedVehicle =
    vehicles.find((v) => v.id === selectedVehicleId) || null;
  const selectedRoute = routes.find((r) => r.id === selectedRouteId) || null;

  const handleSave = async (routeId: number, vehicleId: number) => {
    console.log("Saving assignment:");
    console.log("Route ID:", routeId);
    console.log("Vehicle ID:", vehicleId);

    try {
      const response = await assignRoutes({
        vehicleId: Number(vehicleId),
        routeId: Number(routeId),
      });
      if (response.status === "success") {
        toast.success("Route assigned successfully!");
        setSelectedVehicleId(0);
        setSelectedRouteId(0);
      }
    } catch (error: any) {
      console.log(error);
      const errorMessage =
        error?.response?.data?.message ||
        "Failed to assign route. Please try again.";
      toast.error(errorMessage);
    }
  };

  console.log("Selected Routes", selectedRoute);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Left: Assignment Form */}
      <div className="space-y-6">
        <Card>
          <CardContent className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Assign Route to Vehicle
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

            {/* Route Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Route <span className="text-red-500">*</span>
              </label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between pl-2 pr-2"
                  >
                    {selectedRoute
                      ? `${selectedRoute.name}`
                      : "Select route..."}
                    <ChevronDownIcon className="ml-2 h-4 w-4 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full max-h-60 overflow-y-auto">
                  {routes.map((route) => (
                    <DropdownMenuItem
                      key={route.id}
                      onSelect={() => setSelectedRouteId(route.id)}
                    >
                      {route.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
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
