import { z } from "zod";
import { UserRole } from "@/lib/utils/enums/userRoleEnum";

export const resetPasswordSchema = z
  .object({
    resetToken: z.string().min(1, "Token is required"),
    identifier: z.string().min(1, "Identifier is required"),
    role: z.nativeEnum(UserRole, {
      error: "Please select a valid role",
    }),
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/,
        "Password must include uppercase, lowercase, number & symbol",
      ),
    confirmPassword: z.string().min(8, "Please confirm your password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

// Schema for backend API (without confirmPassword)
export const resetPasswordApiSchema = resetPasswordSchema.omit({
  confirmPassword: true,
});

export type ResetPasswordSchemaType = z.infer<typeof resetPasswordSchema>;
export type ResetPasswordApiType = z.infer<typeof resetPasswordApiSchema>;
