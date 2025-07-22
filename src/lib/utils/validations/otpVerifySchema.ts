import { z } from "zod";
import { UserRole } from "../enums/userRoleEnum";

export const otpVerifySchema = z.object({
  otp: z
    .string()
    .min(4, "OTP must be at least 4 digits")
    .max(6, "OTP must be at most 6 digits")
    .regex(/^[0-9]+$/, "OTP must contain only numbers"),
  identifier: z.string().min(1, "Identifier is required"),
  role: z.nativeEnum(UserRole, {
    error: "Please select a valid role",
  }),
});

export type OtpVerifySchemaType = z.infer<typeof otpVerifySchema>;
