"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addVehicleSchema } from "@/lib/utils/validations/vehicleSchema";
import { z } from "zod";
import HeaderWrapper from "@/components/headerWrapper";
import AddVehicleForm from "@/components/vehicles/addVehicle";
import React from "react";

const AddVehicle = () => {
  type AddVehicleInput = z.infer<typeof addVehicleSchema>;
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<AddVehicleInput>({
    resolver: zodResolver(addVehicleSchema),
  });

  const onSubmit = async (data: AddVehicleInput) => {
    console.log("Adding vehicle:", data);
    await new Promise((resolve) => setTimeout(resolve, 1500)); // simulate API
    reset(); // clear form
  };

  return (
    <HeaderWrapper title="Add Vehicle">
      <AddVehicleForm
        onSubmit={onSubmit}
        register={register}
        handleSubmit={handleSubmit}
        errors={errors}
        isSubmitting={isSubmitting}
      />
    </HeaderWrapper>
  );
};

export default AddVehicle;
