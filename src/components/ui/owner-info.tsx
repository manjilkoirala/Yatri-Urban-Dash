import { Owner } from "@/interfaces/owners";
import { User } from "lucide-react";

function OwnerInfo({ owner, title }: { owner: Owner; title: string }) {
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
            {owner.firstName} {owner.lastName}
          </p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Email</p>
          <p className="text-gray-900">{owner.email}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Phone Number</p>
          <p className="text-gray-900">{owner.phoneNumber}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Bank Name</p>
          <p className="text-gray-900">{owner.bankName}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">Created At</p>
          <p className="text-gray-900">
            {new Date(owner.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
}

export { OwnerInfo };
