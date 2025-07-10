// lib/utils/validations/ownerSchema.ts
import { z } from "zod";

export const addOwnerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .min(7, "Phone must be at least 7 digits")
    .max(15, "Phone number too long"),
  address: z.string().min(5, "Address must be at least 5 characters"),
});
