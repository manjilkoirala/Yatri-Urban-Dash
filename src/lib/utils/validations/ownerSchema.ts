import { z } from "zod";

export const addOwnerSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "First name is required")
    .refine((val) => val.length > 0, {
      message: "First name cannot be empty or only spaces",
    }),

  lastName: z
    .string()
    .trim()
    .min(2, "Last name is required")
    .refine((val) => val.length > 0, {
      message: "Last name cannot be empty or only spaces",
    }),

  email: z.string().trim().email("Invalid email"),

  phoneNumber: z
    .string()
    .trim()
    .min(10, "Phone number is required")
    .refine((val) => /^\d+$/.test(val), {
      message: "Phone number must contain only digits",
    }),

  bankName: z
    .string()
    .trim()
    .min(2, "Bank name is required")
    .refine((val) => val.length > 0, {
      message: "Bank name cannot be empty or only spaces",
    }),

  bankAccountNumber: z
    .string()
    .trim()
    .min(1, "Account number is required")
    .refine((val) => val.length > 0, {
      message: "Account number cannot be empty or only spaces",
    }),

  accessId: z.string().min(1, "Policy is required"),
});

export type AddOwnerInput = z.infer<typeof addOwnerSchema>;
