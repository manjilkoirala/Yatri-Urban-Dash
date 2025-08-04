import { Plus } from "lucide-react";
import { Button } from "./button";

export const EmptyStateCard = ({
  icon: Icon,
  title,
  description,
  buttonText,
  onClick,
}: {
  icon: any;
  title: string;
  description: string;
  buttonText: string;
  onClick?: () => void;
}) => (
  <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center bg-gray-50/50 hover:bg-gray-50 transition-colors">
    <div className="flex flex-col items-center space-y-3">
      <div className="p-3 bg-gray-100 rounded-full">
        <Icon className="w-6 h-6 text-gray-400" />
      </div>
      <div className="space-y-1">
        <h3 className="font-medium text-gray-900">{title}</h3>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <Button
        onClick={onClick}
        className="mt-2 bg-blue-600 hover:bg-blue-700 text-white"
        size="sm"
      >
        <Plus className="w-4 h-4 mr-2" />
        {buttonText}
      </Button>
    </div>
  </div>
);
