"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, FormProvider } from "react-hook-form";
import { z } from "zod";
import { addRouteSchema } from "@/lib/utils/validations/routeSchema";
import { createRoute } from "@/lib/api/api";
import HeaderWrapper from "@/components/headerWrapper";
import AddRouteForm from "@/components/routes/addRoutes";
import { toast } from "sonner";
import { notFound, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { hasAccess, selectAccessRules } from "@/lib/utils/permissions/selector";
import { Resource } from "@/lib/utils/enums/resourceEnum";
import { Action } from "@/lib/utils/enums/actionEnum";

const AddRoute = () => {
  type AddRouteInput = z.infer<typeof addRouteSchema>;
  const router = useRouter();

  const methods = useForm<AddRouteInput>({
    resolver: zodResolver(addRouteSchema),
    defaultValues: {
      name: "",
      stops: [
        { name: "", gps: "" },
        { name: "", gps: "" },
      ],
      fares: [
        [0, 0],
        [0, 0],
      ],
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

  const onSubmit = async (data: AddRouteInput) => {
    try {
      await createRoute(data);
      toast.success("Route created successfully!");
      router.back();
      reset();
    } catch (err: any) {
      toast.error("Failed to create route");
      console.error("Error creating route:", err);
    }
  };

  const accessRules = useSelector(selectAccessRules);
  const canCreateRoutes = hasAccess(
    accessRules,
    Resource.routes,
    Action.create,
  );

  if (!canCreateRoutes) {
    return notFound();
  }

  return (
    <HeaderWrapper title="Add Route">
      <FormProvider {...methods}>
        <AddRouteForm
          onSubmit={onSubmit}
          handleSubmit={handleSubmit}
          register={register}
          errors={errors}
          isSubmitting={isSubmitting}
          control={control}
          setValue={setValue}
        />
      </FormProvider>
    </HeaderWrapper>
  );
};

export default AddRoute;
