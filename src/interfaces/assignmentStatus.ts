/* eslint-disable no-unused-vars */
import { Driver } from "./drivers";
import { Owner } from "./owners";
import { Route } from "./routes";
import { Vehicle } from "./vehicles";
export interface AssignmentStatusProps {
  selectedAssignee: Owner | null | Driver | Route;
  selectedVehicle: Vehicle | null;
  assigneeLabel?: string;
  handleSave?: (assigneeId: number, vehicleId: number) => void;
}
