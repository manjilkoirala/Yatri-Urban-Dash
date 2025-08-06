"use client";

import LocationPickerModal from "@/components/locationPickerModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { PlusCircle, Trash2 } from "lucide-react";
import { useState } from "react";
import { useFieldArray, useWatch } from "react-hook-form";

export default function AddRouteForm({
  onSubmit,
  handleSubmit,
  register,
  errors,
  isSubmitting,
  control,
  setValue,
  isEditMode = false,
}: any) {
  const {
    fields: stopFields,
    append: appendStop,
    remove: removeStop,
  } = useFieldArray({
    control,
    name: "stops",
  });

  const [modalOpenIndex, setModalOpenIndex] = useState<number | null>(null);
  const [selectedGps, setSelectedGps] = useState<string | null>(null);

  const stops = useWatch({ control, name: "stops" }) || [];
  const fares: number[][] = useWatch({ control, name: "fares" }) || [];

  const openModal = (index: number) => {
    setSelectedGps(stops?.[index]?.gps ?? null);
    setModalOpenIndex(index);
  };
  const closeModal = () => setModalOpenIndex(null);

  const handleLocationSelect = (gps: string) => {
    if (modalOpenIndex !== null) {
      setValue(`stops.${modalOpenIndex}.gps`, gps);
      closeModal();
    }
  };

  const handleAddStop = () => {
    appendStop({ name: "", gps: "" });

    const newSize = fares.length + 1;
    const newRow = Array(newSize).fill(0);
    const newFares = fares.map((row) => [...row, 0]);
    newFares.push(newRow);

    setValue("fares", newFares);
  };

  const handleRemoveStop = (index: number) => {
    removeStop(index);
    const newFares = fares
      .filter((_, i) => i !== index)
      .map((row) => row.filter((_, j) => j !== index));
    setValue("fares", newFares);
  };

  const handleFareChange = (value: string, i: number, j: number) => {
    const updated = fares.map((row) => [...row]);

    if (value === "") {
      updated[i][j] = NaN;
      updated[j][i] = NaN;
    } else {
      const parsed = parseFloat(value);
      if (!isNaN(parsed)) {
        updated[i][j] = parsed;
        updated[j][i] = parsed;
      }
    }

    setValue("fares", updated);
  };

  return (
    <Card className="w-full bg-white shadow-lg rounded-xl border">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-6 w-full p-4"
      >
        <CardContent className="space-y-6">
          {/* Route Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium">
              Route Name <span className="text-red-500">*</span>
            </label>
            <div className="space-y-1">
              <input
                {...register("name")}
                id="name"
                type="text"
                placeholder="Enter route name"
                className="mt-1 block w-full border rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-sm text-red-500 min-h-[1.25rem]">
                {errors.name?.message || "\u00A0"}
              </p>
            </div>
          </div>

          {/* Stops */}
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-gray-700">Stops</h2>

            {stopFields.map((field, index) => (
              <div
                key={field.id}
                className="grid grid-cols-12 gap-3 items-start border p-4 rounded-lg bg-gray-50"
              >
                <div className="col-span-5 space-y-1">
                  <label className="text-xs font-medium text-gray-600">
                    Stop Name
                  </label>
                  <input
                    {...register(`stops.${index}.name`)}
                    placeholder={`Stop ${index + 1}`}
                    className="w-full border rounded-md px-4 py-2 text-sm"
                  />
                  <p className="text-xs text-red-500 min-h-[1.25rem]">
                    {errors.stops?.[index]?.name?.message || "\u00A0"}
                  </p>
                </div>

                <div className="col-span-5 space-y-1">
                  <label className="text-xs font-medium text-gray-600">
                    GPS (lat,lng)
                  </label>
                  <div className="flex gap-2 items-center">
                    <input
                      {...register(`stops.${index}.gps`)}
                      readOnly
                      placeholder="Select location"
                      className="w-full border rounded-md px-4 py-2 text-sm bg-gray-100 cursor-not-allowed"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => openModal(index)}
                      className="px-3 py-2 text-sm"
                    >
                      Select
                    </Button>
                  </div>
                  <p className="text-xs text-red-500 min-h-[1.25rem]">
                    {errors.stops?.[index]?.gps?.message || "\u00A0"}
                  </p>
                </div>

                <div className="col-span-2 flex justify-end items-start pt-6">
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => handleRemoveStop(index)}
                    disabled={stopFields.length <= 2}
                    className="px-3 py-2"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Fare Matrix */}
          {stopFields.length >= 2 && (
            <div className="space-y-4">
              <h2 className="text-base font-semibold text-gray-700">
                Fare Between Stops
              </h2>

              {stopFields.map((_, i) =>
                stopFields.map((_, j) => {
                  if (i >= j) return null;

                  const fromName = stops[i]?.name || `Stop ${i + 1}`;
                  const toName = stops[j]?.name || `Stop ${j + 1}`;

                  return (
                    <div
                      key={`${i}-${j}`}
                      className="grid grid-cols-12 gap-2 items-start"
                    >
                      <div className="col-span-6 text-sm text-gray-700">
                        {fromName} → {toName}
                      </div>
                      <div className="col-span-6 space-y-1">
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          placeholder="Enter fare"
                          className="w-full border rounded-md px-4 py-2 text-sm"
                          value={
                            Number.isNaN(fares?.[i]?.[j])
                              ? ""
                              : (fares?.[i]?.[j] ?? "")
                          }
                          onChange={(e) =>
                            handleFareChange(e.target.value, i, j)
                          }
                        />
                        <p className="text-xs text-red-500 min-h-[1.25rem]">
                          {/* Add per-cell fare validation if needed */}
                          {"\u00A0"}
                        </p>
                      </div>
                    </div>
                  );
                }),
              )}

              {errors.fares && (
                <p className="text-sm text-red-500 mt-2">
                  {errors.fares.message}
                </p>
              )}
            </div>
          )}
        </CardContent>

        <CardFooter className="flex flex-col items-start gap-4 mt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={handleAddStop}
            className="gap-2 bg-green-500 text-white hover:bg-green-600 px-4 py-2 rounded-md text-sm font-medium"
          >
            <PlusCircle size={16} />
            Add Stop
          </Button>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-md text-sm font-semibold"
          >
            {isSubmitting
              ? isEditMode
                ? "Updating..."
                : "Adding..."
              : isEditMode
                ? "Update Route"
                : "Add Route"}
          </Button>
        </CardFooter>
      </form>

      {/* Location Picker */}
      {modalOpenIndex !== null && (
        <LocationPickerModal
          open={true}
          onClose={closeModal}
          onSelect={handleLocationSelect}
          initialGps={selectedGps}
        />
      )}
    </Card>
  );
}
