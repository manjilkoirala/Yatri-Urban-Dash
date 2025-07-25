/* eslint-disable no-unused-vars */
import { Owner } from "./owners";
import { Vehicle } from "./vehicles";
export interface AssignmentStatusProps {
  selectedAssignee: Owner | null;
  selectedVehicle: Vehicle | null;
  assigneeLabel?: string;
  handleSave?: (assigneeId: number, vehicleId: number) => void;
}
