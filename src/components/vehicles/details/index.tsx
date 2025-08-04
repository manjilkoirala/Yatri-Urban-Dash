import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { VehicleInfo } from "@/components/ui/vehicle-info";
import { OwnerInfo } from "@/components/ui/owner-info";
import { DriverInfo } from "@/components/ui/driver-info";
import { MapPin, User, UserCheck } from "lucide-react";
import { EmptyStateCard } from "@/components/ui/empty-state-card";
import { useParams, useRouter } from "next/navigation";
import { hasAccess } from "@/lib/utils/permissions/selector";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { Action } from "@/lib/utils/enums/actionEnum";
import RouteMap from "@/components/routes/details/routeMap";

type VehicleProps = {
  vehicle: any;
};

const VehicleDetailsComponent: React.FC<VehicleProps> = ({ vehicle }) => {
  const { owner, driver, route } = vehicle;
  const router = useRouter();
  const params = useParams();
  const vehicleId = params.id as string;

  const canAssignOwners = hasAccess(Resource.owner, Action.assign);
  const canAsssignDrivers = hasAccess(Resource.driver, Action.assign);
  const canAssignRoutes = hasAccess(Resource.routes, Action.assign);

  return (
    <div className="w-full">
      <Card>
        <CardContent className="space-y-6 py-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Information Display
          </h2>
          <VehicleInfo vehicle={vehicle} />

          {/* Owner Info */}
          {owner ? (
            <OwnerInfo owner={vehicle.owner} title="Owner" />
          ) : (
            canAssignOwners && (
              <EmptyStateCard
                icon={User}
                title="No Owner Assigned"
                description="Assign an owner to this vehicle to manage ownership details"
                buttonText="Add Owner"
                onClick={() => {
                  router.push(`/vehicles/${vehicleId}/assign-owners`);
                }}
              />
            )
          )}

          {/* Driver Info */}
          {driver ? (
            <DriverInfo driver={vehicle.driver} title="Driver" />
          ) : (
            canAsssignDrivers && (
              <EmptyStateCard
                icon={UserCheck}
                title="No Driver Assigned"
                description="Assign a driver to this vehicle to manage driving responsibilities"
                buttonText="Add Driver"
                onClick={() => {
                  router.push(`/vehicles/${vehicleId}/assign-drivers`);
                }}
              />
            )
          )}

          {/* Route Info */}
          {route ? (
            <RouteMap
              stops={vehicle.route.stops}
              routeLine={vehicle.route.routeCoordinates?.route || []}
            />
          ) : (
            canAssignRoutes && (
              <EmptyStateCard
                icon={MapPin}
                title="No Route Assigned"
                description="Create or assign a route to this vehicle for navigation and scheduling"
                buttonText="Add Route"
                onClick={() => {
                  router.push(`/vehicles/${vehicleId}/assign-routes`);
                }}
              />
            )
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default VehicleDetailsComponent;
