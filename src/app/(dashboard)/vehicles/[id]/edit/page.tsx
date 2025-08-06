"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import HeaderWrapper from "@/components/headerWrapper";
import AddVehicleForm from "@/components/vehicles/addVehicle";
import {
  addVehicleSchema,
  AddVehicleInput,
} from "@/lib/utils/validations/vehicleSchema";
import { getVehicleById, updateVehicle } from "@/lib/api/api";

const EditVehicle = () => {
  const { id } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<AddVehicleInput>({
    resolver: zodResolver(addVehicleSchema),
    defaultValues: {
      chassisNumber: "",
      registrationNumber: "",
    },
  });

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        const response = await getVehicleById(id as string);
        const vehicle = response.data;

        reset({
          chassisNumber: vehicle.chassisNumber,
          registrationNumber: vehicle.registrationNumber,
          posIdentifier: vehicle.posIdentifier,
        });

        setLoading(false);
      } catch (err) {
        toast.error("Failed to load vehicle data");
        console.error("Error fetching vehicle:", err);
      }
    };

    if (id) {
      fetchVehicle();
    }
  }, [id, reset]);

  const onSubmit = async (data: AddVehicleInput) => {
    try {
      await updateVehicle(id as string, data);
      toast.success("Vehicle updated successfully!");
      router.back();
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message || "Failed to update vehicle details.";
      toast.error(errorMessage);
      console.error("Error updating vehicle:", error);
    }
  };

  if (loading) {
    return <p className="p-4 text-sm">Loading vehicle data...</p>;
  }

  return (
    <HeaderWrapper title="Edit Vehicle">
      <AddVehicleForm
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

export default EditVehicle;
