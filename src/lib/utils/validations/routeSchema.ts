// lib/utils/validations/routeSchema.ts
import { z } from "zod";

export const addRouteSchema = z.object({
  origin: z.string().trim().min(2, "Origin is required"),
  stops: z
    .array(z.string().min(2, "Stop name must be at least 2 characters"))
    .min(1, "At least one stop is required"),
});
