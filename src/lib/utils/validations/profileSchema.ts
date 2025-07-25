import { z } from "zod";

export const profileSchema = z.object({
  name: z
    .string()
    .min(2, "Name is required")
    .regex(/^[A-Za-z\s]+$/, "Name can only contain letters and spaces"),
  email: z.string().email("Invalid email format"),
  phone_number: z
    .string()
    .min(7, "Phone number must be at least 7 digits")
    .max(15, "Phone number too long")
    .regex(/^[0-9]+$/, "Enter a valid phone number"),
  current_password: z
    .string()
    .min(8, "Current Password is required")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/,
      "Must include upper, lower, number & symbol",
    ),
  password: z
    .string()
    .min(8, "Password is required")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/,
      "Must include upper, lower, number & symbol",
    ),
});
