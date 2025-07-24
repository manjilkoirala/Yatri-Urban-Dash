import { Owner } from "@/components/owners/table/ownerColumn";
import { Vehicle } from "./vehicles";
export interface AssignmentStatusProps {
  selectedAssignee: Owner | Owner[] | null;
  selectedVehicle: Vehicle | null;
  assigneeLabel?: string;
}
