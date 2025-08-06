import { z } from "zod";

export const addVehicleSchema = z.object({
  chassisNumber: z
    .string()
    .trim()
    .min(1, "Chassis number is required")
    .refine((val) => val.length > 0, {
      message: "Chassis number cannot be empty or only spaces",
    }),
  registrationNumber: z
    .string()
    .trim()
    .min(1, "Registration number is required")
    .refine((val) => val.length > 0, {
      message: "Registration number cannot be empty or only spaces",
    }),
  posIdentifier: z
    .string()
    .optional()
    .refine((val) => !val || val.trim().length > 0, {
      message: "Identifier name cannot be empty or only spaces",
    }),
});

export type AddVehicleInput = z.infer<typeof addVehicleSchema>;
