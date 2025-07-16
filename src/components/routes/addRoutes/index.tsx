"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { PlusCircle } from "lucide-react";
import { useFieldArray, useFormContext, useWatch } from "react-hook-form";

export default function AddRouteForm({
  onSubmit,
  handleSubmit,
  register,
  errors,
  isSubmitting,
}: any) {
  const { control } = useFormContext();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "stops",
  });

  // Ensure at least one stop field exists
  if (fields.length === 0) append("");

  // Watch all stops to check if any are empty
  const stops: string[] = useWatch({ control, name: "stops" });

  const isAddDisabled = stops?.some((stop) => !stop?.trim());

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

          {/* Stops */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium">
                Stops<span className="text-red-500">*</span>
              </h2>
            </div>

            {fields.map((field, index) => (
              <div key={field.id} className="grid grid-cols-12 gap-2">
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
                  onClick={() => remove(index)}
                  disabled={fields.length === 1}
                >
                  Remove
                </Button>

                {errors.stops?.[index] && (
                  <p className="text-sm text-red-500 col-span-12">
                    {errors.stops[index]?.message}
                  </p>
                )}
              </div>
            ))}

            {/* Global stops error */}
            {errors.stops && typeof errors.stops.message === "string" && (
              <p className="text-sm text-red-500">{errors.stops.message}</p>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex flex-col w-full items-start">
          <div className="w-full flex items-end flex-col mb-3">
            <Button
              type="button"
              variant="secondary"
              onClick={() => append("")}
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
