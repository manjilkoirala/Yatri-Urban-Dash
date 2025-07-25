import { Driver } from "@/interfaces/drivers";
import { User } from "lucide-react";

function DriverInfo({ driver, title }: { driver: Driver; title: string }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-x-2">
        <User className="text-blue-500" />
        {title} Information
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p className="text-sm font-medium text-gray-500">Name</p>
          <p className="text-gray-900">
            {driver.firstName} {driver.lastName}
          </p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Email</p>
          <p className="text-gray-900">{driver.email}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Phone Number</p>
          <p className="text-gray-900">{driver.phoneNumber}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">License Number</p>
          <p className="text-gray-900">{driver.licenseNumber}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Created At</p>
          <p className="text-gray-900">
            {new Date(driver.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
}

export { DriverInfo };
