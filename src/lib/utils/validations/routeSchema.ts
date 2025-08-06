import { z } from "zod";

export const stopSchema = z.object({
  name: z
    .string()
    .min(1, "Stop name is required")
    .regex(
      /^[a-zA-Z0-9\s]+$/,
      "Stop name can only contain letters, numbers, and spaces",
    ),

  gps: z
    .string()
    .regex(
      /^-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?$/,
      "GPS must be in 'lat,lng' format",
    ),
});

export const addRouteSchema = z
  .object({
    name: z.string().min(2, "Route name is required"),
    stops: z
      .array(stopSchema)
      .min(2, "At least 2 stops are required with name and GPS"),
    fares: z.array(z.array(z.number().min(0))),
  })
  .refine(
    (data) => {
      const n = data.stops.length;
      return (
        data.fares.length === n && data.fares.every((row) => row.length === n)
      );
    },
    {
      message: "Fare matrix must match stop count (NxN)",
      path: ["fares"],
    },
  )
  .refine(
    (data) => {
      const n = data.fares.length;
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          if (i !== j) {
            if (data.fares[i][j] <= 0) return false;
            if (data.fares[i][j] !== data.fares[j][i]) return false;
          }
        }
      }
      return true;
    },
    {
      message:
        "Non-diagonal fare values must be positive and symmetric (A→B = B→A).",
      path: ["fares"],
    },
  );

export type AddRouteInput = z.infer<typeof addRouteSchema>;
