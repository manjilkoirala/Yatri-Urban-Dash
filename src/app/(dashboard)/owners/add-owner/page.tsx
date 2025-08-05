"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AddOwnerInput,
  addOwnerSchema,
} from "@/lib/utils/validations/ownerSchema";
import HeaderWrapper from "@/components/headerWrapper";
import AddOwnerForm from "@/components/owners/addOwner";
import { createOwner, getPolicies } from "@/lib/api/api";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const AddOwner = () => {
  const router = useRouter();
  const [policies, setPolicies] = useState<any[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch,
  } = useForm<AddOwnerInput>({
    resolver: zodResolver(addOwnerSchema),
  });

  const onSubmit = async (data: AddOwnerInput) => {
    try {
      await createOwner(data);
      reset();
      toast.success("Owner added successfully!");
      router.back();
    } catch (error: any) {
      console.error("Error submitting form:", error);
      const errorMessage =
        error?.response?.data?.message || "Failed to add owner details.";
      toast.error(errorMessage);
    }
  };

  useEffect(() => {
    const fetchPolicies = async () => {
      try {
        const response = await getPolicies();
        const data = response?.data?.items;
        setPolicies(data);
        console.log("Fetched policies:", data);
      } catch (error) {
        toast.error("Failed to fetch policies.");
        setPolicies([]);
        console.error("Error fetching policies:", error);
      }
    };
    fetchPolicies();
  }, []);

  return (
    <HeaderWrapper title="Add Owner">
      <AddOwnerForm
        onSubmit={onSubmit}
        register={register}
        handleSubmit={handleSubmit}
        errors={errors}
        isSubmitting={isSubmitting}
        policies={policies}
        setValue={setValue}
        watch={watch}
      />
    </HeaderWrapper>
  );
};

export default AddOwner;
