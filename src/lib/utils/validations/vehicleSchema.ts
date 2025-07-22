import { z } from "zod";

export const addVehicleSchema = z.object({
  chassis_number: z
    .string()
    .trim()
    .min(1, "Chassis number is required")
    .refine((val) => val.length > 0, {
      message: "Chassis number cannot be empty or only spaces",
    }),
  registration_number: z
    .string()
    .trim()
    .min(1, "Registration number is required")
    .refine((val) => val.length > 0, {
      message: "Registration number cannot be empty or only spaces",
    }),
});

export type AddVehicleInput = z.infer<typeof addVehicleSchema>;
