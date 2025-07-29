"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addVehicleSchema } from "@/lib/utils/validations/vehicleSchema";
import HeaderWrapper from "@/components/headerWrapper";
import AddVehicleForm from "@/components/vehicles/addVehicle";
import React from "react";
import { notFound, useRouter } from "next/navigation";
import { AddVehicleInput } from "@/lib/utils/validations/vehicleSchema";
import { createVehicle } from "@/lib/api/api";
import { toast } from "sonner";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { Action } from "@/lib/utils/enums/actionEnum";
import { useSelector } from "react-redux";

const AddVehicle = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<AddVehicleInput>({
    resolver: zodResolver(addVehicleSchema),
  });

  const onSubmit = async (data: AddVehicleInput) => {
    try {
      console.log("Submitting vehicle form with data:", data);
      await createVehicle(data);
      reset();
      toast.success("Vehicle added successfully!");
      router.back();
    } catch (error: any) {
      console.error("Error submitting vehicle form:", error);
      toast.error("Failed to add vehicle. Please try again.", error.message);
    }
  };

  const accessRules = useSelector(selectAccessRules);

  const canCreateVehicles = hasAccess(
    accessRules,
    Resource.vehicle,
    Action.create,
  );
  if (!canCreateVehicles) {
    return notFound();
  }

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
