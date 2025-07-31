"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import HeaderWrapper from "@/components/headerWrapper";

import {
  AddDriverInput,
  addDriverSchema,
} from "@/lib/utils/validations/driverSchema";
import AddDriverForm from "@/components/drivers/addDriver";
import { useRouter } from "next/navigation";
import { createDriver } from "@/lib/api/api";
import { toast } from "sonner";
import { hasAccess } from "@/lib/utils/permissions/selector";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { Action } from "@/lib/utils/enums/actionEnum";
import NotFound from "@/app/not-found";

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

  const canCreateDrivers = hasAccess(Resource.driver, Action.create);

  if (!canCreateDrivers) {
    return NotFound();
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
