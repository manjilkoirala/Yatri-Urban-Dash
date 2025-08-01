// utils/validations/profileSchemas.ts
import { z } from "zod";

export const commonSchema = z
  .object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    email: z.string().email(),
    phoneNumber: z.string().min(7),
    password: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.password && data.password.length < 6) {
      ctx.addIssue({
        path: ["password"],
        code: z.ZodIssueCode.too_small,
        minimum: 6,
        type: "string",
        origin: "string",
        inclusive: true,
        message: "Password must be at least 6 characters long",
      });
    }
  });

export const ownerSchema = commonSchema.extend({
  bankName: z.string().min(1),
  bankAccountNumber: z.string().min(1),
});

export const driverSchema = commonSchema.extend({
  licenseNumber: z.string().min(1),
});

export type OwnerInput = z.infer<typeof ownerSchema>;
export type DriverInput = z.infer<typeof driverSchema>;
