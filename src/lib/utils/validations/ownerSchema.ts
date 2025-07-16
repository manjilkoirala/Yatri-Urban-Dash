import { z } from "zod";

export const addOwnerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .refine((val) => val.length > 0, {
      message: "Name cannot be empty or only spaces",
    }),

  email: z.string().trim().email("Invalid email address"),

  phone: z
    .string()
    .trim()
    .length(10, "Phone must be exactly 10 digits")
    .refine((val) => /^\d{10}$/.test(val), {
      message: "Phone number must contain only digits",
    }),

  address: z
    .string()
    .trim()
    .min(5, "Address must be at least 5 characters")
    .refine((val) => val.length > 0, {
      message: "Address cannot be empty or only spaces",
    }),
});
