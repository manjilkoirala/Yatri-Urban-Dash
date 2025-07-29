import React from "react";
import { Card, CardContent } from "@/components/ui/card";

type VehicleProps = {
  vehicle: any;
};

const VehicleDetailsComponent: React.FC<VehicleProps> = ({ vehicle }) => {
  const {
    registrationNumber,
    chassisNumber,
    createdAt,
    updatedAt,
    owner,
    driver,
    route,
  } = vehicle;

  return (
    <div className="w-full">
      <Card>
        <CardContent className="space-y-6 py-6">
          <h2 className="text-xl font-semibold text-gray-800">
            🚘 Vehicle Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <strong>🔢Registration Number:</strong> {registrationNumber}
            </div>
            <div>
              <strong>🆔 Chassis Number:</strong> {chassisNumber}
            </div>
            <div>
              <strong>📅 Created At:</strong> {createdAt}
            </div>
            <div>
              <strong>🛠️ Updated At:</strong> {updatedAt}
            </div>
          </div>

          {/* Owner Info */}
          {owner && (
            <>
              <hr className="border-t border-gray-200" />
              <h3 className="text-lg font-medium text-gray-800">
                👤 Owner Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <strong>👨‍💼 Name:</strong> {owner.firstName} {owner.lastName}
                </div>
                <div>
                  <strong>📧 Email:</strong> {owner.email}
                </div>
                <div>
                  <strong>📞 Phone:</strong> {owner.phoneNumber}
                </div>
              </div>
            </>
          )}

          {/* Driver Info */}
          {driver && (
            <>
              <hr className="border-t border-gray-200" />
              <h3 className="text-lg font-medium text-gray-800">
                🧍 Driver Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <strong>👨‍🔧 Name:</strong> {driver.firstName} {driver.lastName}
                </div>
                <div>
                  <strong>📧 Email:</strong> {driver.email}
                </div>
                <div>
                  <strong>📞 Phone:</strong> {driver.phoneNumber}
                </div>
              </div>
            </>
          )}

          {/* Route Info */}
          {route && (
            <>
              <hr className="border-t border-gray-200" />
              <h3 className="text-lg font-medium text-gray-800">
                🗺️ Route Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <strong>📍 Route Name:</strong> {route.name}
                </div>
                <div>
                  <strong>🛑 Stops Count:</strong> {route.stops?.length ?? 0}
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default VehicleDetailsComponent;
