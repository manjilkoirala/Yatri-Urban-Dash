"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";

import HeaderWrapper from "@/components/headerWrapper";
import AddDriverForm from "@/components/drivers/addDriver";

import {
  AddDriverInput,
  addDriverSchema,
} from "@/lib/utils/validations/driverSchema";
import { getDriverById, updateDriver } from "@/lib/api/api";

const EditDriver = () => {
  const { id } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false); // <- error state

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<AddDriverInput>({
    resolver: zodResolver(addDriverSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      licenseNumber: "",
    },
  });

  useEffect(() => {
    const fetchDriver = async () => {
      try {
        const response = await getDriverById(id as string);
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
          licenseNumber: data.licenseNumber,
        });

        setLoading(false);
      } catch (err) {
        setFetchError(true);
        toast.error("Failed to load driver");
        console.error("Error fetching driver:", err);
      }
    };

    if (id) {
      fetchDriver();
    } else {
      setFetchError(true);
    }
  }, [id, reset]);

  const onSubmit = async (data: AddDriverInput) => {
    try {
      await updateDriver(id as string, data);
      toast.success("Driver updated successfully!");
      router.back();
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message || "Failed to update driver details.";
      toast.error(errorMessage);
      console.error("Error updating driver:", error);
    }
  };

  if (fetchError) {
    return (
      <div className="p-4 text-red-500 text-sm">
        Driver not found or invalid ID provided.
      </div>
    );
  }

  if (loading) {
    return <p className="p-4 text-sm">Loading driver data...</p>;
  }

  return (
    <HeaderWrapper title="Edit Driver">
      <AddDriverForm
        onSubmit={onSubmit}
        register={register}
        handleSubmit={handleSubmit}
        errors={errors}
        isSubmitting={isSubmitting}
        isEditMode={true}
      />
    </HeaderWrapper>
  );
};

export default EditDriver;
