import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { VehicleInfo } from "@/components/ui/vehicle-info";
import { OwnerInfo } from "@/components/ui/owner-info";
import { Vehicle } from "@/interfaces/vehicles";

type Owner = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  bankName: string;
  bankAccountNumber: string;
  createdAt: string;
  updatedAt: string;
  vehicles: Vehicle[];
};

type OwnerVehicleListProps = {
  owners: Owner[];
};

const OwnerVehicleList: React.FC<OwnerVehicleListProps> = ({ owners }) => {
  return (
    <div className="w-full">
      {owners.map((owner) =>
        owner.vehicles.length > 0 ? (
          owner.vehicles.map((vehicle) => (
            <Card key={vehicle.id}>
              <CardContent className="space-y-6 py-2 w-full">
                <h2 className="text-xl font-semibold text-gray-800">
                  Information Display
                </h2>

                {owner ? (
                  <OwnerInfo owner={owner} title="Owner" />
                ) : (
                  <p className="text-center text-muted-foreground">
                    No owner selected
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
          <Card key={`owner-${owner.id}`}>
            <CardContent className="space-y-6 py-6">
              <h2 className="text-xl font-semibold text-gray-800">
                Information Display
              </h2>
              <OwnerInfo owner={owner} title="Owner" />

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
