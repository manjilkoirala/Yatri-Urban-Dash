import { Vehicle } from "@/interfaces/vehicles";
import { TruckElectric } from "lucide-react";

// Vehicle Info Component
function VehicleInfo({ vehicle }: { vehicle: Vehicle }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-x-2">
        <TruckElectric className="text-green-500" />
        Vehicle Information
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p className="text-sm font-medium text-gray-500">Chassis Number</p>
          <p className="text-gray-900">{vehicle.chassisNumber}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">
            Registration Number
          </p>
          <p className="text-gray-900">{vehicle.registrationNumber}</p>
        </div>
      </div>
      {vehicle.posIdentifier && (
        <div className="mt-4">
          <p className="text-sm font-medium text-gray-500">POS Identifier</p>
          <p className="text-gray-900">{vehicle.posIdentifier ?? "N/A"}</p>
        </div>
      )}
    </div>
  );
}

export { VehicleInfo };
