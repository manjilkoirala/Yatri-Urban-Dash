"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, FormProvider } from "react-hook-form";
import { z } from "zod";
import { addRouteSchema } from "@/lib/utils/validations/routeSchema";
import HeaderWrapper from "@/components/headerWrapper";
import AddRouteForm from "@/components/routes/addRoutes";

const AddRoute = () => {
  type AddRouteInput = z.infer<typeof addRouteSchema>;

  const methods = useForm<AddRouteInput>({
    resolver: zodResolver(addRouteSchema),
    defaultValues: {
      origin: "",
      stops: [""],
      fares: [0],
    },
  });

  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
    reset,
  } = methods;

  const onSubmit = async (data: AddRouteInput) => {
    console.log("Route Data:", data);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    reset();
  };

  return (
    <HeaderWrapper title="Add Route">
      <FormProvider {...methods}>
        <AddRouteForm
          onSubmit={onSubmit}
          register={register}
          handleSubmit={handleSubmit}
          errors={errors}
          isSubmitting={isSubmitting}
        />
      </FormProvider>
    </HeaderWrapper>
  );
};

export default AddRoute;
