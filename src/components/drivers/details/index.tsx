import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { VehicleInfo } from "@/components/ui/vehicle-info";
import { Driver } from "@/interfaces/drivers";
import { DriverInfo } from "@/components/ui/driver-info";

type DriverVehicleListProps = {
  drivers: Driver[];
};

const OwnerVehicleList: React.FC<DriverVehicleListProps> = ({ drivers }) => {
  return (
    <div className="w-full">
      {drivers.map((driver) =>
        driver?.vehicles && driver.vehicles.length > 0 ? (
          driver.vehicles.map((vehicle) => (
            <Card key={vehicle.id}>
              <CardContent className="space-y-6 py-2 w-full">
                <h2 className="text-xl font-semibold text-gray-800">
                  Information Display
                </h2>

                {driver ? (
                  <DriverInfo driver={driver} title="Driver" />
                ) : (
                  <p className="text-center text-muted-foreground">
                    No driver selected
                  </p>
                )}

                <hr className="border-t border-gray-200" />
                {vehicle ? (
                  <VehicleInfo vehicle={vehicle} />
                ) : (
                  <p className="text-center text-muted-foreground">
                    No vehicle selected
                  </p>
                )}
              </CardContent>
            </Card>
          ))
        ) : (
          <Card key={`driver-${driver.id}`}>
            <CardContent className="space-y-6 py-6">
              <h2 className="text-xl font-semibold text-gray-800">
                Information Display
              </h2>
              <DriverInfo driver={driver} title="Driver" />

              <hr className="border-t border-gray-200" />
              <p className="text-center text-muted-foreground">
                No vehicle found
              </p>
            </CardContent>
          </Card>
        ),
      )}
    </div>
  );
};

export default OwnerVehicleList;
