import { z } from "zod";

export const addOwnerSchema = z.object({
  firstName: z.string().trim().min(2, "First name is required"),
  lastName: z.string().trim().min(2, "Last name is required"),
  email: z.string().trim().email("Invalid email"),
  phoneNumber: z
    .string()
    .trim()
    .min(10, "Phone number is required")
    .refine((val) => /^\d+$/.test(val), {
      message: "Phone number must contain only digits",
    }),
  bankName: z.string().trim().min(2, "Bank name is required"),
  branchName: z.string().trim().min(1, "Branch name is required"),
  bankAccountNumber: z.string().trim().min(1, "Account number is required"),
  accessId: z.number().min(1, "Policy selection is required"),
});

export type AddOwnerInput = z.infer<typeof addOwnerSchema>;
