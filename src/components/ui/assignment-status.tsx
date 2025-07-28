import { Route } from "@/interfaces/routes";
import { Button } from "./button";
import { AssignmentStatusProps } from "@/interfaces/assignmentStatus";

function AssignmentStatus({
  selectedAssignee,
  selectedVehicle,
  assigneeLabel = "Assignee",
  handleSave,
}: AssignmentStatusProps) {
  const noAssigneeSelected = !selectedAssignee || !selectedVehicle;

  const isRoute = (assignee: typeof selectedAssignee): assignee is Route => {
    return (
      (assignee as any)?.name !== undefined &&
      (assignee as any)?.firstName === undefined
    );
  };

  if (noAssigneeSelected) {
    return (
      <div className="bg-gray-50 rounded-lg p-6 text-center">
        <svg
          className="w-12 h-12 mx-auto text-gray-400 mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <p className="text-gray-500">
          Select both a {assigneeLabel.toLowerCase()} and a vehicle to create an
          assignment
        </p>
      </div>
    );
  }

  return (
    <div className="bg-blue-50 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-blue-600 mb-4 flex items-center">
        <svg
          className="w-5 h-5 mr-2 text-blue-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        Assignment Ready
      </h3>

      <div className="bg-white rounded-md p-4 mb-4 space-y-2">
        <p className="text-sm text-gray-600">
          <span className="font-medium">{assigneeLabel}:</span>{" "}
          {isRoute(selectedAssignee)
            ? selectedAssignee.name
            : `${selectedAssignee.firstName} ${selectedAssignee.lastName}`}
        </p>
        <p className="text-sm text-gray-600">
          <span className="font-medium">Vehicle:</span>{" "}
          {selectedVehicle.chassisNumber}
        </p>
      </div>

      <Button
        className="w-full"
        type="button"
        onClick={() => {
          if (handleSave) {
            handleSave(selectedAssignee.id, selectedVehicle.id);
          }
        }}
      >
        Save
      </Button>
    </div>
  );
}
export { AssignmentStatus };
