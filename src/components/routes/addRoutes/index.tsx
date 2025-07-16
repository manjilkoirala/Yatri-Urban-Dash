"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { PlusCircle, ArrowRight } from "lucide-react";
import { useFieldArray, useFormContext, useWatch } from "react-hook-form";

export default function AddRouteForm({
  onSubmit,
  handleSubmit,
  register,
  errors,
  isSubmitting,
}: any) {
  const { control } = useFormContext();

  const {
    fields: stopFields,
    append: appendStop,
    remove: removeStop,
  } = useFieldArray({
    control,
    name: "stops",
  });

  const { append: appendFare, remove: removeFare } = useFieldArray({
    control,
    name: "fares",
  });

  // Ensure at least one stop and fare field exists
  if (stopFields.length === 0) {
    appendStop("");
    appendFare(0);
  }

  // Watch all stops to check if any are empty
  const stops: string[] = useWatch({ control, name: "stops" });
  const origin: string = useWatch({ control, name: "origin" });

  const isAddDisabled = stops?.some((stop) => !stop?.trim()) || !origin?.trim();

  const addStopWithFare = () => {
    appendStop("");
    appendFare(0);
  };

  const removeStopWithFare = (index: number) => {
    removeStop(index);
    removeFare(index);
  };

  // Function to get the "from" location for each fare
  const getFromLocation = (index: number) => {
    if (index === 0) return origin || "Origin";
    return stops[index - 1] || `Stop ${index}`;
  };

  return (
    <Card className="w-full bg-white shadow-md">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4 w-full"
      >
        <CardContent className="space-y-6">
          {/* Origin */}
          <div>
            <label htmlFor="origin" className="block text-sm font-medium">
              Origin<span className="text-red-500">*</span>
            </label>
            <input
              {...register("origin")}
              id="origin"
              type="text"
              placeholder="Enter origin location"
              className="mt-1 block w-full border rounded px-3 py-2"
            />
            {errors.origin && (
              <p className="text-sm text-red-500">{errors.origin.message}</p>
            )}
          </div>

          {/* Stops with Fares */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium">Stops & Fares</h2>
            </div>

            {stopFields.map((field, index) => (
              <div
                key={field.id}
                className="space-y-3 p-4 border rounded-lg bg-gray-50"
              >
                {/* Stop Input */}
                <div className="grid grid-cols-12 gap-2">
                  <input
                    {...register(`stops.${index}`)}
                    type="text"
                    placeholder={`Stop ${index + 1}`}
                    className="col-span-10 border rounded px-3 py-2"
                  />

                  <Button
                    type="button"
                    variant="destructive"
                    className="col-span-2"
                    onClick={() => removeStopWithFare(index)}
                    disabled={stopFields.length === 1}
                  >
                    Remove
                  </Button>
                </div>

                {/* Fare Input with Route Display */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 flex-1">
                    <span className="text-sm font-medium text-gray-600">
                      {getFromLocation(index)}
                    </span>
                    <ArrowRight size={16} className="text-gray-400" />
                    <span className="text-sm font-medium text-gray-600">
                      {stops[index] || `Stop ${index + 1}`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="text-sm font-medium text-gray-600">
                      Fare:
                    </label>
                    <input
                      {...register(`fares.${index}`, { valueAsNumber: true })}
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      className="w-24 border rounded px-3 py-2"
                    />
                  </div>
                </div>

                {/* Error Messages */}
                {errors.stops?.[index] && (
                  <p className="text-sm text-red-500">
                    {errors.stops[index]?.message}
                  </p>
                )}
                {errors.fares?.[index] && (
                  <p className="text-sm text-red-500">
                    {errors.fares[index]?.message}
                  </p>
                )}
              </div>
            ))}

            {/* Global errors */}
            {errors.stops && typeof errors.stops.message === "string" && (
              <p className="text-sm text-red-500">{errors.stops.message}</p>
            )}
            {errors.fares && typeof errors.fares.message === "string" && (
              <p className="text-sm text-red-500">{errors.fares.message}</p>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex flex-col w-full items-start">
          <div className="w-full flex items-end flex-col mb-3">
            <Button
              type="button"
              variant="secondary"
              onClick={addStopWithFare}
              disabled={isAddDisabled}
              className="gap-2 bg-green-500 text-white p-2 hover:bg-blue-300"
            >
              <PlusCircle size={16} />
              Add Stop
            </Button>
          </div>

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Adding..." : "Add Route"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
