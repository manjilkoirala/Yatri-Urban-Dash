import { z } from "zod";

export const stopSchema = z.object({
  name: z.string().min(1, "Stop name is required"),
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
    fares: z.array(z.array(z.number().min(0))).refine((matrix) => {
      const n = matrix.length;
      return matrix.every(
        (row) =>
          row.length === n &&
          row.every((val, i) => val >= 0 && row[i] !== undefined),
      );
    }, "Fares must be an NxN matrix with valid positive numbers"),
  })
  .refine(
    (data) => {
      const n = data.stops.length;
      return data.fares.length === n && data.fares.every((r) => r.length === n);
    },
    {
      message: "Fare matrix must match stop count (NxN)",
      path: ["fares"],
    },
  );

export type AddRouteInput = z.infer<typeof addRouteSchema>;
