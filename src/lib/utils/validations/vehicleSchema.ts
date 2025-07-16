// lib/utils/validations/vehicleSchema.ts
import { z } from "zod";

export const addVehicleSchema = z.object({
  chassisNumber: z
    .string()
    .trim()
    .min(5, "Chassis number must be at least 5 characters")
    .nonempty("Chassis number is required"),
});
