"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AddOwnerInput,
  addOwnerSchema,
} from "@/lib/utils/validations/ownerSchema";
import HeaderWrapper from "@/components/headerWrapper";
import AddOwnerForm from "@/components/owners/addOwner";
import { createOwner } from "@/lib/api/api";
import { toast } from "sonner";
import { notFound, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { Action } from "@/lib/utils/enums/actionEnum";

const AddOwner = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<AddOwnerInput>({
    resolver: zodResolver(addOwnerSchema),
  });

  const onSubmit = async (data: AddOwnerInput) => {
    try {
      console.log("Submitting form with data:", data);
      await createOwner(data);
      reset();
      toast.success("Owner added successfully!");
      router.back();
    } catch (error: any) {
      console.error("Error submitting form:", error);
      toast.error("Failed to add owner. Please try again.", error.message);
    }
  };

  const accessRules = useSelector(selectAccessRules);
  const canCreateOwners = hasAccess(accessRules, Resource.owner, Action.create);

  if (!canCreateOwners) {
    return notFound();
  }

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
