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
      {owners.map((owner) => (
        <Card key={`owner-${owner.id}`}>
          <CardContent className="space-y-6 py-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Information Display
            </h2>

            {/* Render Owner Info once */}
            <OwnerInfo owner={owner} title="Owner" />

            <hr className="border-t border-gray-200" />

            {/* Render vehicles if they exist */}
            {owner.vehicles.length > 0 ? (
              owner.vehicles.map((vehicle) => (
                <div key={vehicle.id}>
                  <VehicleInfo vehicle={vehicle} />
                  <hr className="border-t border-gray-100 my-4" />
                </div>
              ))
            ) : (
              <p className="text-center text-muted-foreground">
                No vehicle found
              </p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default OwnerVehicleList;
