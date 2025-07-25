import { z } from "zod";
import { UserRole } from "../enums/userRoleEnum";

export const loginSchema = z.object({
  identifier: z
    .string()
    .min(1, "Email or phone number is required")
    .refine((value) => {
      // Check if it's a valid email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      // Check if it's a valid phone number (7-15 digits)
      const phoneRegex = /^[0-9]{7,15}$/;
      return emailRegex.test(value) || phoneRegex.test(value);
    }, "Please enter a valid email address or phone number"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.nativeEnum(UserRole, {
    error: "Please select a valid role",
  }),
});

export type LoginSchemaType = z.infer<typeof loginSchema>;
