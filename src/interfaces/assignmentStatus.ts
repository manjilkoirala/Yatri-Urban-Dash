import { Vehicle } from "./vehicles";

export interface Assignee {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  licenseNumber: string;
}

export interface AssignmentStatusProps {
  selectedAssignee: Assignee | null;
  selectedVehicle: Vehicle | null;
  assigneeLabel?: string;
}
