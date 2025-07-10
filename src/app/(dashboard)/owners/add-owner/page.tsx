"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { addOwnerSchema } from "@/lib/utils/validations/ownerSchema";
import HeaderWrapper from "@/components/headerWrapper";
import AddOwnerForm from "@/components/owners/addOwner";

const AddOwner = () => {
  type AddOwnerInput = z.infer<typeof addOwnerSchema>;
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<AddOwnerInput>({
    resolver: zodResolver(addOwnerSchema),
  });

  const onSubmit = async (data: AddOwnerInput) => {
    console.log("Owner Data:", data);
    await new Promise((resolve) => setTimeout(resolve, 1500)); // simulate API
    reset(); // reset form
  };

  return (
    <HeaderWrapper title="Add Owner">
      <AddOwnerForm
        onSubmit={onSubmit}
        register={register}
        handleSubmit={handleSubmit}
        errors={errors}
        isSubmitting={isSubmitting}
      />
    </HeaderWrapper>
  );
};

export default AddOwner;
