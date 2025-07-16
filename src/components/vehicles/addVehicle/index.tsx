// components/vehicle/AddVehicleForm.tsx

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

export default function AddVehicleForm({
  onSubmit,
  register,
  handleSubmit,
  errors,
  isSubmitting,
}: any) {
  return (
    <Card className=" w-full bg-white shadow-md ">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <CardContent>
          <div className="flex flex-col gap-2">
            <label
              htmlFor="chassisNumber"
              className="block text-sm font-medium"
            >
              Chassis Number <span className="text-red-500">*</span>
            </label>
            <input
              {...register("chassisNumber")}
              id="chassisNumber"
              type="text"
              className="mt-1 block w-full border rounded px-3 py-2"
              placeholder="Enter chassis number"
            />
            {errors.chassisNumber && (
              <p className="text-sm text-red-500">
                {errors.chassisNumber.message}
              </p>
            )}
          </div>
        </CardContent>

        <CardFooter>
          <Button type="submit" disabled={isSubmitting} className="w-fit">
            {isSubmitting ? "Adding..." : "Add Vehicle"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
