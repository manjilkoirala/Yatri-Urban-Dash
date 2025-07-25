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
    <Card className="w-full bg-white shadow-md">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Chassis Number */}
          <div>
            <label className="text-sm font-medium">
              Chassis Number<span className="text-red-500">*</span>
            </label>
            <input
              {...register("chassis_number")}
              type="text"
              placeholder="Chassis Number"
              className="mt-1 w-full border rounded px-3 py-2"
            />
            {errors.chassis_number && (
              <p className="text-sm text-red-500">
                {errors.chassis_number.message}
              </p>
            )}
          </div>

          {/* Registration Number */}
          <div>
            <label className="text-sm font-medium">
              Registration Number<span className="text-red-500">*</span>
            </label>
            <input
              {...register("registration_number")}
              type="text"
              placeholder="Registration Number"
              className="mt-1 w-full border rounded px-3 py-2"
            />
            {errors.registration_number && (
              <p className="text-sm text-red-500">
                {errors.registration_number.message}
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
