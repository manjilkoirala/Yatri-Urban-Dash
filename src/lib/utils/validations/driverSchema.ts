import { z } from "zod";

export const addDriverSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name is required")
    .refine((val) => val.length > 0, {
      message: "Name cannot be empty or only spaces",
    }),

  email: z.string().trim().email("Invalid email"),

  phoneNumber: z
    .string()
    .trim()
    .length(10, "Phone number must be exactly 10 digits")
    .refine((val) => /^\d+$/.test(val), {
      message: "Phone number must contain only digits",
    }),

  licenseNumber: z
    .string()
    .trim()
    .min(5, "License number is required")
    .refine((val) => val.length > 0, {
      message: "License number cannot be empty or only spaces",
    }),

  address: z
    .string()
    .trim()
    .min(5, "Address is required")
    .refine((val) => val.length > 0, {
      message: "Address cannot be empty or only spaces",
    }),
});
