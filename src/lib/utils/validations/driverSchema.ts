import { z } from "zod";

export const addDriverSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  phoneNumber: z.string().min(1, "Phone number is required"),
  licenseNumber: z.string().min(1, "License number is required"),
});

export type AddDriverInput = z.infer<typeof addDriverSchema>;
