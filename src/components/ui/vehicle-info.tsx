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
          <p className="text-sm font-medium text-gray-500">Make & Model</p>
          <p className="text-gray-900">
            {vehicle.make} {vehicle.model}
          </p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Year</p>
          <p className="text-gray-900">{vehicle.year}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">License Plate</p>
          <p className="text-gray-900">{vehicle.licensePlate}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Color</p>
          <p className="text-gray-900">{vehicle.color}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">VIN</p>
          <p className="text-gray-900 text-sm">{vehicle.vin}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Mileage</p>
          <p className="text-gray-900">
            {vehicle.mileage.toLocaleString()} miles
          </p>
        </div>
      </div>
    </div>
  );
}

export { VehicleInfo };
