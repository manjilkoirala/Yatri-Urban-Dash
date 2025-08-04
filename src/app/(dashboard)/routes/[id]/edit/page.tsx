"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, FormProvider } from "react-hook-form";
import { useParams, useRouter } from "next/navigation";
import { z } from "zod";

import { getRouteById, updateRoute } from "@/lib/api/api";
import { addRouteSchema } from "@/lib/utils/validations/routeSchema";
import AddRouteForm from "@/components/routes/addRoutes";
import HeaderWrapper from "@/components/headerWrapper";
import { toast } from "sonner";

const EditRoute = () => {
  const router = useRouter();
  const params = useParams();
  const routeId = params?.id as string;

  const [loading, setLoading] = useState(true);

  type AddRouteInput = z.infer<typeof addRouteSchema>;

  const methods = useForm<AddRouteInput>({
    resolver: zodResolver(addRouteSchema),
    defaultValues: {
      name: "",
      stops: [],
      fares: [],
    },
  });

  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
    control,
    setValue,
    reset,
  } = methods;

  useEffect(() => {
    const fetchRoute = async () => {
      try {
        const response = await getRouteById(routeId);
        const data = response.data;

        const mappedStops = data.stops.map((stop: any) => ({
          name: stop.name,
          gps: stop.gps,
        }));

        reset({
          name: data.name,
          stops: mappedStops,
          fares: data.fares,
        });

        setLoading(false);
      } catch (err) {
        toast.error("Failed to load route data");
        console.error("Error fetching route:", err);
      }
    };

    if (routeId) {
      fetchRoute();
    }
  }, [routeId, reset]);

  const onSubmit = async (data: AddRouteInput) => {
    try {
      await updateRoute(routeId, data);
      toast.success("Route updated successfully!");
      router.back();
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message || "Failed to update route details.";
      toast.error(errorMessage);
      console.error("Error updating route:", error);
    }
  };

  if (loading) {
    return <p className="p-4 text-sm">Loading route data...</p>;
  }

  return (
    <HeaderWrapper title="Edit Route">
      <FormProvider {...methods}>
        <AddRouteForm
          onSubmit={onSubmit}
          handleSubmit={handleSubmit}
          register={register}
          errors={errors}
          isSubmitting={isSubmitting}
          control={control}
          setValue={setValue}
          isEditMode={true}
        />
      </FormProvider>
    </HeaderWrapper>
  );
};

export default EditRoute;
