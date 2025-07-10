"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import HeaderWrapper from "@/components/headerWrapper";

import { addDriverSchema } from "@/lib/utils/validations/driverSchema";
import AddDriverForm from "@/components/drivers/addDriver";

const AddDriver = () => {
  type AddDriverInput = z.infer<typeof addDriverSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<AddDriverInput>({
    resolver: zodResolver(addDriverSchema),
  });

  const onSubmit = async (data: AddDriverInput) => {
    console.log("Driver data submitted:", data);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    reset();
  };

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
