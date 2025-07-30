"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import HeaderWrapper from "@/components/headerWrapper";

import {
  AddDriverInput,
  addDriverSchema,
} from "@/lib/utils/validations/driverSchema";
import AddDriverForm from "@/components/drivers/addDriver";
import { notFound, useRouter } from "next/navigation";
import { createDriver } from "@/lib/api/api";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { Action } from "@/lib/utils/enums/actionEnum";

const AddDriver = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<AddDriverInput>({
    resolver: zodResolver(addDriverSchema),
  });

  const onSubmit = async (data: AddDriverInput) => {
    try {
      await createDriver(data);
      reset();
      toast.success("Driver added successfully!");
      router.back();
    } catch (error: any) {
      console.error("Error submitting driver form:", error);
      toast.error("Failed to add driver. Please try again.", error.message);
    }
  };

  const accessRules = useSelector(selectAccessRules);
  const canCreateDrivers = hasAccess(
    accessRules,
    Resource.driver,
    Action.create,
  );

  if (!canCreateDrivers) {
    return notFound();
  }
  return (
    <HeaderWrapper title="Add Driver">
      <AddDriverForm
        onSubmit={onSubmit}
        register={register}
        handleSubmit={handleSubmit}
        errors={errors}
        isSubmitting={isSubmitting}
      />
    </HeaderWrapper>
  );
};

export default AddDriver;
