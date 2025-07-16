// lib/utils/validations/routeSchema.ts
import { z } from "zod";

export const addRouteSchema = z
  .object({
    origin: z.string().min(2, "Origin is required"),
    stops: z
      .array(z.string().min(2, "Stop name must be at least 2 characters"))
      .min(1, "At least one stop is required"),
    fares: z
      .array(z.number().min(0, "Fare must be a positive number"))
      .min(1, "At least one fare is required"),
  })
  .refine((data) => data.stops.length === data.fares.length, {
    message: "Number of fares must match number of stops",
    path: ["fares"],
  });
