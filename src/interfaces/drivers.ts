import { Vehicle } from "./vehicles";

export interface Driver {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  licenseNumber: string;
  createdAt: string;
  vehicle?: Vehicle | null;
}
