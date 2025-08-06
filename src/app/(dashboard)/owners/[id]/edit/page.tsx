"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";

import HeaderWrapper from "@/components/headerWrapper";
import AddOwnerForm from "@/components/owners/addOwner";

import {
  AddOwnerInput,
  addOwnerSchema,
} from "@/lib/utils/validations/ownerSchema";
import { getOwnerById, getPolicies, updateOwner } from "@/lib/api/api";

const EditOwner = () => {
  const { id } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false); // <- for handling invalid ID or fetch failure

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch,
  } = useForm<AddOwnerInput>({
    resolver: zodResolver(addOwnerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      bankName: "",
      bankAccountNumber: "",
      branchName: "",
      accessId: 0,
    },
  });

  useEffect(() => {
    const fetchOwner = async () => {
      try {
        const response = await getOwnerById(id as string);
        const data = response.data;

        if (!data || !data.firstName || !data.email) {
          setFetchError(true);
          return;
        }

        reset({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phoneNumber: data.phoneNumber,
          bankName: data.bankName,
          bankAccountNumber: data.bankAccountNumber,
          branchName: data.branchName,
          accessId: data.accessId || 0, // Ensure accessId is set to 0 if not present
        });

        setLoading(false);
      } catch (err) {
        setFetchError(true);
        toast.error("Failed to load owner");
        console.error("Error fetching owner:", err);
      }
    };

    if (id) {
      fetchOwner();
    } else {
      setFetchError(true);
    }
  }, [id, reset]);

  const [policies, setPolicies] = useState<any[]>([]);

  useEffect(() => {
    const fetchPolicies = async () => {
      try {
        const response = await getPolicies();
        const data = response?.data?.items;
        setPolicies(data || []);
      } catch (error) {
        toast.error("Failed to fetch policies.");
        console.error("Error fetching policies:", error);
        setPolicies([]);
      }
    };

    fetchPolicies();
  }, []);
  const onSubmit = async (data: AddOwnerInput) => {
    try {
      await updateOwner(id as string, data);
      toast.success("Owner updated successfully!");
      router.back();
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message || "Failed to update owner details.";
      toast.error(errorMessage);
      console.error("Error updating owner:", error);
    }
  };

  if (fetchError) {
    return (
      <div className="p-4 text-red-500 text-sm">
        Owner not found or invalid ID provided.
      </div>
    );
  }

  if (loading) {
    return <p className="p-4 text-sm">Loading owner data...</p>;
  }

  return (
    <HeaderWrapper title="Edit Owner">
      <AddOwnerForm
        onSubmit={onSubmit}
        register={register}
        handleSubmit={handleSubmit}
        errors={errors}
        isSubmitting={isSubmitting}
        isEditMode={true}
        setValue={setValue}
        watch={watch}
        policies={policies}
      />
    </HeaderWrapper>
  );
};

export default EditOwner;
